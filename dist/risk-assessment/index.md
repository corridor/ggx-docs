# AI Risk Assessment for AI Agents
Source: https://docs.genguardx.ai/risk-assessment/
Markdown: https://docs.genguardx.ai/risk-assessment/index.md
Description: Run an AI risk assessment for every agent version in GGX: identify which of 71 risk controls apply, document each one, and track coverage of the EU AI Act, NIST and more.

Every agent version in GGX has a **risk assessment**. It answers three questions a reviewer, an auditor or a regulator will ask about an AI agent: which risks apply to it, how each one is controlled, and how much of each framework your organization follows is covered. One assessment serves every framework at once, so the work is done once and read many ways.

**Caution**

The coverage and the framework summaries are a guide to help a review. They are not legal advice, and GGX never states that an agent complies with a law or a standard.

## The risk assessment journey

| Step | Where | What happens |
|------|-------|--------------|
| 1. **Set the policy** | Org Settings → AI Policy | An organization admin switches on the [frameworks](https://docs.genguardx.ai/risk-assessment/frameworks/) agents are assessed against, such as the EU AI Act or the NIST AI RMF, and adds the [organization's own AI policy](https://docs.genguardx.ai/risk-assessment/ai-policy/). |
| 2. **One library of controls** | Org Settings → Risk Library | Every requirement of every framework is mapped to the [Risk Library](https://docs.genguardx.ai/risk-assessment/risk-library/): 71 risk controls in 10 categories. |
| 3. **Identify** | The agent's Risk Assessment tab | Answer 11 plain-language questions about the agent. The answers decide which controls apply. See [Identify risks](https://docs.genguardx.ai/risk-assessment/identify/). |
| 4. **Measure** | The agent's Risk Assessment tab | For each control that applies, write how it is met (tests, reports, mitigations, evidence) and rate the residual risk. See [Measure and document](https://docs.genguardx.ai/risk-assessment/measure/). |
| 5. **Read the coverage** | The assessment's Summary | Each active framework shows its requirements as completed, to do or not applicable. See [Compliance coverage](https://docs.genguardx.ai/risk-assessment/compliance-coverage/). |
| 6. **Approve and share** | Approvals, reports | The agent version goes through its [approval workflow](https://docs.genguardx.ai/governance/reviewing-approvals/), and the assessment is exported as a PDF or Word report or sent to a GRC tool. See [Reports and GRC evidence](https://docs.genguardx.ai/risk-assessment/reports/). |

## Where to find risk assessments

Every risk assessment in a project is listed under **Risk & Compliance → Risk Assessments**, with the agent and version it covers, its progress (how many of its controls are documented) and its status: **Draft**, **Pending Approval**, **Approved**, **Rejected** or **Archived**. Use the filters on the left, **Hide empty findings** and **Created by me** to narrow the list, and **Create** to start a new assessment.

*Figure: Risk & Compliance → Risk Assessments: the status filters, the Hide empty findings and Created by me chips, and assessments for each agent version with their progress and approval status*

The assessment of a specific agent version is also on the agent's **Risk Assessment** tab. A new assessment starts blank or as a copy of the previous version's, which carries over its answers, notes and texts.

## The three tabs

*Figure: An agent's Risk Assessment tab: the read-only banner of an approved agent, the Summary, Identify and Measure steps, the controls documented by category and the Compliance section*

| Tab | What it shows |
|-----|---------------|
| **Summary** | The status (**Not started**, **In progress**, **Documented** or **Nothing to document**), for example "8 of 71 risk controls apply, 63 left out by Identify", with who updated it last. A table gives one row per Risk Library category with **Applies**, **Documented** and the highest **Residual risk**. Below it, **Compliance** shows each active framework. A row opens Measure at that category. |
| **Identify** | The questions about the agent, and **Review risk controls** to switch a control on or off by hand. See [Identify risks](https://docs.genguardx.ai/risk-assessment/identify/). |
| **Measure** | One text and one residual-risk rating per control that applies, plus an overview. See [Measure and document](https://docs.genguardx.ai/risk-assessment/measure/). |

The **⋮** menu holds **Download PDF**, **Download Word (.docx)** and **Send to...** a GRC tool. **Fill with Corra** proposes answers from the evidence the project holds; see [Fill a risk assessment with Corra](https://docs.genguardx.ai/corra/fill-risk-assessments/).

## Read-only once the agent is decided

A risk assessment is reviewed with its agent version. When the version is **Approved**, **Rejected** or **Active**, nothing in the assessment can change: Identify, Measure, Fill with Corra and the previous format all become read-only, and a banner says why. To continue, create a new version of the agent and copy the assessment into it. Versions in **Draft**, **Pending Approval** or **Archived** stay editable. If the version is approved while you have the page open, the page reloads as read-only.

This is what makes an approved assessment trustworthy evidence: what the approvers saw is what stays on record.

## Who can do what

- Anyone who can read the project can read its assessments and download their reports.
- People with write access to an assessment answer Identify, write in Measure and run Fill with Corra. Anyone who may write may edit any control; the last save wins.
- Organization admins manage the frameworks, the organization's policy and the Risk Library's switches and own controls.

## Related

- [Risk Library](https://docs.genguardx.ai/risk-assessment/risk-library/): all 71 controls
- [AI frameworks](https://docs.genguardx.ai/risk-assessment/frameworks/): EU AI Act, NIST AI RMF, NIST AI 600-1, OWASP LLM Top 10 and more
- [AI governance in GGX](https://docs.genguardx.ai/governance/)
- [Agents: risk assessment tab](https://docs.genguardx.ai/register-and-refine/inventory-management/pipelines/#agent-risk-assessment)
