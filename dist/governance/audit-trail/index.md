# AI Audit Trail
Source: https://docs.genguardx.ai/governance/audit-trail/
Markdown: https://docs.genguardx.ai/governance/audit-trail/index.md
Description: The audit trail GGX keeps for AI agents: approval activity logs, version change history, risk assessment overrides and per-user activity with export.

An AI governance program is only as strong as its record. GGX keeps the record as part of the work itself: every approval decision, every change to a registered object, every risk control switched off by hand and every action a person takes. Nothing has to be logged separately, and nothing can be changed after an object is approved.

## What is recorded, and where

| Record | What it holds | Where to see it |
|--------|---------------|-----------------|
| **Approval activity log** | Each request, acceptance, rejection, request for changes and comment, with who, when and for which responsibility. | The object's **Approvals** tab. See [Reviewing approvals](https://docs.genguardx.ai/governance/reviewing-approvals/#the-approval-page). |
| **Version changes** | What changed between two versions of an object, component by component. | **Changes** on the Approvals tab. |
| **Change history** | A snapshot of an object at each save, with who saved it; any point can be restored. | The object's history. See [Version management](https://docs.genguardx.ai/register-and-refine/version-management/). |
| **Risk assessment** | Who wrote or last edited each control's text, and every control switched on or off by hand, with the required reason, the person and the date. | The agent's Risk Assessment tab. See [Identify](https://docs.genguardx.ai/risk-assessment/identify/#review-risk-controls) and [Measure](https://docs.genguardx.ai/risk-assessment/measure/). |
| **User activity** | What one person did: logins, runs, objects created and changed, approvals asked for and given, feedback, with export. | **Org Settings → Users →** a user **→ Activity**. |
| **Lineage** | Which objects use which, so the impact of a change can be traced. | [Lineage tracking](https://docs.genguardx.ai/register-and-refine/lineage-tracking/). |

## Locked once approved

When an object is approved it is frozen: its definition cannot change, and an agent's risk assessment becomes read-only with it. Any change starts a new version, which is reviewed again. This is what lets the record answer the auditor's question, *what exactly was approved, and by whom?*

## User activity

An organization admin can open **Activity** for any user, and every user can open their own. Choose **Last week**, **Last month**, **Last 3 months** or **All time** (days in UTC). The page shows:

- **Logins**: each successful login, days logged in and logins per month.
- **Runs**: simulations and optimization runs the person started, with their status and duration.
- **Building**: objects created and changed by type. A new version of an agent is not counted as a new agent.
- **Approvals**: approvals asked for, given and sent to the person.
- **Feedback**: messages sent in tests and feedback portals, thumbs and comments, annotation items reviewed and issue comments.
- A daily activity chart across the period.

**Export** downloads the activity as a zip of CSV files with a README, or as JSON, for an audit or an access review. An item from a project the viewer cannot open is still listed, so the record is complete, but shown with a lock and no link.

Activity is computed from the records the platform already keeps, so it covers the past as soon as you open it. See [Users and teams](https://docs.genguardx.ai/administration/users-and-teams/#user-activity).

## Evidence for auditors

- Export an agent's [risk assessment as a PDF or Word report](https://docs.genguardx.ai/risk-assessment/reports/), or send it to Vanta, Drata, Secureframe or ServiceNow IRM.
- Generate model documentation with [Document generation](https://docs.genguardx.ai/evaluate-and-approve/document-generation/).
- Use [Governance oversight](https://docs.genguardx.ai/deploy-and-monitor/oversight/) on Project Home for the evidence of a whole project at a glance.
