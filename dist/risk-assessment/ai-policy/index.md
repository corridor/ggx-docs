# AI Policy: Frameworks and Your Own Policy
Source: https://docs.genguardx.ai/risk-assessment/ai-policy/
Markdown: https://docs.genguardx.ai/risk-assessment/ai-policy/index.md
Description: Choose the AI frameworks agents are assessed against in GGX, set the default, and map your organization's AI policy PDF to risk controls, uploaded or imported from a GRC tool.

**AI Policy** decides what every [risk assessment](https://docs.genguardx.ai/risk-assessment/) in the organization is measured against: the built-in [frameworks](https://docs.genguardx.ai/risk-assessment/frameworks/), such as the EU AI Act and the NIST AI RMF, and your organization's own AI policy. Open it under **Org Settings → Risk Controls → AI Policy**. Everyone can read it; only an organization admin changes it.

*Figure: Org Settings → AI Policy: the built-in frameworks with their issuer and version, an on/off switch for each, the default policy and the Add your AI policy button*

## How it fits together

1. **AI Policy** switches on your policy and the built-in frameworks. One is the default.
2. Each requirement of those frameworks, and each passage of your policy, is mapped to the controls of the [Risk Library](https://docs.genguardx.ai/risk-assessment/risk-library/). A requirement such as EU AI Act Art. 15(1) points at controls such as ACC-01.
3. On an agent's assessment, [Identify](https://docs.genguardx.ai/risk-assessment/identify/) decides which controls apply and [Measure](https://docs.genguardx.ai/risk-assessment/measure/) documents them.
4. The assessment's [Compliance coverage](https://docs.genguardx.ai/risk-assessment/compliance-coverage/) reads that work through each framework that is on.

## Frameworks

The list is grouped as **Your organization**, **Built-in frameworks** and **Archived** (folded). Each row shows the issuer, the version and the publication date, and a tag such as **Finance** for frameworks written for one industry.

| Framework | Issuer | Binding force |
|-----------|--------|---------------|
| [OCC SI Framework](https://docs.genguardx.ai/risk-assessment/frameworks/occ-si-framework/) | Office of the Comptroller of the Currency | Supervisory guidance for examiners |
| [NIST AI RMF 1.0](https://docs.genguardx.ai/risk-assessment/frameworks/nist-ai-rmf/) | NIST | Voluntary |
| [NIST AI 600-1](https://docs.genguardx.ai/risk-assessment/frameworks/nist-ai-600-1/) | NIST | Voluntary |
| [EU AI Act](https://docs.genguardx.ai/risk-assessment/frameworks/eu-ai-act/) | European Union | Law |
| [OWASP LLM Top 10](https://docs.genguardx.ai/risk-assessment/frameworks/owasp-llm-top-10/) | OWASP GenAI Security Project | Awareness list |
| [CBUAE AI Consumer Protection Guidance](https://docs.genguardx.ai/risk-assessment/frameworks/cbuae-ai-consumer-protection/) | Central Bank of the UAE | Supervisory guidance |
| [MAS AI Risk Management Guidelines](https://docs.genguardx.ai/risk-assessment/frameworks/mas-ai-risk-management/) | Monetary Authority of Singapore | Supervisory guidelines |

- Turn a framework or policy on or off with its switch. A framework that is off is left out of the Risk Assessment page. If none is on, the page shows **No AI policy is on**.
- Choose the **Default AI policy** at the top. Its row shows a **Default** tag.

### Open a framework

| Tab | Contents |
|-----|----------|
| **Summary** | Headed sections that summarize the framework or policy. |
| **Documents** | The official texts and companion documents, each with **Open** or **Download**. |
| **Controls** | The controls the framework uses. Built-in frameworks only. |
| **Mapping** | Where it meets the Risk Library (below). |
| **About** | Issuer, version, publication date, status, binding force and jurisdiction. |

### Framework mapping

For a built-in framework, **Mapping** shows how its requirements are covered by the Risk Library. GenGuardX maintains it, and it cannot be changed here.

*Figure: The Mapping tab of EU AI Act: the counts of covered requirements and used controls, the By requirement and By control switch, the search and the Not covered yet filter, and Article 5 requirements with their mapped controls*

- The counts at the top show how many requirements are covered, how many are **not covered yet**, and how many of the library's controls the framework uses.
- Switch between **By requirement** and **By control**, search, and filter to the requirements no control covers.
- A requirement with no control is marked **Out of scope** (not a duty of an agent) or **Not in the library yet**.
- Each requirement shows its text, **View in document** to open the official source at that passage, and its controls with their [strength](https://docs.genguardx.ai/risk-assessment/risk-library/#mapping-strength).

The same mapping is published on each framework's page in these docs, for example [EU AI Act](https://docs.genguardx.ai/risk-assessment/frameworks/eu-ai-act/#requirement-mapping).

## Your AI policy

### Add your AI policy

1. Click **Add**.
2. Enter a **Name**, a **Version** and an **Effective date**.
3. Click **Add PDF** and choose one or more PDF files. At least one is required.
4. Click **Save**.

Use **Edit details** to change it or **Remove** to delete it. Removing a policy also deletes its mapping to Risk Library controls and cannot be undone.

### Import from a GRC tool

If your policy lives in a GRC tool, click **Import** instead of uploading it.

1. Choose the tool. Connected tools come first; an organization admin can connect one from the same dialog.
2. Search and pick the policy.
3. GGX opens the same **Add your AI policy** dialog with the document filled in. Check the name, version and effective date, then save.

Drata and OneTrust policies are imported as documents. Vanta, Secureframe and ServiceNow IRM policies are listed with their name, status and a link, and you upload their PDF yourself. The imported file is named after its source, for example *AI Use Policy (from Drata).pdf*. See [GRC tools](https://docs.genguardx.ai/integrations/grc-tools/).

### Map passages to controls

For your own policy, the **Mapping** tab shows the PDF next to the Risk Library controls.

1. Select words in the policy, as you would to comment in Word.
2. In the box that opens, enter an **Identifier** (for example `4.3.1`) and search for the **Risk controls** the passage relates to.
3. Click **Save annotation**.

Click a highlight to see its controls. In the Risk Library, each control lists the passages that point at it, tagged **Your policy**. When you click **Upload a new version**, passages that GGX cannot place with certainty on the new PDF turn orange: open each one, check it and save it. Annotations belong to one policy version.

If your policy asks for something no control covers, [add a control of your own](https://docs.genguardx.ai/risk-assessment/risk-library/#turn-controls-off-or-add-your-own) and map the passage to it.

## Related

- [AI frameworks in GGX](https://docs.genguardx.ai/risk-assessment/frameworks/)
- [Risk Library](https://docs.genguardx.ai/risk-assessment/risk-library/)
- [GRC tools](https://docs.genguardx.ai/integrations/grc-tools/)
