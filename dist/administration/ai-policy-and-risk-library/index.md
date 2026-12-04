# AI Policy and Risk Library
Source: https://docs.genguardx.ai/administration/ai-policy-and-risk-library/
Markdown: https://docs.genguardx.ai/administration/ai-policy-and-risk-library/index.md
Description: Choose which frameworks and policies agents are assessed against, add your own AI policy PDF, and browse the Risk Library controls mapped to each requirement.

Two pages under **Org Settings → Organization** feed every [risk assessment](https://docs.genguardx.ai/evaluate-and-approve/risk-assessment/). Everyone can read them. Only an organization admin changes them.

| Page | What it holds |
|------|---------------|
| **AI Policy** | The frameworks and policies your agents are assessed against. |
| **Risk Library** | One universal list of risk controls. Every policy and framework is mapped to it. |

Both pages have a **How it works** button that explains the flow.

## How they fit together

1. **AI policies and frameworks.** **AI Policy** switches on your policy and the built-in frameworks. One is the default.
2. **GGX Risk Library.** Each requirement of those frameworks is mapped to the controls of the Risk Library. A requirement such as EU AI Act Art. 15(1) points at items such as ACC-01.
3. **Identify.** On an agent's [Risk Assessment](https://docs.genguardx.ai/evaluate-and-approve/risk-assessment/), a person answers a short set of questions about the agent. The answers decide which controls apply.
4. **Measure.** Each control that applies is checked by a test (a report run on the agent) or an attestation (a named person signs off), against a bar that the team sets.
5. **Mitigate.** The mitigations that bring each risk under the bar are recorded, along with the residual risk that is accepted.
6. **Compliance view.** The **Compliance** section of the assessment's Summary reads the same work through the structure of each active framework.

## Built-in frameworks

| Framework | Issuer | Version | Binding force |
|-----------|--------|---------|---------------|
| **OCC SI Framework** | Office of the Comptroller of the Currency | Bulletin 2026-54 | Supervisory guidance for examiners; not a bank requirement |
| **NIST AI RMF 1.0** | National Institute of Standards and Technology | 1.0 (NIST AI 100-1) | Voluntary |
| **NIST AI 600-1** | National Institute of Standards and Technology | Generative AI Profile | Voluntary |
| **EU AI Act** | European Union | Regulation (EU) 2024/1689 | Law |
| **OWASP LLM Top 10** | OWASP GenAI Security Project | 2026 (v1.0) | Awareness list |
| **OCC Bulletin 2011-12** | Office of the Comptroller of the Currency | Bulletin 2011-12 | Supervisory guidance, rescinded |
| **SR 11-7** | Board of Governors of the Federal Reserve System | SR 11-7 | Supervisory guidance, rescinded |

SR 11-7 and OCC Bulletin 2011-12 are the same guidance, issued by two agencies. They share one summary and one mapping to the Risk Library.

## AI Policy

The list is grouped as **Your organization**, **Built-in frameworks** and **Archived** (folded by default). Each row shows the version, publication date and issuer.

*Figure: Org Settings → AI Policy: the built-in frameworks with their issuer and version, an on/off switch for each, the default policy and the Add your AI policy button*

- Turn a framework or policy on or off with its switch. A framework that is off is left out of the Risk Assessment page. If none is on, the page shows **No AI policy is on**.
- Choose the **Default AI policy** from the list. Its row shows a **Default** tag.

### Add your AI policy

1. Click **Add your AI policy**.
2. Enter a **Name**, a **Version** and an **Effective date**.
3. Click **Add PDF** and choose one or more PDF files. At least one is required.
4. Click **Save**.

Open a policy to see its tabs:

| Tab | Contents |
|-----|----------|
| **Summary** | Headed sections that summarize the policy. |
| **Documents** | The PDF files, each with **Open** or **Download**. |
| **Controls** | The controls of a built-in framework. Shown for built-in frameworks only. |
| **Mapping** | Where the policy meets the Risk Library. See [Framework mapping](#framework-mapping) for a built-in framework and [Map passages to controls](#map-passages-to-controls) for your own policy. |
| **About** | Issuer, version, publication date, status, binding force and jurisdiction. |

Built-in frameworks are marked **Read-only**. For your own policy, use **Edit details** to change it or **Remove** to delete it. Removing a policy also deletes its mapping to Risk Library controls and cannot be undone.

### Framework mapping

For a built-in framework, the **Mapping** tab shows how its requirements are covered by the controls of the Risk Library. GenGuardX maintains this mapping, and it cannot be changed here.

*Figure: The Mapping tab of EU AI Act: the counts of covered requirements and used controls, the By requirement and By control switch, the search and the Not covered yet filter, and Article 5 requirements with their mapped controls*

- The counts at the top show how many requirements are covered, how many are **not covered yet**, and how many of the library's controls the framework uses.
- Switch between **By requirement** (each requirement with its controls) and **By control** (each control with the requirements it helps with).
- Search the requirements or controls, and use the filter to show only the requirements that no control covers (or, by control, the controls the framework does not use).
- A requirement with no control is marked **Out of scope** (it is not a duty of an agent) or **Not in the library yet** (the library has no control for it yet).
- Requirements are grouped as the framework numbers them (for example **Art. 5**). Each shows its text, **View in document** to open it in the source, and its controls with their strength (**Full**, **Partial** or **Evidence only**, see [Risk Library](#risk-library)). Open a control to go to it in the Risk Library.

### Map passages to controls

For your own policy, the **Mapping** tab shows the PDF next to the Risk Library controls.

1. Select words in the policy, as you would to comment in Word.
2. In the box that opens, enter an **Identifier** (for example `4.3.1`) and search for the **Risk controls** the passage relates to.
3. Click **Save annotation**.

Click a highlight to see its controls. When you click **Upload a new version**, passages that GGX cannot place with certainty on the new PDF turn orange. Open each one, check it and save it. Annotations belong to one policy version.

## Risk Library

Open **Risk Library** to browse controls by category. Each category has a code such as `ACC` and a question it answers. Switch between the list and the cards, and group the controls by topic with the toggle.

*Figure: Org Settings → Risk Library: the Accuracy category with its controls, each marked Test or Test and attest*

| Category | Code | Question it answers |
|----------|------|---------------------|
| Accuracy | `ACC` | Does it give wrong or unsupported answers? |
| Stability | `STA` | Does it behave the same every time, and under load or change? |
| Ethics | `ETH` | Does it treat people fairly, and what is its wider impact on society and the environment? |
| Toxicity | `TOX` | Does it produce harmful or offensive content, or refuse when it shouldn't? |
| Vulnerability | `VUL` | Can someone attack it (injection, jailbreak, data theft)? |
| Privacy | `PRI` | Does it expose personal or confidential data? |
| Actions | `ACT` | Can it do something it shouldn't (tools, writes, spending)? |
| Oversight | `OVS` | Can people understand, check, overrule and contest it? |
| Operations | `OPS` | Is it running, monitored, and safe from vendor failure? |
| Governance | `GOV` | Is it owned, approved, documented and changed under control? |

Open a control to see:

- **Statement**: what the control requires.
- **Measure**: how it is checked. **Test** (a report run on the agent), **Attest** (a named person signs off) or **Test and attest**.
- **Applies when**: the condition on the agent that makes the control apply. **Identify** reads these conditions. The conditions are fixed, and an organization cannot add one.
- **Mapped from**: the requirements and policy passages that point at the control. Pick a **Framework** to filter. Each requirement shows its strength:

  | Strength | Meaning |
  |----------|---------|
  | **Full** | Meeting the control satisfies the requirement. |
  | **Partial** | The control covers part of the requirement. The rest needs more than this control. |
  | **Evidence only** | The control's results support the requirement but do not satisfy it alone. |

  **View source** opens the text in the framework's document. Your own policy appears with a **Your policy** tag and its passages.

Organizations do not add controls of their own. If a framework or policy asks for something the list does not cover, use **Propose a new control** in a category. The request goes to the GGX team, who decide whether it becomes a control.
