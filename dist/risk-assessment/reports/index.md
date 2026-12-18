# AI Risk Assessment Reports and GRC Evidence
Source: https://docs.genguardx.ai/risk-assessment/reports/
Markdown: https://docs.genguardx.ai/risk-assessment/reports/index.md
Description: Export an AI agent's risk assessment from GGX as a PDF or Word report, or send it as evidence to Vanta, Drata, Secureframe or ServiceNow IRM.

A [risk assessment](https://docs.genguardx.ai/risk-assessment/) is most useful when the people outside GGX can see it: the model risk committee, the auditor, the compliance team that keeps evidence in a GRC tool. GGX exports it as a report and can send it straight to a connected GRC tool.

## Download the report

Open the **⋮** menu of an agent's **Risk Assessment** tab and choose:

- **Download PDF**: a fixed report to file or share.
- **Download Word (.docx)**: the same report as an editable document, for teams that add their own cover, sign-off page or commentary.

Both files say the same thing. They lay out what Identify, Measure and the compliance view already show: the answers about the agent, which controls apply, the text and residual risk of each control, and the coverage of each active framework. Anyone who can read the assessment can download it.

## Send it to a GRC tool

When an organization admin has connected a GRC tool under **Org Settings → Integrations** (the **GRC Tools** group), the same menu has **Send to...**. Pick the tool, then the place in it that the report should go to:

| Tool | Where the report goes |
|------|-----------------------|
| **Vanta** | A document |
| **Drata** | A control |
| **Secureframe** | A test |
| **ServiceNow IRM** | A document |

GGX sends the PDF of the assessment. With Vanta and ServiceNow IRM you can add a description and mark the upload as done, since they keep an upload as a draft until it is submitted; with Drata you can add a description. Sending only needs read access to the assessment, because the tool was connected once by an admin. Nothing in GGX changes.

See [GRC tools](https://docs.genguardx.ai/integrations/grc-tools/) to connect one.

## Good practice

- Export after the agent version is approved, when the assessment is [read-only](https://docs.genguardx.ai/risk-assessment/#read-only-once-the-agent-is-decided), so the report matches what the approvers saw.
- Send the report to the GRC control or test that it evidences, so the audit trail starts from the requirement.
- A new agent version gets a new assessment and a new report; keep both.
