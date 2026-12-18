# AI Governance for AI Agents
Source: https://docs.genguardx.ai/governance/
Markdown: https://docs.genguardx.ai/governance/index.md
Description: How GGX governs AI agents end to end: an AI inventory, risk assessments mapped to the EU AI Act and NIST, multi-party approvals, locked versions and a full audit trail.

AI governance is how an organization decides which AI agents may run, under which controls, and proves it later. GGX builds governance into the life of every agent instead of keeping it in a separate spreadsheet: the evidence comes from the evaluations people already run, the decisions are taken where the agent lives, and the record keeps itself.

## Governance across the agent life cycle

Every project's **Project Home** follows six stages, each with its own evidence:

| Stage | What governance asks | Where in GGX |
|-------|----------------------|--------------|
| **Design & Develop** | What AI do we have, who owns it, what is it built from? | [AI inventory](https://docs.genguardx.ai/register-and-refine/inventory-management/), [Shadow AI discovery](https://docs.genguardx.ai/integrations/shadow-ai-discovery/), [lineage](https://docs.genguardx.ai/register-and-refine/lineage-tracking/) |
| **Validate** | Does it work, and on what data? | [Simulations](https://docs.genguardx.ai/evaluate-and-approve/simulation/), [LLM judges](https://docs.genguardx.ai/llm-judges/), [human testing](https://docs.genguardx.ai/evaluate-and-approve/human-testing/) |
| **Assess Risk** | Which risks apply, and how is each one controlled? | [Risk assessment](https://docs.genguardx.ai/risk-assessment/) against the [Risk Library](https://docs.genguardx.ai/risk-assessment/risk-library/) and [frameworks](https://docs.genguardx.ai/risk-assessment/frameworks/) |
| **Approve & Deploy** | Who signed off, and on exactly what? | [Approval workflows](https://docs.genguardx.ai/evaluate-and-approve/approval-workflows/), [reviewing approvals](https://docs.genguardx.ai/governance/reviewing-approvals/), [deployments](https://docs.genguardx.ai/deploy-and-monitor/direct-to-production/) |
| **Monitor** | Is it still behaving in production? | [Performance monitoring](https://docs.genguardx.ai/deploy-and-monitor/performance/) |
| **Improve** | What did people find, and what changed? | [Annotation queues](https://docs.genguardx.ai/deploy-and-monitor/annotation-queues/), new versions |

[Governance oversight](https://docs.genguardx.ai/deploy-and-monitor/oversight/) shows the stages and an evidence snapshot for the whole project: open risks, risk findings mitigated, approvals pending, approved assets and production readiness.

## The controls that make it work

### Policy, once, for the whole organization

An organization admin chooses the frameworks agents are assessed against, such as the [EU AI Act](https://docs.genguardx.ai/risk-assessment/frameworks/eu-ai-act/), [NIST AI RMF](https://docs.genguardx.ai/risk-assessment/frameworks/nist-ai-rmf/) or [OWASP LLM Top 10](https://docs.genguardx.ai/risk-assessment/frameworks/owasp-llm-top-10/), and adds the organization's own AI policy. Every framework is mapped to one library of 71 risk controls. See [AI Policy](https://docs.genguardx.ai/risk-assessment/ai-policy/).

### A risk assessment for every agent version

Each agent version is assessed: [Identify](https://docs.genguardx.ai/risk-assessment/identify/) decides which controls apply from plain questions about the agent, and [Measure](https://docs.genguardx.ai/risk-assessment/measure/) documents each one with its evidence and residual risk. [Compliance coverage](https://docs.genguardx.ai/risk-assessment/compliance-coverage/) shows the progress against every framework at once.

### Separation of duties in approvals

An [approval workflow](https://docs.genguardx.ai/evaluate-and-approve/approval-workflows/) names the responsibilities that must sign off, such as compliance, privacy and the business owner, each with its own reviewers. An object is approved only when every responsibility accepts. Reviewers see what changed since the last version, and every decision and comment is logged. See [Reviewing approvals](https://docs.genguardx.ai/governance/reviewing-approvals/).

### Locked versions

An approved object cannot be changed, and an agent's risk assessment is frozen with it. Any change is a new version that is reviewed again. [Version management](https://docs.genguardx.ai/register-and-refine/version-management/) keeps the history; [lineage](https://docs.genguardx.ai/register-and-refine/lineage-tracking/) shows what a change affects downstream.

### A record that keeps itself

Approvals, changes, risk decisions and user activity are recorded as the work happens, and can be exported. See [Audit trail](https://docs.genguardx.ai/governance/audit-trail/).

### Evidence that leaves GGX

Export a risk assessment as a [PDF or Word report](https://docs.genguardx.ai/risk-assessment/reports/), send it to a GRC tool such as Vanta or Drata, or generate model documentation with [Document generation](https://docs.genguardx.ai/evaluate-and-approve/document-generation/).

## Who does what

| Role | Typical work in GGX |
|------|--------------------|
| **Organization admin** | Sets the AI policy and frameworks, the Risk Library switches, approval workflows, users and roles. |
| **Agent owner or developer** | Registers the agent, runs evaluations, fills the risk assessment, requests approval. |
| **Risk and compliance reviewer** | Reviews the assessment and its evidence, accepts or rejects for their responsibility. |
| **Auditor** | Reads approvals, the audit trail and exported reports. |

Permissions are set per organization and per project. See [Organization permissions](https://docs.genguardx.ai/administration/permissions/) and [Project settings](https://docs.genguardx.ai/administration/project-settings/).

## Start here

1. [Set your AI policy](https://docs.genguardx.ai/risk-assessment/ai-policy/) and switch on the frameworks that apply to you.
2. [Create an approval workflow](https://docs.genguardx.ai/evaluate-and-approve/approval-workflows/#registering-approval-workflows) with your responsibilities.
3. Open an agent and [start its risk assessment](https://docs.genguardx.ai/risk-assessment/).
