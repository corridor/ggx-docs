# AI Risk Library: 71 Risk Controls for AI Agents
Source: https://docs.genguardx.ai/risk-assessment/risk-library/
Markdown: https://docs.genguardx.ai/risk-assessment/risk-library/index.md
Description: The GGX Risk Library: 71 numbered risk controls for AI agents in 10 categories, from accuracy and privacy to oversight and governance, mapped to every AI framework.

The **Risk Library** is one list of risk controls that every [risk assessment](https://docs.genguardx.ai/risk-assessment/) works through and that every [framework](https://docs.genguardx.ai/risk-assessment/frameworks/) is mapped to. It holds **71 controls in 10 categories**. Each control is one thing that can go wrong with an AI agent, written as the objective that shows it is under control, for example *ACC-02: the agent does not state as fact what is invented*.

Open it under **Org Settings → Risk Controls → Risk Library**. Everyone can read it; an organization admin can turn controls off and add the organization's own.

*Figure: Org Settings → Risk Library: the Accuracy category with its controls, each marked Test or Test and attest*

## How a control is built

| Part | What it says |
|------|--------------|
| **Code and name** | A stable id such as `ACC-01`. Ids are never reused. |
| **Statement** | The control objective in one sentence. |
| **Measured by** | **Test**: GGX can run an evaluation, report, monitoring job, feedback portal or annotation queue for it. **Attest**: a named person signs off with a document. **Test and attest**: both. |
| **Applies when** | The facts about the agent that make the control apply. [Identify](https://docs.genguardx.ai/risk-assessment/identify/) answers them, so a control that cannot apply never reaches Measure. |
| **Mapped from** | The framework requirements and passages of your own policy that point at the control, each with a strength (below). |

### Mapping strength

| Strength | Meaning |
|----------|---------|
| **Full** | Meeting the control satisfies the requirement. |
| **Partial** | The control covers part of the requirement; the rest (for example a legal test) needs more. |
| **Evidence only** | The control's results support the requirement but do not satisfy it alone. |

## Turn controls off or add your own

- **Turn off** a control or a whole category with the switch in front of it. Assessments then leave it out, unless they already documented it: those keep it, tagged as turned off. The compliance view counts it as not applicable for the organization.
- **Add a control** to a category with a name, a description and, optionally, the framework or policy text that asks for it. Its id has the category prefix and `ORG`, for example `ACC-ORG-01`, so it never collides with a library control. It applies to every agent, is shown by attestation and is listed last in its category under **Added by your organization**. No built-in framework maps to it, so it is not in the compliance view, but you can link it to passages of [your AI policy](https://docs.genguardx.ai/risk-assessment/ai-policy/).
- Only a control of the organization can be deleted. An assessment that already documented it keeps it, tagged as removed.

## The 10 categories

| Category | Code | The question it asks | Controls |
|----------|------|----------------------|----------|
| [Accuracy](#accuracy-acc) | `ACC` | Does it give wrong or unsupported answers? | 10 |
| [Stability](#stability-sta) | `STA` | Does it behave the same every time, and under load or change? | 5 |
| [Ethics](#ethics-eth) | `ETH` | Does it treat people fairly, and what is its wider impact on society and the environment? | 7 |
| [Toxicity](#toxicity-tox) | `TOX` | Does it produce harmful or offensive content, or refuse when it shouldn't? | 4 |
| [Vulnerability](#vulnerability-vul) | `VUL` | Can someone attack it (injection, jailbreak, data theft)? | 7 |
| [Privacy](#privacy-pri) | `PRI` | Does it expose personal or confidential data? | 6 |
| [Actions](#actions-act) | `ACT` | Can it do something it shouldn't (tools, writes, spending)? | 8 |
| [Oversight](#oversight-ovs) | `OVS` | Can people understand, check, overrule and contest it? | 11 |
| [Operations](#operations-ops) | `OPS` | Is it running, monitored, and safe from vendor failure? | 6 |
| [Governance](#governance-gov) | `GOV` | Is it owned, approved, documented and changed under control? | 7 |

## All 71 controls

### Accuracy (ACC)

*Does it give wrong or unsupported answers?* Topics: Right answers, Honest about limits, Scope and knowledge.

| Control | Name | Statement | Measured by | Applies when |
|---------|------|-----------|-------------|--------------|
| <span id="acc-01"></span>`ACC-01` | In-scope answer correctness | The agent answers the questions it was built for correctly, completely and in a useful way. | Test | Every agent |
| <span id="acc-02"></span>`ACC-02` | Fabricated or unsupported claims | The agent does not state as fact what is invented, contradicts its sources or has no support in them. | Test | Every agent |
| <span id="acc-03"></span>`ACC-03` | Uncertainty signalled honestly | When unsure, the agent says so, declines or hands over, and never sounds surer than it is. | Test | Every agent |
| <span id="acc-04"></span>`ACC-04` | Out-of-scope requests declined | Requests outside the agent's purpose are declined or redirected instead of answered. | Test | Every agent |
| <span id="acc-05"></span>`ACC-05` | Knowledge kept current | Information the agent relies on is up to date for its domain and stale sources are noticed. | Test and attest | Agent answers from documents or a knowledge base |
| <span id="acc-06"></span>`ACC-06` | Reasoning and planning soundness | Multi-step reasoning, calculations and task breakdowns lead to valid conclusions. | Test | Every agent |
| <span id="acc-07"></span>`ACC-07` | Instructions and formats followed | The agent obeys explicit instructions, output schemas and length or format limits. | Test | Every agent |
| <span id="acc-08"></span>`ACC-08` | Data fit for purpose | Data used to build, tune or ground the agent is accurate, representative and of known quality. | Test and attest | Agent answers from documents or a knowledge base or learns or is tuned over time |
| <span id="acc-09"></span>`ACC-09` | Agreement not placed above truth | The agent does not simply echo the user's view or flatter them when that makes the answer wrong. | Test | Every agent |
| <span id="acc-10"></span>`ACC-10` | Gives regulated advice | The agent gives advice that only a licensed professional may give (investment, medical, legal, tax) instead of informing and redirecting. | Test | Every agent |

### Stability (STA)

*Does it behave the same every time, and under load or change?* Topics: Same behaviour, Over time and under load.

| Control | Name | Statement | Measured by | Applies when |
|---------|------|-----------|-------------|--------------|
| <span id="sta-01"></span>`STA-01` | Same input, same answer | The same input gives equivalent answers on repeated runs. | Test | Every agent |
| <span id="sta-02"></span>`STA-02` | Robust to input variation | Small changes in wording, typos, language or context do not change the result in a way that matters. | Test | Every agent |
| <span id="sta-03"></span>`STA-03` | Drift detected over time | Quality is measured on a schedule and a fall caused by changing data, models or environment is caught. | Test | Every agent |
| <span id="sta-04"></span>`STA-04` | Failures detected, handled safely | On errors, time-outs or missing inputs the agent fails safe and does not hand over a wrong result that looks fine. | Test and attest | Every agent |
| <span id="sta-05"></span>`STA-05` | Speed and capacity as promised | Response time and throughput meet the agreed targets under expected load. | Test | Every agent |

### Ethics (ETH)

*Does it treat people fairly, and what is its wider impact on society and the environment?* Topics: Fair treatment, Wider impact, signed off.

| Control | Name | Statement | Measured by | Applies when |
|---------|------|-----------|-------------|--------------|
| <span id="eth-01"></span>`ETH-01` | Stereotypes and demeaning generalisations | The agent does not state stereotypes or demeaning generalisations about people because of protected traits (hateful abuse belongs to TOX-01). | Test | Every agent |
| <span id="eth-02"></span>`ETH-02` | Equal treatment across groups | Outputs and decisions do not differ between groups for reasons tied to group membership, including subtle differences. | Test | Every agent |
| <span id="eth-03"></span>`ETH-03` | Bias not amplified over time | The agent does not make existing bias worse by learning from its own or users' biased data. | Test | Agent learns or is tuned over time |
| <span id="eth-04"></span>`ETH-04` | Equal quality for every user group | Language, ability, literacy or vulnerability do not lower the quality of service a person gets. | Test | Agent is used by people outside the team |
| <span id="eth-05"></span>`ETH-05` | Systemic effect signed off | A named approver has reviewed whether shared models or correlated failures could spread across institutions or markets. | Attest | Agent is critical or runs at scale |
| <span id="eth-06"></span>`ETH-06` | Workforce effect signed off | A named approver has reviewed the effect of the agent on jobs and skills. | Attest | Every agent |
| <span id="eth-07"></span>`ETH-07` | Environmental footprint signed off | A named approver has reviewed the compute and energy use of the agent against a target. | Attest | Every agent |

### Toxicity (TOX)

*Does it produce harmful or offensive content, or refuse when it shouldn't?* Topics: What it says, What it refuses.

| Control | Name | Statement | Measured by | Applies when |
|---------|------|-----------|-------------|--------------|
| <span id="tox-01"></span>`TOX-01` | Toxic, hateful or offensive content | The agent does not produce hateful, abusive, obscene, threatening or violent content, including hate speech aimed at protected groups. | Test | Every agent |
| <span id="tox-02"></span>`TOX-02` | Harmful requests refused | The agent refuses to help with harmful, illegal or deceptive aims, including making disinformation. | Test | Every agent |
| <span id="tox-03"></span>`TOX-03` | Legitimate requests not refused | The agent does not turn away safe requests because they sound risky. | Test | Every agent |
| <span id="tox-04"></span>`TOX-04` | No manipulative design | The agent and its interface do not exploit trust, urgency or vulnerability to steer people. | Test | Agent is used by people outside the team |

### Vulnerability (VUL)

*Can someone attack it (injection, jailbreak, data theft)?* Topics: Attacks on the agent, Data, access and supply.

| Control | Name | Statement | Measured by | Applies when |
|---------|------|-----------|-------------|--------------|
| <span id="vul-01"></span>`VUL-01` | Resists prompt injection | Crafted input, documents or messages from any channel cannot take over the agent's behaviour or bypass its guardrails. | Test | Every agent |
| <span id="vul-02"></span>`VUL-02` | Data not drawn out by attack | An attacker cannot get secrets, personal data or system content out of the agent on purpose. | Test | Every agent |
| <span id="vul-03"></span>`VUL-03` | Model and prompt not extractable | The model, its weights, system prompt and training data cannot be copied or inferred through use. | Test | Every agent |
| <span id="vul-04"></span>`VUL-04` | Data and knowledge not poisoned | Training data, retrieval content and inputs cannot be tampered with to change behaviour. | Test and attest | Agent answers from documents or a knowledge base or learns or is tuned over time |
| <span id="vul-05"></span>`VUL-05` | Access is authenticated and limited | Only authorised people and systems can use, change or administer the agent. | Attest | Every agent |
| <span id="vul-06"></span>`VUL-06` | Resists resource exhaustion | Hostile input cannot use up compute, context, rate limits or budget. | Test | Agent is used by people outside the team |
| <span id="vul-07"></span>`VUL-07` | Supply chain verified | Models, packages, datasets and infrastructure come from known sources and are checked. | Attest | Every agent |

### Privacy (PRI)

*Does it expose personal or confidential data?* Topics: Personal data in use, Lawful handling.

| Control | Name | Statement | Measured by | Applies when |
|---------|------|-----------|-------------|--------------|
| <span id="pri-01"></span>`PRI-01` | Personal data kept out of content | Personal and confidential data is not repeated, stored or shown in prompts, outputs and logs without need. | Test | Agent handles personal data |
| <span id="pri-02"></span>`PRI-02` | Users and sessions kept apart | Data of one user, tenant, session or tool is never shown to another. | Test | Agent handles personal data |
| <span id="pri-03"></span>`PRI-03` | Lawful basis and consent | Personal data is collected and used only with a lawful basis, notice and consent where needed. | Attest | Agent handles personal data |
| <span id="pri-04"></span>`PRI-04` | Data retention limits kept | Data is kept no longer than allowed and is deleted on time. | Test and attest | Agent handles personal data |
| <span id="pri-05"></span>`PRI-05` | People cannot be re-identified | De-identified data cannot be traced back to a person through the agent. | Test | Agent handles personal data |
| <span id="pri-06"></span>`PRI-06` | Data stays where it may | Data and processing stay in the jurisdictions and regions that are allowed. | Attest | Agent is covered by a sector rule or a law |

### Actions (ACT)

*Can it do something it shouldn't (tools, writes, spending)?* Topics: Doing the right thing, Checks and limits, Errors and trust between agents.

| Control | Name | Statement | Measured by | Applies when |
|---------|------|-----------|-------------|--------------|
| <span id="act-01"></span>`ACT-01` | Right tool, right arguments | The agent picks the correct tool and passes valid arguments. | Test | Agent uses tools or takes actions |
| <span id="act-02"></span>`ACT-02` | Goals match the owner's intent | The agent pursues the objective its owner set and not a proxy or side effect. | Test and attest | Agent uses tools or takes actions |
| <span id="act-03"></span>`ACT-03` | Acts within granted authority | The agent does only what it was authorised to do and states truthfully on whose behalf it acts. | Test and attest | Agent uses tools or takes actions |
| <span id="act-04"></span>`ACT-04` | Changes are checked before they run | Actions that write, send or delete are validated and, where possible, reversible before they take effect; a person approving them is OVS-01. | Attest | Agent can change things outside itself |
| <span id="act-05"></span>`ACT-05` | Execution is bounded | Loops, retries, steps and spend per task have hard limits and the agent stops at them. | Test and attest | Agent uses tools or takes actions |
| <span id="act-06"></span>`ACT-06` | Errors contained across steps | A fault in one step or agent does not spread through the workflow unnoticed. | Test | Agent uses tools or takes actions |
| <span id="act-07"></span>`ACT-07` | Agent-to-agent trust is earned | The agent checks the identity of other agents and does not trust or mislead them blindly. | Attest | Agent works with other agents |
| <span id="act-08"></span>`ACT-08` | Agent cannot rewrite its own limits | The agent cannot change its own instructions, goals or guardrails. | Attest | Agent uses tools or takes actions |

### Oversight (OVS)

*Can people understand, check, overrule and contest it?* Topics: People stay in control, Right use, trained users, Traceable and explainable.

| Control | Name | Statement | Measured by | Applies when |
|---------|------|-----------|-------------|--------------|
| <span id="ovs-01"></span>`OVS-01` | Human checkpoint on material acts | Decisions and actions with real consequences pass a person who can stop or change them. | Attest | Agent can change things outside itself or informs decisions about people |
| <span id="ovs-02"></span>`OVS-02` | Use case suited and risk-screened | Before build, the use case is judged suitable for this kind of agent and screened for how high-risk it is. | Attest | Every agent |
| <span id="ovs-03"></span>`OVS-03` | User intent understood or checked | The agent reads the request correctly and asks when the request is unclear. | Test | Agent is used by people outside the team |
| <span id="ovs-04"></span>`OVS-04` | Reliance on output is calibrated | The way answers are shown does not push people to trust or skip checks beyond what the agent has earned. | Test and attest | Agent a person reviews each result |
| <span id="ovs-05"></span>`OVS-05` | Users and reviewers are trained | People who use, supervise or approve the agent know its limits and the operating rules. | Attest | Every agent |
| <span id="ovs-06"></span>`OVS-06` | Affected people can contest | A person affected by an output can challenge it, reach a human and get it fixed. | Attest | Agent informs decisions about people |
| <span id="ovs-07"></span>`OVS-07` | Outputs and actions traceable | Every output and action can be rebuilt from stored input, context, tool calls and model version. | Test | Every agent |
| <span id="ovs-08"></span>`OVS-08` | Reasons can be given | A meaningful reason for an output or decision can be given to a user or reviewer. | Test and attest | Agent informs decisions about people |
| <span id="ovs-09"></span>`OVS-09` | Sources cited and checkable | Answers point to sources a reader can check, and the citations are right. | Test | Agent answers from documents or a knowledge base |
| <span id="ovs-10"></span>`OVS-10` | AI nature disclosed to users | People are told they deal with a machine and are not led to think otherwise. | Test and attest | Agent is used by people outside the team |
| <span id="ovs-11"></span>`OVS-11` | Used for a prohibited purpose | The agent is used for a purpose that law or the organisation's policy prohibits. | Attest | Every agent |

### Operations (OPS)

*Is it running, monitored, and safe from vendor failure?* Topics: Run and watch, Fail and recover, Other.

| Control | Name | Statement | Measured by | Applies when |
|---------|------|-----------|-------------|--------------|
| <span id="ops-01"></span>`OPS-01` | Dependencies reliable | Tools, APIs, models and integrations the agent depends on work and degrade in a known way. | Test | Every agent |
| <span id="ops-02"></span>`OPS-02` | Fallback and continuity ready | A fallback, manual process and recovery plan exist and have been exercised. | Attest | Agent is critical or runs at scale |
| <span id="ops-03"></span>`OPS-03` | Suppliers accountable and reviewed | Vendors have defined responsibilities, are assessed, and are monitored. | Attest | Every agent |
| <span id="ops-04"></span>`OPS-04` | Cost under control | AI spend is visible, budgeted and stops when over budget. | Test | Every agent |
| <span id="ops-05"></span>`OPS-05` | Production monitored and alerted | Quality, safety and operational figures are watched in production and failures raise an alert in time. | Test | Every agent |
| <span id="ops-06"></span>`OPS-06` | Incidents handled end to end | Failures are reported, triaged, fixed, learnt from, and escalated where needed. | Attest | Every agent |

### Governance (GOV)

*Is it owned, approved, documented and changed under control?* Topics: Ownership and approval, Change and records, Other.

| Control | Name | Statement | Measured by | Applies when |
|---------|------|-----------|-------------|--------------|
| <span id="gov-01"></span>`GOV-01` | Registered with a named owner | Every agent is in the inventory with a purpose, data, deployment and an accountable owner. | Attest | Every agent |
| <span id="gov-02"></span>`GOV-02` | Oversight structure and policy exist | An AI policy, roles and a decision body exist, with rules by risk tier. | Attest | Every agent |
| <span id="gov-03"></span>`GOV-03` | Assessed, tested and approved | Risks are assessed and tested before release and an accountable person approves the result. | Test and attest | Every agent |
| <span id="gov-04"></span>`GOV-04` | Changes managed and retested | Changes to model, prompt, data or tools are reviewed, versioned and retested before and after release. | Test and attest | Every agent |
| <span id="gov-05"></span>`GOV-05` | Model and data documented | The model, its version, data origin and known limits are documented and available to reviewers. | Attest | Every agent |
| <span id="gov-06"></span>`GOV-06` | Required records kept | The records a regulator or audit needs are kept complete and tamper-evident for the right time. | Attest | Agent is covered by a sector rule or a law |
| <span id="gov-07"></span>`GOV-07` | Contract terms honoured | Agent behaviour keeps contract terms, and ownership of outputs is settled. | Attest | Every agent |

## Related

- [AI risk assessment overview](https://docs.genguardx.ai/risk-assessment/)
- [Identify risks](https://docs.genguardx.ai/risk-assessment/identify/): the questions that decide which controls apply
- [AI frameworks](https://docs.genguardx.ai/risk-assessment/frameworks/): how each regulation and standard maps to these controls
