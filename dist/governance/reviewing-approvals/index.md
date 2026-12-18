# Reviewing and Approving AI Agents
Source: https://docs.genguardx.ai/governance/reviewing-approvals/
Markdown: https://docs.genguardx.ai/governance/reviewing-approvals/index.md
Description: Request, review and decide approvals for AI agents, prompts, RAGs and reports in GGX: per-responsibility sign-off, version diffs, comments and a full activity log.

An [approval workflow](https://docs.genguardx.ai/evaluate-and-approve/approval-workflows/) names the responsibilities that must sign off before an object is used, for example *Privacy and compliance*, *Clinical documentation* and *Revenue cycle owner*. This page covers what happens next: requesting approval, reviewing, deciding and following the record.

Approvals cover every object that a workflow is set up for, not only agents: prompts, RAGs, models, reports and global functions too.

## Find what is waiting

**Risk & Compliance → Approvals** lists every object that has gone through a workflow, with its name, version, object type, creator and status: **Draft**, **Pending Approval**, **Approved** or **Rejected**. Search by name or description to find one.

*Figure: Risk & Compliance → Approvals: reports, agents, prompts and RAGs with their version and approval status*

Open a row, or the object's **Approvals** tab, to see its approval page.

## Request approval

1. On the object's **Approvals** tab, choose the workflow at the top.
2. Click **Request Approval**.
3. Pick the **Approval Responsibility** to ask, or all of them, and add a **Comment** for the reviewers, for example where the evaluation results are.
4. Click **Save**.

Each responsibility's row changes to **Pending Acceptance**, and the request appears in the activity log, addressed to the reviewers of that responsibility.

## The approval page

| Section | What it shows |
|---------|---------------|
| **Approval Status** | One row per responsibility: its type, name, **Active Reviewers**, status and the date of the last change, with a **⋮** menu of the actions you may take. |
| **Changes** | What changed from the previous version to this one, component by component, with the lines added and removed. Pick another version to compare with. Reviewers approve the difference instead of re-reading everything. |
| **Activity Log** | Every request, decision and comment, with who, when and on behalf of which responsibility. Filter to **All Users** or **Current User**. |

*Figure: An agent's Approvals tab: three responsibilities accepted, and the changes from version 4 to version 5*

### Individual and grouped approvals

A row's type is **Individual** when the object is approved on its own, and **Grouped** when the object uses other objects as inputs, for example an agent built on prompts and a RAG. Accepting or rejecting a grouped approval also accepts or rejects all the lineage objects used as its inputs, and GGX asks you to confirm that before it saves.

## Decide

A reviewer opens the **⋮** menu of a responsibility and chooses an action. Each one asks for a comment that goes into the activity log.

| Action | Effect |
|--------|--------|
| **Accept** | The responsibility signs off. When every responsibility has accepted, the object is approved and locked. |
| **Need Info** | Ask the requester for more information before deciding. |
| **Need Change** | Ask for changes to the object. |
| **Reject** | Refuse the version. |
| **Add Comment** | Comment without deciding. |

The requester can **Resubmit** after answering, **Cancel** a request, or send a **Send Email Reminder** to chosen reviewers with a subject and body. **Revert to Draft** cancels every active review and returns the object to Draft, so it can be changed and requested again.

## After approval

- An approved object is **locked**: it cannot be changed. A change means a new version, which goes through the workflow again, and its **Changes** section shows exactly what is different.
- An agent's [risk assessment](https://docs.genguardx.ai/risk-assessment/) becomes read-only with it, so the assessment on record is the one the approvers saw.
- Objects can be **flagged** after approval when the review leaves follow-ups, such as a re-check in six months. See [Keeping track of findings and limitations](https://docs.genguardx.ai/evaluate-and-approve/approval-workflows/#keeping-track-of-findings-and-limitations).
- Archived objects cannot be approved until they are set back to Draft.

## Related

- [Approval workflows](https://docs.genguardx.ai/evaluate-and-approve/approval-workflows/): set up responsibilities and reviewers
- [Audit trail](https://docs.genguardx.ai/governance/audit-trail/): every decision on record
- [AI governance in GGX](https://docs.genguardx.ai/governance/)
