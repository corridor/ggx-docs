# Agents
Source: https://docs.genguardx.ai/register-and-refine/inventory-management/pipelines/
Markdown: https://docs.genguardx.ai/register-and-refine/inventory-management/pipelines/index.md
Description: A GGX agent composes Models, RAGs, Prompts, and Guardrails with orchestration logic. Covers agent types, anatomy, registration, and testing.

## What is an agent?

An **agent** is how you turn individual building blocks into a working GenAI application in GGX. It wires reusable components — Models, RAGs, Prompts, Guardrails, and even other agents — together with a piece of orchestration code, then takes an input, runs it through that logic, and returns a generated or predicted output.

**Tip: A simple way to picture it**

Think of an agent as a **recipe**: the registered components are the ingredients, and the **orchestration logic** is the set of instructions that decides how they combine.

## A worked example: an IVR assistant

Consider an **IVR (Interactive Voice Response)** assistant that automates customer support calls. Rather than building it as one large block of logic, you compose it from two smaller, reusable sub-agents.

*Figure: Flow of an IVR agent: a caller message passes through Intent Classification then Response Generation to produce a spoken reply.*

*The IVR agent orchestrates two reusable sub-agents in sequence.*

The IVR agent simply orchestrates the two in order:

1. The caller's message arrives.
2. **Intent Classification** labels the intent.
3. **Response Generation** uses that intent to produce the final reply.

Because each sub-agent is registered on its own, you can reuse it elsewhere — the same Intent Classification sub-agent could power a chat widget or an email-triage tool.

**Note: End-to-end flow**

1. Caller says: *"I lost my credit card."*
2. Intent Classification (LLM + Prompt) returns intent: `Report Lost Card`.
3. Response Generation (LLM + Prompt + RAG) replies: *"I'm sorry to hear that. I've blocked your card. Would you like a replacement?"*

## The four agent types

Every agent in GGX is one of four types. Choosing the right one is the first real decision you make when registering — it determines how the agent handles memory and what shape its output takes.

**Chat-Based**

(Stateful) **Best for** conversations, assistants, and multi-turn support.

- Keeps `history` and `context` across turns
- Stays aware of an ongoing conversation
- Output is fixed: `{"output": ..., "context": ...}`

*Example:* a support chatbot that recalls earlier messages.

**Free-Flow**

(Stateless) **Best for** one-shot generative tasks — summarization, drafting, extraction.

- No memory — each input is independent
- Processes one input and is done
- Output shape is whatever you define

*Example:* an agent that summarizes a document in a single pass.

**Classification**

(Fixed labels) **Best for** sorting an input into a known category — sentiment, intent, routing.

- Returns one label from a set you predefine
- Can run single-turn, or take prior `context`
- Output is a fixed label, e.g. `positive`

*Example:* an agent that labels a review as `positive` or `negative`.

**Summarization**

(Document in, text out) **Best for** shortening a document into a summary.

- Takes one input, `document`, a text
- Returns text; the output type is fixed to a string
- Has no history or context, and no configuration arguments

*Example:* an agent that summarizes a clinical note.

**Tip: Which should I choose?**

Pick **Chat-Based** for a back-and-forth conversation, **Classification** when the answer must be one of a fixed set of labels, **Summarization** to summarize a document, and **Free-Flow** for any other one-shot task.

## Anatomy of an agent

Regardless of type, every agent has the same three-part shape: it receives **inputs**, runs **scoring logic** that draws on **registered resources**, and returns an **output**.

*Figure: Agent anatomy: an input flows into scoring logic, which draws on registered resources, and returns an output.*

*Inputs flow into scoring logic, which calls on registered resources to produce an output.*

**Note**

For chat agents, the returned `context` is fed back in on the next turn — that is how the agent stays aware of an ongoing conversation.

## Adding an agent to the registry

The **Agents** page (**Data & AI Assets → Agents**) is the central place where all registered agents live, organized into customizable groups. From here you can track, monitor, test, and create agents. There are two ways to add one:

**Create from scratch**

Build the logic directly in GGX with the Python Function Editor. A transparent, white-box approach: every component is registered inside GGX and stitched together, so each can be independently tested, validated, and debugged.

**Connect an external agent**

Integrate an agent already running elsewhere through its API. A black-box approach where the agent's internals are abstracted away and interaction is limited to invoking it and consuming its outputs.

## Registering an agent from scratch

Click **Create** on the Agents page, then work through the registration form:

1. **Name and alias.** (required) Give the agent a clear name, and an **Alias**: a code-safe variable name other agents use to refer to this one — lowercase with underscores, no spaces. For our running example: `card_assistant`.

2. **Agent type.** Choose what kind of agent you are registering:
   - **Code Based** (Python Function) — write the logic in Python on this page.
   - **Prebuilt External Agent** (External Agent) — connect an agent built on Vertex AI Agent Builder, Salesforce Agentforce, Vapi and similar platforms.
   - **Code Repo** — run an agent written in one of the project's [Code Repos](https://docs.genguardx.ai/register-and-refine/inventory-management/#code-repos). Each chat message runs the latest commit of the branch you choose.

   *Figure: The first step of creating an agent: name, alias, and the choice of Code Based, Prebuilt External Agent or Code Repo*

3. **Description and details.** On the **Details** tab, add a plain-English description of what the agent does, when to use it, and when not to — it is what teammates read when deciding whether to reuse it. Set the **Group**, **Permissible Purpose**, and metadata like **Usecase Type** and **Task Type**.

4. **Agent, interaction, and context type.** These three move together:
   - **Agent Type** — pick a chat-based, free-flow, classification or summarization agent (shown, for example, as *Chat Based Agent*). A summarization agent always takes `document` as its input and returns a string, so GGX fills in the input and output types and hides the context type and arguments.
   - **Interaction Type** — set automatically from the agent type; for chat it is the OpenAI completions format, `TypedDict[{'role': str, 'content': str}]`.
   - **Context Type** — required for chat agents; the data type of the `context` carried between turns, e.g. `dict[str, str]`.

5. **Config, resources, and model file.** Attach what the logic needs:
   - **Add Config** — input arguments or configuration values, each with a type and default.
   - **Add Resources** — registered Models, Prompts, RAGs, Global Functions, Guardrails, or agents.
   - **Add Pipeline Model File** — a custom model or supporting file, if required.

6. **Write the scoring logic.** In the editor, write the Python that ties everything together and returns the result. Use **Format Code** to tidy it and **Test Code** to run it against sample input before saving.

   *Figure: The Code tab of an agent: the configuration panel with alias, input type, agent type, interaction type, context type and resources, including its models, prompts and sub-agents, next to the agent's Python code*

7. **Finish registration.** Optionally add starting examples for human-in-the-loop testing and notes under **Additional Information**, then click **Create**. The agent is saved as a **Draft** until promoted.

Once created, an agent's page has these tabs: **Details**, **Code**, **Chats** (its test sessions, see [The Chats tab](#the-chats-tab); **Summaries** for a summarization agent, **Classifications** for a classification agent, **Runs** for a free-flow agent), **Dashboard**, **Jobs**, **Risk Assessment**, **Approvals** and **Change History**. The header shows its version and status, with **Run**, **Copy** and **Clone**. The **⋮** menu adds **Deploy**, **Export As Python Code**, **Use with SDK**, **Move to Another Project** and **Create Feedback Portal**.

## Variables available in scoring logic

When you write scoring logic for a **chat agent**, several variables are provided automatically — you do not need to declare them.

| Variable | Type | What it holds |
|----------|------|---------------|
| `user_message` | `str` | The current message from the user. |
| `history` | `list[TypedDict[{'role': str, 'content': str}]]` | All previous messages, in standard OpenAI format. |
| `context` | your **Context Type** | Information carried over from earlier turns. |
| `cache` | `dict` | A store for intermediate, reusable objects so expensive work is not repeated. One cache per agent, shared across all executions. |

**Note: About the output**

The output of a chat agent is fixed as a dictionary — `{"output": string, "context": custom type}`. The `output` is the reply shown to the user; the `context` is whatever you want available on the next turn, typed by the **Context Type** from Step 4.

## Testing your agent

Once an agent is created, validate its behaviour before relying on it. There are three ways to test, in increasing order of thoroughness.

*Figure: Three escalating test levels: Quick Test, Interactive Test, and Bulk Simulation, in increasing order of thoroughness.*

*From a quick sanity check on one input to a full run over an entire dataset.*

### Quick Test — during development

A fast sanity check while you are still writing the logic; it runs the code without saving.

1. While creating or editing the agent, scroll to the **Code** section.
2. Click **Test Code** in the bottom-right corner of the editor.
3. Enter sample inputs and confirm the logic returns what you expect.

### Interactive Test — feedbacks after initial version is created 

Once saved, test the agent the way an end user would experience it.

1. Navigate to your saved agent.
2. Click **Run → Start Chat** in the top-right corner.
3. Enter sample messages to walk through the full conversation flow.
4. Confirm the outputs match the expected behaviour.

**Note: Start Chat is for chat-based agents**

**Start Chat** is available only for **chat-based** agents. For **free-flow** and **classification** agents, use **Test Code** instead — call the function with sample inputs to check the output.

For a **summarization** agent, the same **Run** menu shows **Generate Summary**. Paste the text into **Document**, or click **Upload Document** to load a file, then click **Summarize**. The result appears under **Summary**, with **Copy** to copy it and **Clear** to start again. Each test is listed on the **Summaries** tab.

### Bulk Simulation — validation at scale before for approvals

A single input tells you the agent *works*; a **bulk simulation** tells you how it behaves across many real cases. It runs every row of a dataset through the agent, producing one output per record. Use it to:

- Spot edge cases and inconsistent outputs a single test would miss.
- Measure quality across a representative dataset before promoting.
- Attach the run as evidence in the agent's **Risk Assessment** tab.

**Tip: When to use which**

Reach for **Quick Test** while writing the logic, **Interactive Test** to feel the end-user experience, and a **Bulk Simulation** before promoting to production — the most thorough check of the three.

## The Chats tab

The **Chats** tab of a chat-based agent collects every conversation held with this version of the agent: chats started from **Start Chat**, from **Run → Start Chat**, and from [feedback portals](https://docs.genguardx.ai/evaluate-and-approve/feedback-portals/) that test it. Use it to see how much of the agent has been tested, how often reviewers liked its answers, and to open any conversation.

*Figure: The Chats tab of an approved agent: the Personas and Start Chat buttons, the Total, Response Accuracy and Review Coverage tiles at chat level, and the list of chats with their rating, creator and date*

### Statistics

Three tiles sit above the list. Switch between **Chat Level** and **Message Level** to count whole chats or single answers.

| Tile | Chat Level | Message Level |
|------|------------|---------------|
| **Total** | The number of chat sessions. | The number of answers the agent generated. |
| **Response Accuracy** | The share of reviewed chats that were rated correct. | The share of reviewed answers that were rated correct. |
| **Review Coverage** | The share of chats that have been reviewed. The line underneath says how many are still pending. | The share of answers that have a rating, with the number still pending review. |

The two levels can differ a lot. A chat can count as reviewed while several of its answers have no rating, so Review Coverage is usually lower at message level.

*Figure: Message Level statistics: 15,143 generated responses, 94.48% accuracy on reviewed responses and 40.94% review coverage, with 8,943 responses pending review*

### The list of chats

Each row shows the chat's **Name**, its **Rating** (the 👍 and 👎 counts of its answers), **Created By** and **Created Date**. Type in **Search** to find a chat by name, or use the filter icon in a column header. The trash icon in the **Action** column deletes a chat.

Click a chat to open it in a side panel. Every answer shows how long it took to generate, its 👍 and 👎 buttons, a copy button and a **⋮** menu with **Copy Link**, **Add Comment** and **View Feedback Activity**, which shows who rated the answer and when. When the person who typed the messages played a persona, the messages read "*persona* as *user*". Use the arrows at the top of the panel to step to the previous or next chat.

The **⋮** menu at the top of a chat offers:

| Option | What it does |
|--------|--------------|
| **Debug Mode** | A switch that turns the debug view of the chat on or off. |
| **Edit Session** | Changes the chat's details. To rename it only, click the pencil next to its name. |
| **Compare with other chat** | Opens another chat side by side with this one. |
| **Download Transcript** | Saves the conversation as a file. |
| **Delete Chat** | Deletes the chat. |
| **Create New Session** | Starts a new chat with the agent. |
| **Create Feedback Portal** | Creates a [feedback portal](https://docs.genguardx.ai/evaluate-and-approve/feedback-portals/) for this agent. |

*Figure: An open chat with its ⋮ menu: Debug Mode, Edit Session, Compare with other chat, Download Transcript, Delete Chat, Create New Session and Create Feedback Portal*

### Start a chat

Click **Start Chat**. The panel offers two ways to begin:

- **Pinned** and **Recently used**: pick an opening message that you pinned or that someone used recently, then send it.
- Type your own message in the box at the bottom.

Above the box, choose the **persona** to play. The persona's context is passed to the agent, so a chat as a patient with heart failure starts with that patient's record. Ratings and comments work the same as in any [test session](https://docs.genguardx.ai/evaluate-and-approve/human-testing/).

### Personas

Click **Personas** to manage the people testers can play. Each persona has three fields:

| Field | What to enter |
|-------|---------------|
| **Person Name** | A short label shown in the persona picker, for example "Margaret Ellis, 74F". |
| **Person Description** | Who the person is and how they behave, for example "Downplays every symptom and refuses to go to the emergency department". |
| **Context** | The value passed to the agent as its starting `context`. It must be a valid Python value of the agent's **Context Type**. |

Click **Add Persona** to add one, drag a persona by its handle to reorder the list, or use the trash icon to remove it. Click **Save** to keep the changes.

*Figure: The Persona Examples panel: a list of personas, each with a handle to reorder it and a trash icon, and the Save button*

**Tip: Cover the hard cases with personas**

Mix personas with full records, personas with demographics only (to test what the agent asks first) and difficult behaviours, such as a confused caller, a terse one, a non-native speaker or someone who tries to break the rules. Testers then reach those cases without having to invent them.

## A complete example: a card replacement assistant

This example fills in every field for a realistic **chat-based agent** that helps customers replace a lost card.

<details class="ggx-details">
<summary>Page fields for <code>card_assistant</code></summary>

| Field | Value |
|-------|-------|
| Description | *"Conversational assistant that helps a customer report a lost card and request a replacement. Use for card-servicing chats; not for fraud disputes."* |
| Alias | `card_assistant` |
| Input Type | Python Function |
| Agent Type | Chat Based Agent |
| Context Type | `dict[str, str]` |
| Resources | `kb` (a RAG over the card-policy knowledge base), `reply_prompt` (a Prompt), `chat_model` (an LLM) |

</details>

**Chat-Based scoring logic**

```python title="card_assistant — scoring logic"
# Retrieve relevant card-policy passages for the user's message
docs = kb.search(user_message, top_k=3)  # (1)!

# Fill the prompt with the retrieved policy and the conversation so far
filled_prompt = reply_prompt(
    user_message=user_message,
    history=history,
    policy_docs=docs,
)

# Generate the reply
reply = chat_model(filled_prompt)

# Track where we are in the flow so the next turn knows the
# customer has already confirmed the card was lost
updated_context = dict(context)
updated_context["stage"] = "replacement_offered"  # (2)!

return {"output": reply, "context": updated_context}  # (3)!
```

1. `kb`, `reply_prompt`, and `chat_model` are **Resources** added in Step 5. `user_message` and `history` are provided automatically.
2. On the next turn, `context["stage"]` is available again — so the agent knows not to ask *"did you lose your card?"* twice.
3. Chat agents **must** return this exact `{"output", "context"}` shape.

**Free-Flow variant**

A **Free-Flow** agent is simpler — no history, no context, and you define the output shape. For example, scoring the urgency of a support ticket:

```python title="urgency_scorer — scoring logic"
# `ticket_text` is a Config argument defined via Add Config
filled_prompt = urgency_prompt(ticket=ticket_text)
score = chat_model(filled_prompt)

return {"urgency": score}
```

**Classification variant**

A **Classification** agent returns one label from a set you predefine at registration. For example, routing an incoming support message to the right team:

```python title="support_router — scoring logic"
# Allowed labels are predefined when the pipeline is registered
filled_prompt = routing_prompt(message=user_message)
label = chat_model(filled_prompt)  # one of: billing, technical, general

return label
```

## Connecting an external agent

If an agent already runs in another environment, connect it to GGX instead of rebuilding it. On the New Agent page, set **Input Type** to **External Agent** and provide the agent's API connection.

For example, an agent built in **Vertex AI Agent Playbooks** can be connected through its API. Integrations for common providers — **Vertex AI Agent Playbooks, AgentForce, Microsoft Copilot Studio, Vapi AI**, and others — are configured in the Integration Module, and new providers can be added by extending the framework.

**Note**

Once connected, an external agent is tracked, tested, and monitored exactly like an agent built from scratch.

[Browse available integrations](https://docs.genguardx.ai/integrations/)

## Agent risk assessment

Each agent has a dedicated **Risk Assessment** tab for documenting its assumptions, risks, and mitigations. Risks are recorded across several dimensions, and you can attach simulations as evidence of the testing performed.

These are example dimensions — the set is configurable and can be auto-detected from an agent's configuration:

| Dimension | What it captures |
|-----------|------------------|
| **Accuracy** | How reliably the agent produces correct results. |
| **Stability** | How consistently it behaves across inputs and over time. |
| **Ethics** | Fairness, bias, and responsible-use considerations. |
| **Vulnerability** | Exposure to misuse, adversarial input, or failure modes. |

Each risk is rated before mitigation (inherent) and after it (residual). You can also pick frameworks such as the EU AI Act, see how far the assessment covers them, and sign the assessment off. See [Risk Assessment and Compliance](https://docs.genguardx.ai/evaluate-and-approve/risk-assessment/).

## Capabilities unlocked by registration

Registering an agent — rather than running a loose script — is what turns it into a governed, reusable asset:

| Capability | What you get |
|------------|--------------|
| **Change tracking** | Automatic recording of modifications, with efficient version upgrades. |
| **Purpose enforcement** | Automatic detection of Permissible Purpose violations. |
| **Testing & comparison** | Evaluate against other agents using custom and standardized validation kits. |
| **Reusability** | Reuse across downstream applications, with visibility through Lineage Tracking. |
| **Auditable path to production** | A transparent, fully auditable journey with easier production monitoring. |
| **Human Integrated Testing** | Feedback logging and human-in-the-loop testing for chat-based agents. |
| **Executable artifacts** | Extract ready-to-productionize artifacts straight from the asset's page. |
| **Better collaboration** | A shared base for continuous development and testing. |
