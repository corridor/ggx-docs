/**
 * Minimal, safe Markdown rendering for GGX Docs Assistant answers: paragraphs, headings, nested
 * lists, code blocks, bold, italics, inline code and links. Everything is built as DOM nodes
 * (never innerHTML) and links are limited to http(s) and relative URLs.
 */

export const DOCS_HOST = "docs.genguardx.ai";


export function safeHref(raw: string): string | null {
  const value = raw.trim().replace(/[.,;:!?)]+$/, "");
  try {
    const url = new URL(value, window.location.href);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    // The bot cites the Markdown copies of pages (…/index.md); link readers to the page itself,
    // on whichever host is serving these docs (localhost in dev, docs.genguardx.ai in production).
    if (url.hostname === DOCS_HOST || url.origin === window.location.origin) {
      const path = url.pathname.replace(/index\.md$/, "");
      return `${window.location.origin}${path}${url.search}${url.hash}`;
    }
    return url.href;
  } catch {
    return null;
  }
}

export function linkLabel(href: string) {
  const url = new URL(href);
  if (url.origin !== window.location.origin) return url.hostname + url.pathname.replace(/\/$/, "");
  const last = url.pathname.split("/").filter(Boolean).pop();
  if (!last) return "Docs home";
  return last.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase());
}

export function makeLink(href: string, text: string) {
  const a = document.createElement("a");
  a.href = href;
  a.textContent = text;
  if (new URL(href).origin !== window.location.origin) {
    a.target = "_blank";
    a.rel = "noreferrer";
  }
  return a;
}

const INLINE_PATTERN =
  /(`[^`\n]+`)|(\*\*[^*\n]+\*\*|__[^_\n]+__)|(\[[^\]\n]+\]\([^)\s]+\))|(https?:\/\/[^\s<>()"']+)|(\*[^*\s][^*\n]*\*)/g;

function appendInline(parent: HTMLElement, text: string) {
  let last = 0;
  for (const match of text.matchAll(INLINE_PATTERN)) {
    const index = match.index ?? 0;
    if (index > last) parent.append(text.slice(last, index));
    const [token, code, bold, link, bare, italic] = match;
    if (code) {
      const el = document.createElement("code");
      el.textContent = code.slice(1, -1);
      parent.append(el);
    } else if (bold) {
      const el = document.createElement("strong");
      appendInline(el, bold.slice(2, -2));
      parent.append(el);
    } else if (link) {
      const [, label, href] = link.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/) ?? [];
      const safe = href ? safeHref(href) : null;
      parent.append(safe ? makeLink(safe, label) : label ?? token);
    } else if (bare) {
      const trailing = bare.match(/[.,;:!?]+$/)?.[0] ?? "";
      const safe = safeHref(bare);
      parent.append(safe ? makeLink(safe, linkLabel(safe)) : bare);
      if (trailing && safe) parent.append(trailing);
    } else if (italic) {
      const el = document.createElement("em");
      el.textContent = italic.slice(1, -1);
      parent.append(el);
    }
    last = index + token.length;
  }
  if (last < text.length) parent.append(text.slice(last));
}

const LIST_ITEM = /^(\s*)([-*•]|\d+[.)])\s+(.*)$/;
const indentOf = (line: string) => line.match(/^\s*/)?.[0].replace(/\t/g, "    ").length ?? 0;

/** Parses a (possibly nested, possibly blank-line separated) list starting at `start`. */
function parseList(lines: string[], start: number): { list: HTMLOListElement | HTMLUListElement; next: number } {
  const first = lines[start].match(LIST_ITEM)!;
  const baseIndent = indentOf(lines[start]);
  const ordered = /\d/.test(first[2]);
  const list = document.createElement(ordered ? "ol" : "ul");
  if (ordered) {
    const startNumber = Number.parseInt(first[2], 10);
    if (startNumber > 1) (list as HTMLOListElement).start = startNumber;
  }

  let i = start;
  let current: HTMLLIElement | null = null;
  while (i < lines.length) {
    const line = lines[i];

    // A blank line ends the list unless the list carries on after it.
    if (!line.trim()) {
      let j = i + 1;
      while (j < lines.length && !lines[j].trim()) j += 1;
      const resumes = j < lines.length && (indentOf(lines[j]) > baseIndent || (LIST_ITEM.test(lines[j]) && indentOf(lines[j]) === baseIndent));
      if (!resumes) break;
      i = j;
      continue;
    }

    const indent = indentOf(line);
    const item = line.match(LIST_ITEM);

    if (item && indent > baseIndent + 1 && current) {
      const nested = parseList(lines, i);
      current.append(nested.list);
      i = nested.next;
      continue;
    }
    if (item && indent <= baseIndent + 1) {
      if (indent < baseIndent || /\d/.test(item[2]) !== ordered) break;
      current = document.createElement("li");
      appendInline(current, item[3]);
      list.append(current);
      i += 1;
      continue;
    }
    // An indented line that is not a new item continues the current item.
    if (current && indent > baseIndent) {
      current.append(" ");
      appendInline(current, line.trim());
      i += 1;
      continue;
    }
    break;
  }
  return { list, next: i };
}

export function renderMarkdown(markdown: string): DocumentFragment {
  const fragment = document.createDocumentFragment();
  const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (/^\s*```/.test(line)) {
      const code: string[] = [];
      i += 1;
      while (i < lines.length && !/^\s*```/.test(lines[i])) code.push(lines[i++]);
      i += 1;
      const pre = document.createElement("pre");
      const el = document.createElement("code");
      el.textContent = code.join("\n");
      pre.append(el);
      fragment.append(pre);
      continue;
    }

    const heading = line.match(/^\s*#{1,6}\s+(.*)$/);
    if (heading) {
      const p = document.createElement("p");
      p.className = "ggx-chat-md-heading";
      appendInline(p, heading[1]);
      fragment.append(p);
      i += 1;
      continue;
    }

    if (LIST_ITEM.test(line)) {
      const parsed = parseList(lines, i);
      fragment.append(parsed.list);
      i = parsed.next;
      continue;
    }

    if (!line.trim()) {
      i += 1;
      continue;
    }

    const paragraph: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^\s*```/.test(lines[i]) &&
      !/^\s*#{1,6}\s/.test(lines[i]) &&
      !LIST_ITEM.test(lines[i])
    ) {
      paragraph.push(lines[i].trim());
      i += 1;
    }
    const p = document.createElement("p");
    appendInline(p, paragraph.join(" "));
    fragment.append(p);
  }

  return fragment;
}

