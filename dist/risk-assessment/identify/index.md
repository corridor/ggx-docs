# Identify AI Agent Risks
Source: https://docs.genguardx.ai/risk-assessment/identify/
Markdown: https://docs.genguardx.ai/risk-assessment/identify/index.md
Description: Answer 11 plain-language questions about an AI agent in GGX to decide which of the 71 Risk Library controls apply, and review or override each control with a reason.

**Identify** is the first working step of a [risk assessment](https://docs.genguardx.ai/risk-assessment/). Instead of asking reviewers to pick risks from a list of 71, it asks what the agent is: what it does, what it uses, who it affects and where it operates. Each [Risk Library](https://docs.genguardx.ai/risk-assessment/risk-library/) control has an *Applies when* rule over those answers, so the answers decide which controls the assessment must document.

## The questions

Open the agent's **Risk Assessment** tab, then **Identify**. The questions are in **About this agent**, in four groups.

| Group | Question | What counts |
|-------|----------|-------------|
| **What it does** | Does this agent use tools or take actions? | Calling an API, querying a database, reading or writing files, sending messages, running code. Only writing a reply does not count. |
| | Can it change something outside itself? | Writing, updating or deleting records; sending emails or messages; spending money; committing the organization. Only reading does not count. |
| | Does a person act on its output before anything happens, or does it act or decide alone? | **Assistive**: a person reads, edits or approves each result. **Autonomous**: the result takes effect with no person in between. |
| | Does it work with other agents? | It calls other agents, they call it, or work is handed between agents. |
| | Does it learn or get tuned from data over time? | Fine-tuning, learning from feedback, or memory that persists between sessions or users. A fixed model and prompt do not count. |
| **What it uses** | Does it answer from documents or a knowledge base that it looks up when asked? | A search over files, manuals, policies, web pages or a database of text (RAG). The model's built-in knowledge does not count. |
| | Does it see, store or produce information about identifiable people? | Names, contact details, account or ID numbers, health or financial details, in the input, the documents, the tools or the output. |
| **Who it affects** | Do people other than its builders use it directly? | Customers, patients, the public or employees. |
| | Does its output make or inform a decision about an individual? | Credit, insurance, health or treatment, hiring or promotion, benefits, eligibility, fraud flags on a person. |
| **Where it operates** | Is its use or its data covered by a sector rule or a law? | Health or financial data, special-category personal data, a regulated sector, EU or other jurisdiction rules, data that must stay in a region. |
| | Does an important process depend on it, or does it run at a scale or on a model shared with others? | An outage would stop a core process, or many users or institutions rely on the same model. |

Each group shows how many of its questions are answered.

## How answers turn controls on

- About 40 controls apply to **every agent**, such as answer correctness and prompt injection resistance.
- The rest depend on the answers. For example, most **Actions** controls apply only when the agent uses tools, and the **Privacy** controls when it handles personal data.
- **An unanswered question never hides a risk.** Until a question is answered, every control that depends on it applies. Answering *no* is what removes them.

A bar under the questions sums up the result, for example **8 risk controls apply, 63 do not**, and leads to Measure.

## Review risk controls

Click **Review risk controls** to see every control of the library and why it applies or not.

*Figure: Review risk controls: a search box, the All, Selected, Not selected, Changed by hand and With notes tabs, and the Accuracy controls, four selected from your answers and six switched off*

- **Search the Risk Library** finds a control by code or name.
- The tabs narrow the list: **All**, **Selected**, **Not selected**, **Changed by hand** and **With notes**, each with its count.
- Each category shows how many of its controls are selected, for example **4 of 10 selected**.
- The right side of each control says why: **From your answers**, or **Switched off** with the reason given by the person who changed it.
- Tick or clear a control to change it by hand. GGX asks for a reason, which stays on record with who changed it and when.
- Add a note to any control; the **With notes** tab finds them again.

Changes save as you make them. Click **Done** to close the panel.

**Caution: Check controls switched off by an older Risk Library**

When an assessment is carried over from an older version of the Risk Library, controls that did not exist before can arrive switched off, with the reason "An older Risk Library was used". Open **Changed by hand** and decide for each one whether it really does not apply. Otherwise whole categories, such as **Privacy** for an agent that handles personal data, stay out of the assessment.

Controls that an organization admin [turned off](https://docs.genguardx.ai/risk-assessment/risk-library/#turn-controls-off-or-add-your-own) for the whole organization are left out, unless the assessment already documented them.

## Next

- [Measure and document](https://docs.genguardx.ai/risk-assessment/measure/) each control that applies.
- See how the answers move [compliance coverage](https://docs.genguardx.ai/risk-assessment/compliance-coverage/): a control that does not apply makes its framework requirements *not applicable* for this agent.
