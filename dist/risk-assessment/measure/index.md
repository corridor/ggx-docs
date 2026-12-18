# Measure and Document AI Risk Controls
Source: https://docs.genguardx.ai/risk-assessment/measure/
Markdown: https://docs.genguardx.ai/risk-assessment/measure/index.md
Description: Document how each applicable risk control is met for an AI agent in GGX: tests, reports, mitigations and evidence, with a residual risk rating per control.

**Measure** is where a [risk assessment](https://docs.genguardx.ai/risk-assessment/) records how each risk is handled. For every control that [Identify](https://docs.genguardx.ai/risk-assessment/identify/) left in, write how it is met: what you did, the tests you ran, the reports that show it, and what is still to do. Then rate the risk that is left.

## The Measure tab

The tab is split in two:

- **The navigator** on the left lists the **Overview** and, by category, only the controls that apply. Each category shows how many of its controls are documented, for example **3/3**. Search finds a control by code or name, and **Collapse all** / **Expand all** fold the categories.
- **The text** of the selected control on the right: its code, name and statement, an editor, and a **Residual risk** rating.

A control is **documented** once its text is not blank. The same rule counts on the Summary and in the [compliance coverage](https://docs.genguardx.ai/risk-assessment/compliance-coverage/). The overview is optional notes about the whole assessment and is not counted.

## Write a control

The editor supports headings, lists, tables, links and code, and you can paste or attach images and files, such as a chart of accuracy across releases. A good text answers:

- **The risk** for this agent, in its own words.
- **The mitigation**: prompt instructions, guardrails, validation, a person in the loop, a process.
- **The evidence**: the evaluations, reports, feedback portals or annotation queues that show the control holds, with their results.
- **Still to do**: what is open.

For example, an appeal-drafting agent's *ACC-01 In-scope answer correctness* might say that every letter is reviewed by an appeals specialist, that 78% of letters cite the payer's policy correctly in the evaluation of this version, and that one payer's new rule still has to be added.

Saving is automatic: a pause in typing saves the text, and each control shows **Unsaved changes**, **Saving…**, **Saved just now** or **Not saved** with **Try again**. **Ctrl/Cmd+S** saves the control you are in, and the page warns you before you leave with unsaved text.

## Rate the residual risk

Under each text, **Residual risk** rates what is left after the mitigations: **None**, **Low**, **Medium**, **High** or **Critical**. It starts as not rated and saves as soon as you pick.

The Summary shows the highest rating in each category, with how many of its controls are rated. The rating is shown, never counted: the status and the compliance numbers depend on the texts alone. Rate each control once its text is written so reviewers see the whole picture.

## Who can edit

Anyone with write access to the assessment can edit any control. There is no lock: the last save wins. People without write access see the texts read-only. When the agent version is approved, rejected or active, Measure is read-only for everyone; see [Read-only once the agent is decided](https://docs.genguardx.ai/risk-assessment/#read-only-once-the-agent-is-decided).

## Previous format

Assessments made before the Risk Library keep their earlier findings. Measure takes them over as the texts of the matching controls, marked *Carried over from the earlier risk assessment*. **Previous format** on the Measure tab opens the earlier screen, where each risk has:

- an **inherent** rating (before mitigation) and a **residual** rating (after), on the scale none, low, medium, high, critical, where the residual rating cannot be higher than the inherent one;
- its mitigation methods, a comment and an open action;
- its evidence: jobs, annotation queues, approvals, links and notes.

*Figure: The previous format of an assessment: the In progress banner, the Accuracy risks, and a risk with its mitigation methods, a comment with a chart of accuracy across releases and its evidence links*

That screen opens with a verdict: **No risks to assess**, **In progress**, **Needs attention** (a risk rated medium or above, or an open action) or **Ready**. If the earlier findings were edited after the carry-over, Measure warns that its text may not match. [Fill with Corra](https://docs.genguardx.ai/corra/fill-risk-assessments/) works on these findings.

## Next

- [Compliance coverage](https://docs.genguardx.ai/risk-assessment/compliance-coverage/): see what the texts cover in each framework.
- [Reports and GRC evidence](https://docs.genguardx.ai/risk-assessment/reports/): export the assessment.
