/**
 * GGX Docs Assistant: the side panel behind the "Ask a question" bar, the header's "Ask AI"
 * button and ⌘I / Ctrl+I.
 *
 * Loaded on demand by ChatWidget.astro, so pages where nobody asks anything download none of it.
 * Answers come from the GenGuardX bot at genguardx.ai/api/chat, which picks the relevant docs
 * pages from llms.txt and answers from their Markdown.
 *
 * Open, wide and docked are attributes on <html> (data-ggx-chat-open / -wide), so the layout CSS
 * in ChatWidget.astro can make room for the panel, and Head.astro can restore them before paint.
 */

import { UI_STORAGE_KEY } from "./chat-widget-config";
import { DOCS_HOST, linkLabel, makeLink, renderMarkdown, safeHref } from "./chat-markdown";

type Role = "user" | "assistant";

interface Source {
  title: string;
  url: string;
}

interface Message {
  role: Role;
  content: string;
  timestamp?: string;
  sources?: Source[];
  requestId?: string;
  rating?: "up" | "down";
}

interface ChatState {
  session_id: string;
  user_id: string;
  messages: Message[];
}

interface UiState {
  isOpen?: boolean;
  wide?: boolean;
}

export interface ChatApi {
  open: (question?: string) => void;
  close: () => void;
  toggle: () => void;
}

const STORAGE_KEY = "ggx.docs.chat.v1";
const CHANNEL_NAME = "ggx-docs-chat";
const SUGGESTED_PROMPTS = [
  "How do I register an agent?",
  "How do I run a simulation?",
  "How do annotation queues work?",
];

// In dev the request goes through the Vite proxy in astro.config.mjs; the deployed docs call the
// website's API directly (its CORS policy allows *.genguardx.ai).
const API_BASE = import.meta.env.DEV ? "/api/chat" : "https://genguardx.ai/api/chat";

const html = document.documentElement;

const createId = (prefix: string) =>
  `${prefix}_${window.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}_${Math.random().toString(36).slice(2)}`}`;

const icon = (path: string) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
const ICONS = {
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  check: "M5 12l5 5L20 7",
  retry: "M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5",
  up: "M7 10v11H3V10h4Zm0 0 4-8a3 3 0 0 1 3 3v4h6l-2 11H7",
  down: "M17 14V3h4v11h-4Zm0 0-4 8a3 3 0 0 1-3-3v-4H4l2-11h11",
};

// ---- Storage (every access guarded: private windows and blocked storage must still chat) ----

function readJson<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage unavailable: the chat still works for this page view.
  }
}

const writeUi = (patch: UiState) => writeJson(UI_STORAGE_KEY, { ...(readJson<UiState>(UI_STORAGE_KEY) ?? {}), ...patch });

const isValidTimestamp = (value: unknown): value is string =>
  typeof value === "string" && Number.isFinite(new Date(value).getTime());

function normalizeSources(raw: unknown): Source[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => {
      if (typeof item === "string") return { title: "", url: item };
      if (item && typeof item === "object") {
        const { title, url, source } = item as Record<string, unknown>;
        const href = typeof url === "string" ? url : typeof source === "string" ? source : "";
        return { title: typeof title === "string" ? title : "", url: href };
      }
      return null;
    })
    .filter((item): item is Source => Boolean(item && safeHref(item.url)))
    .slice(0, 5);
}

function normalizeState(raw: unknown): ChatState | null {
  if (!raw || typeof raw !== "object") return null;
  const state = raw as Partial<ChatState>;
  if (typeof state.session_id !== "string" || !state.session_id) return null;
  if (typeof state.user_id !== "string" || !state.user_id) return null;
  if (!Array.isArray(state.messages)) return null;
  return {
    session_id: state.session_id,
    user_id: state.user_id,
    messages: state.messages
      .filter(
        (m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim(),
      )
      .map((m) => ({
        role: m.role,
        content: m.content,
        ...(isValidTimestamp(m.timestamp) ? { timestamp: m.timestamp } : {}),
        ...(m.sources ? { sources: normalizeSources(m.sources) } : {}),
        ...(typeof m.requestId === "string" ? { requestId: m.requestId } : {}),
        ...(m.rating === "up" || m.rating === "down" ? { rating: m.rating } : {}),
      })),
  };
}

const freshState = (userId = ""): ChatState => ({
  session_id: createId("docs_session"),
  user_id: userId || createId("docs_visitor"),
  messages: [],
});

const pageTitle = () => document.querySelector("h1")?.textContent?.trim() || document.title;

// ---- Widget -------------------------------------------------------------------------------------

export function initChatWidget(panel: HTMLElement): ChatApi | undefined {
  if (panel.ggxChat) return panel.ggxChat;

  const $ = <T extends HTMLElement>(selector: string) => panel.querySelector<T>(selector);
  const messagesEl = $<HTMLElement>("[data-chat-messages]");
  const form = $<HTMLFormElement>("[data-chat-form]");
  const input = $<HTMLTextAreaElement>("[data-chat-input]");
  const sendButton = $<HTMLButtonElement>("[data-chat-send]");
  const closeButton = $<HTMLButtonElement>("[data-chat-close]");
  const clearButton = $<HTMLButtonElement>("[data-chat-new]");
  const expandButton = $<HTMLButtonElement>("[data-chat-expand]");
  if (!messagesEl || !form || !input || !sendButton || !closeButton || !clearButton || !expandButton) return;

  const tabId = createId("tab");
  const channel = "BroadcastChannel" in window ? new BroadcastChannel(CHANNEL_NAME) : null;
  let state: ChatState = normalizeState(readJson(STORAGE_KEY)) ?? freshState();
  let loading = false;
  let lastFailed: string | null = null;
  let returnFocus: HTMLElement | null = null;

  const save = () => {
    writeJson(STORAGE_KEY, state);
    channel?.postMessage({ source: tabId });
  };

  const scrollToEnd = () =>
    requestAnimationFrame(() => {
      messagesEl.scrollTop = messagesEl.scrollHeight;
    });

  // ---- Rendering ----

  const actionButton = (label: string, path: string, onClick: (button: HTMLButtonElement) => void) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "ggx-chat-action";
    button.title = label;
    button.setAttribute("aria-label", label);
    button.innerHTML = icon(path);
    button.addEventListener("click", () => onClick(button));
    return button;
  };

  const renderEmpty = () => {
    const disclaimer = document.createElement("p");
    disclaimer.className = "ggx-assistant__disclaimer";
    disclaimer.textContent = "Answers are generated with AI from these docs and may contain mistakes.";

    const suggestions = document.createElement("div");
    suggestions.className = "ggx-chat-suggestions";
    const heading = document.createElement("span");
    heading.textContent = "Try asking";
    suggestions.append(heading);
    const onHome = window.location.pathname.replace(/\/$/, "") === import.meta.env.BASE_URL.replace(/\/$/, "");
    const prompts = onHome ? SUGGESTED_PROMPTS : [`Summarize the “${pageTitle()}” page`, ...SUGGESTED_PROMPTS.slice(0, 2)];
    for (const prompt of prompts) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "ggx-chat-suggestion";
      button.textContent = prompt;
      button.addEventListener("click", () => send(prompt));
      suggestions.append(button);
    }
    messagesEl.append(disclaimer, suggestions);
  };

  const renderAnswer = (message: Message, isLast: boolean) => {
    const wrap = document.createElement("div");
    const answer = document.createElement("div");
    answer.className = "ggx-chat-answer";
    answer.append(renderMarkdown(message.content));

    if (message.sources?.length) {
      const sources = document.createElement("div");
      sources.className = "ggx-chat-sources";
      const heading = document.createElement("span");
      heading.textContent = "Sources";
      const list = document.createElement("ul");
      for (const source of message.sources) {
        const href = safeHref(source.url);
        if (!href) continue;
        const li = document.createElement("li");
        li.append(makeLink(href, source.title || linkLabel(href)));
        list.append(li);
      }
      sources.append(heading, list);
      answer.append(sources);
    }

    const actions = document.createElement("div");
    actions.className = "ggx-chat-actions";
    actions.append(
      actionButton("Copy answer", ICONS.copy, (button) => {
        navigator.clipboard?.writeText(message.content).then(() => {
          button.innerHTML = icon(ICONS.check);
          setTimeout(() => (button.innerHTML = icon(ICONS.copy)), 1500);
        });
      }),
    );
    if (isLast) actions.append(actionButton("Ask again", ICONS.retry, () => regenerate()));
    // Ratings need the request id the API returns, so they only appear once the API sends one.
    if (message.requestId) {
      for (const rating of ["up", "down"] as const) {
        const button = actionButton(rating === "up" ? "Helpful" : "Not helpful", ICONS[rating], () => rate(message, rating));
        button.setAttribute("aria-pressed", String(message.rating === rating));
        button.disabled = Boolean(message.rating);
        actions.append(button);
      }
    }
    wrap.append(answer, actions);
    return wrap;
  };

  const render = () => {
    messagesEl.textContent = "";
    if (!state.messages.length && !lastFailed) {
      renderEmpty();
      return;
    }
    const lastAssistant = state.messages.findLastIndex((m) => m.role === "assistant");
    state.messages.forEach((message, index) => {
      if (message.role === "user") {
        const el = document.createElement("div");
        el.className = "ggx-chat-user";
        el.textContent = message.content;
        messagesEl.append(el);
      } else {
        messagesEl.append(renderAnswer(message, index === lastAssistant && index === state.messages.length - 1));
      }
    });
    if (loading) {
      const status = document.createElement("div");
      status.className = "ggx-chat-status";
      status.textContent = "Searching the docs…";
      messagesEl.append(status);
    } else if (lastFailed) {
      const error = document.createElement("div");
      error.className = "ggx-chat-error";
      error.setAttribute("role", "alert");
      const text = document.createElement("span");
      text.textContent = "The assistant couldn’t answer right now.";
      const retry = document.createElement("button");
      retry.type = "button";
      retry.textContent = "Try again";
      retry.addEventListener("click", () => regenerate());
      error.append(text, retry);
      messagesEl.append(error);
    }
    scrollToEnd();
  };

  // ---- Talking to the API ----

  const setLoading = (value: boolean) => {
    loading = value;
    sendButton.disabled = value;
    input.disabled = value;
  };

  async function request(question: string, history: Message[]) {
    lastFailed = null;
    setLoading(true);
    render();
    try {
      const pageUrl = new URL(window.location.pathname, window.location.origin);
      const response = await fetch(API_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_message: question,
          session_id: state.session_id,
          user_id: state.user_id,
          history: history.map(({ role, content }) => ({ role, content })),
          context: {
            source: "docs",
            source_page_url: window.location.href,
            source_page_title: pageTitle(),
            // The production URL of this page's Markdown copy, which is what the bot retrieves.
            source_page_markdown_url: `https://${DOCS_HOST}${pageUrl.pathname.replace(/\/?$/, "/")}index.md`,
          },
        }),
      });
      if (!response.ok) throw new Error(`Chat request failed: ${response.status}`);
      const data = await response.json();
      if (typeof data.session_id === "string" && data.session_id) state.session_id = data.session_id;
      if (typeof data.user_id === "string" && data.user_id) state.user_id = data.user_id;
      state.messages.push({
        role: "assistant",
        content:
          typeof data.response === "string" && data.response.trim()
            ? data.response
            : "I didn’t get an answer back. Please try rephrasing the question.",
        timestamp: new Date().toISOString(),
        sources: normalizeSources(data.sources),
        ...(typeof data.request_id === "string" ? { requestId: data.request_id } : {}),
      });
      save();
    } catch {
      lastFailed = question;
    } finally {
      setLoading(false);
      render();
      input.focus();
    }
  }

  function send(question: string) {
    const text = question.trim();
    if (!text || loading) return;
    const history = [...state.messages];
    state.messages.push({ role: "user", content: text, timestamp: new Date().toISOString() });
    save();
    void request(text, history);
  }

  /** Re-asks the last question, replacing its answer if there was one. */
  function regenerate() {
    if (loading) return;
    if (state.messages.at(-1)?.role === "assistant") state.messages.pop();
    const lastUser = state.messages.findLastIndex((m) => m.role === "user");
    if (lastUser < 0) return;
    const question = state.messages[lastUser].content;
    save();
    void request(question, state.messages.slice(0, lastUser));
  }

  function rate(message: Message, rating: "up" | "down") {
    if (!message.requestId || message.rating) return;
    message.rating = rating;
    save();
    render();
    fetch(`${API_BASE}/feedback`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        request_id: message.requestId,
        session_id: state.session_id,
        user_id: state.user_id,
        rating,
        source: "docs",
        source_page_url: window.location.href,
      }),
    }).catch(() => {});
  }

  // ---- Open / close / widen ----

  const isOpen = () => "ggxChatOpen" in html.dataset;

  const setOpen = (open: boolean, persist = true) => {
    if (open) {
      if (!isOpen()) returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      html.dataset.ggxChatOpen = "";
      scrollToEnd();
      input.focus({ preventScroll: true });
    } else {
      delete html.dataset.ggxChatOpen;
      if (panel.contains(document.activeElement)) returnFocus?.focus({ preventScroll: true });
    }
    document.querySelectorAll(":not(html)[data-ggx-chat-open]").forEach((el) => el.setAttribute("aria-expanded", String(open)));
    if (persist) writeUi({ isOpen: open });
  };

  const setWide = (wide: boolean) => {
    if (wide) html.dataset.ggxChatWide = "";
    else delete html.dataset.ggxChatWide;
    expandButton.setAttribute("aria-label", wide ? "Narrow panel" : "Widen panel");
    expandButton.title = wide ? "Narrow panel" : "Widen panel";
    writeUi({ wide });
  };

  // ---- Events ----

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value;
    input.value = "";
    resizeInput();
    send(text);
  });
  const resizeInput = () => {
    input.style.height = "auto";
    input.style.height = `${input.scrollHeight}px`;
  };
  input.addEventListener("input", resizeInput);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      form.requestSubmit();
    }
  });
  panel.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
  closeButton.addEventListener("click", () => setOpen(false));
  expandButton.addEventListener("click", () => setWide(!("ggxChatWide" in html.dataset)));
  clearButton.addEventListener("click", () => {
    if (loading) return;
    state = freshState(state.user_id);
    lastFailed = null;
    save();
    render();
    input.focus();
  });

  const syncFromStorage = () => {
    if (loading) return;
    state = normalizeState(readJson(STORAGE_KEY)) ?? freshState(state.user_id);
    render();
  };
  channel?.addEventListener("message", (event) => {
    if (event.data?.source !== tabId) syncFromStorage();
  });
  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) syncFromStorage();
  });
  render();
  if (isOpen()) setOpen(true, false);

  const api: ChatApi = {
    open: (question?: string) => {
      setOpen(true);
      if (question) send(question);
    },
    close: () => setOpen(false),
    toggle: () => setOpen(!isOpen()),
  };
  panel.ggxChat = api;
  return api;
}

declare global {
  interface HTMLElement {
    ggxChat?: ChatApi;
  }
}
