# NIST AI RMF Mapping for AI Agents
Source: https://docs.genguardx.ai/risk-assessment/frameworks/nist-ai-rmf/
Markdown: https://docs.genguardx.ai/risk-assessment/frameworks/nist-ai-rmf/index.md
Description: How GGX maps the NIST AI Risk Management Framework 1.0 (AI 100-1) to 71 risk controls: GOVERN, MAP, MEASURE and MANAGE subcategories, tracked in each agent's risk assessment.

The NIST AI RMF organizes AI risk management into four functions, GOVERN, MAP, MEASURE and MANAGE, and describes seven characteristics of trustworthy AI. It is voluntary and widely used as the backbone of an AI governance program.

In GGX, the NIST AI RMF is a framework laid over the [Risk Library](https://docs.genguardx.ai/risk-assessment/risk-library/): each requirement points at the risk controls that address it. When the framework is switched on, every agent's [risk assessment](https://docs.genguardx.ai/risk-assessment/) shows how many of its requirements are completed, still to do or not applicable to that agent. See [Compliance coverage](https://docs.genguardx.ai/risk-assessment/compliance-coverage/).

**Caution**

The mapping and the coverage are a guide to help a review. They are not legal advice, and GGX never states that an agent complies with a law or a standard.

## At a glance

| | |
|---|---|
| **Issuer** | National Institute of Standards and Technology |
| **Version** | 1.0 (NIST AI 100-1) |
| **Published** | January 2023 |
| **Status** | Final; a revision is under way |
| **Binding force** | Voluntary |
| **Jurisdiction** | United States |
| **Scope** | A framework to manage the risks of AI systems across their life cycle, for any organization. |
| **Official text** | [nvlpubs.nist.gov](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf) |

## How GGX maps it

GGX maps all 72 subcategories of the Core (GOVERN 1.1 to MANAGE 4.3) and the seven trustworthiness characteristics of Section 3. The Playbook's suggested actions elaborate the same subcategories and are not mapped separately. Most GOVERN and many MAP subcategories describe organization-level processes and are marked out of scope for one agent.

| | Requirements |
|---|---|
| Requirements in the mapping | 79 |
| Mapped to one or more controls | 67 |
| Out of scope (not a duty of one agent) | 11 |
| Not in the library yet | 1 |

The mapping uses **44 of the 71 controls**. Each link has a strength: **full**, **partial** or **evidence only** (see [Mapping strength](https://docs.genguardx.ai/risk-assessment/risk-library/#mapping-strength)). Requirements with no control are left out of the coverage percentage and shown as *no control mapped yet*.

Controls used, by category:

| Category | Controls used |
|----------|---------------|
| [Accuracy](https://docs.genguardx.ai/risk-assessment/risk-library/#accuracy-acc) | 5 |
| [Stability](https://docs.genguardx.ai/risk-assessment/risk-library/#stability-sta) | 4 |
| [Ethics](https://docs.genguardx.ai/risk-assessment/risk-library/#ethics-eth) | 5 |
| [Toxicity](https://docs.genguardx.ai/risk-assessment/risk-library/#toxicity-tox) | 1 |
| [Vulnerability](https://docs.genguardx.ai/risk-assessment/risk-library/#vulnerability-vul) | 6 |
| [Privacy](https://docs.genguardx.ai/risk-assessment/risk-library/#privacy-pri) | 4 |
| [Oversight](https://docs.genguardx.ai/risk-assessment/risk-library/#oversight-ovs) | 9 |
| [Operations](https://docs.genguardx.ai/risk-assessment/risk-library/#operations-ops) | 5 |
| [Governance](https://docs.genguardx.ai/risk-assessment/risk-library/#governance-gov) | 5 |

## Use it in GGX

1. An organization admin opens **Org Settings → AI Policy** and switches the framework on. It can also be made the **Default AI policy**.
2. Open the framework there to read its summary, documents and **Mapping** tab (by requirement or by control).
3. On an agent's risk assessment, answer [Identify](https://docs.genguardx.ai/risk-assessment/identify/) and document each control in [Measure](https://docs.genguardx.ai/risk-assessment/measure/).
4. In the assessment's **Summary**, the framework's row shows completed, to do and not applicable requirements. **Details** lists each requirement with its controls.

## Requirement mapping

Every requirement of the mapping with the GGX controls it points at. Links open the control in the Risk Library.

| Requirement | Title | GGX controls |
|-------------|-------|--------------|
| GOVERN 1.1 | Legal and regulatory requirements understood and documented | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial), [OVS-11](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-11) (partial), [OVS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-02) (partial) |
| GOVERN 1.2 | Trustworthiness characteristics built into policy | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| GOVERN 1.3 | Level of risk management set by risk tolerance | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| GOVERN 1.4 | Risk management process set in transparent policies | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| GOVERN 1.5 | Ongoing monitoring and periodic review of risk management | *Out of scope* |
| GOVERN 1.6 | Inventory of AI systems | [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (full) |
| GOVERN 1.7 | Safe decommissioning and phase-out | *Not in the library yet* |
| GOVERN 2.1 | Roles, responsibilities and communication lines documented | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial), [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (partial) |
| GOVERN 2.2 | Personnel and partners trained in AI risk management | [OVS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-05) (partial) |
| GOVERN 2.3 | Executive leadership owns AI risk decisions | *Out of scope* |
| GOVERN 3.1 | Risk decisions informed by a diverse team | *Out of scope* |
| GOVERN 3.2 | Roles for human-AI configurations and oversight defined | [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial), [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| GOVERN 4.1 | Safety-first and critical-thinking culture | *Out of scope* |
| GOVERN 4.2 | Risks and impacts documented and communicated | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| GOVERN 4.3 | Testing, incident identification and information sharing enabled | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial) |
| GOVERN 5.1 | External feedback on impacts collected and integrated | [OVS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-06) (partial) |
| GOVERN 5.2 | Adjudicated feedback incorporated into design | [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial), [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial) |
| GOVERN 6.1 | Third-party AI risk policies, incl. IP infringement | [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial), [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial) |
| GOVERN 6.2 | Contingency for third-party failures | [OPS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-02) (full), [OPS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-01) (partial) |
| MAP 1.1 | Purpose, context, users and impacts understood and documented | [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (partial), [OVS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-02) (partial), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MAP 1.2 | Interdisciplinary actors reflect diversity | *Out of scope* |
| MAP 1.3 | Mission and goals for AI understood | *Out of scope* |
| MAP 1.4 | Business value defined or re-evaluated | [OVS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-02) (partial) |
| MAP 1.5 | Organisational risk tolerances set | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| MAP 1.6 | System requirements elicited, socio-technical design | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MAP 2.1 | Tasks and methods of the AI system defined | [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (partial) |
| MAP 2.2 | Knowledge limits and human oversight documented | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial), [OVS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-05) (partial), [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial) |
| MAP 2.3 | Scientific integrity and TEVV considerations documented | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MAP 3.1 | Potential benefits examined | [OVS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-02) (partial) |
| MAP 3.2 | Costs of errors examined | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MAP 3.3 | Application scope specified | [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (partial), [ACC-04](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-04) (partial), [OVS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-02) (partial) |
| MAP 3.4 | Operator and practitioner proficiency | [OVS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-05) (full) |
| MAP 3.5 | Human oversight processes defined and assessed | [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (full), [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| MAP 4.1 | Third-party component and legal risks mapped | [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial), [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial) |
| MAP 4.2 | Internal risk controls for components identified | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial) |
| MAP 5.1 | Likelihood and magnitude of impacts documented | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MAP 5.2 | Engagement with AI actors and impact feedback | [OVS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-06) (partial), [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial) |
| MEASURE 1.1 | Metrics chosen for the most significant risks | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MEASURE 1.2 | Metrics and controls regularly reassessed | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial) |
| MEASURE 1.3 | Independent assessors and affected communities involved | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MEASURE 2.1 | Test sets, metrics and tools documented | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| MEASURE 2.2 | Human-subject evaluations meet requirements | *Out of scope* |
| MEASURE 2.3 | Performance measured under deployment-like conditions | [ACC-01](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-01) (full), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MEASURE 2.4 | Behaviour monitored in production | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (full), [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (partial) |
| MEASURE 2.5 | Valid and reliable, generalisation limits documented | [ACC-01](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-01) (partial), [STA-01](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-01) (partial), [STA-02](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-02) (partial), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| MEASURE 2.6 | Safe, fails safe beyond its knowledge limits | [STA-04](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-04) (partial), [ACC-03](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-03) (partial), [TOX-02](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-02) (partial), [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial) |
| MEASURE 2.7 | Security and resilience evaluated | [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (partial), [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (partial), [VUL-03](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-03) (partial), [VUL-04](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-04) (partial) |
| MEASURE 2.8 | Transparency and accountability risks examined | [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (partial), [OVS-10](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-10) (partial), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| MEASURE 2.9 | Model explained, validated, output interpreted | [OVS-08](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-08) (partial), [OVS-09](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-09) (partial), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| MEASURE 2.10 | Privacy risk examined | [PRI-01](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-01) (partial), [PRI-02](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-02) (partial), [PRI-05](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-05) (partial) |
| MEASURE 2.11 | Fairness and bias evaluated | [ETH-02](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-02) (full), [ETH-01](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-01) (partial), [ETH-04](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-04) (partial), [ETH-03](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-03) (partial) |
| MEASURE 2.12 | Environmental impact assessed | [ETH-07](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-07) (full) |
| MEASURE 2.13 | Effectiveness of TEVV metrics evaluated | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MEASURE 3.1 | Existing, unanticipated and emergent risks tracked | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial), [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (partial) |
| MEASURE 3.2 | Risk tracking where metrics are unavailable | *Out of scope* |
| MEASURE 3.3 | Users can report problems and appeal outcomes | [OVS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-06) (full), [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial) |
| MEASURE 4.1 | Measurement tied to deployment context with domain experts | *Out of scope* |
| MEASURE 4.2 | Results validated by domain experts and AI actors | *Out of scope* |
| MEASURE 4.3 | Performance improvements and declines identified | [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (partial), [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial) |
| MANAGE 1.1 | Decision whether the system meets its purpose and proceeds | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (full) |
| MANAGE 1.2 | Treatment prioritised by impact, likelihood, resources | *Out of scope* |
| MANAGE 1.3 | Responses to high-priority risks planned | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MANAGE 1.4 | Negative residual risks documented | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| MANAGE 2.1 | Resources and non-AI alternatives considered | [OVS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-02) (partial) |
| MANAGE 2.2 | Mechanisms to sustain the value of deployed systems | [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (partial), [ACC-05](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-05) (partial), [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial) |
| MANAGE 2.3 | Respond to and recover from newly found risks | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (full), [OPS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-02) (partial) |
| MANAGE 2.4 | Supersede, disengage or deactivate misbehaving systems | [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial), [OPS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-02) (partial), [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial) |
| MANAGE 3.1 | Third-party risks and benefits monitored | [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (full), [OPS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-01) (partial), [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial) |
| MANAGE 3.2 | Pre-trained models monitored | [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial), [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (partial), [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial) |
| MANAGE 4.1 | Post-deployment monitoring plans implemented | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial), [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial), [OVS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-06) (partial), [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial) |
| MANAGE 4.2 | Measurable continual improvement in updates | [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial), [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial) |
| MANAGE 4.3 | Incidents communicated and tracked | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (full) |
| Sec 3.1 | Valid and reliable | [ACC-01](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-01) (partial), [STA-01](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-01) (partial), [STA-02](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-02) (partial), [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (partial) |
| Sec 3.2 | Safe | [STA-04](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-04) (partial), [TOX-02](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-02) (partial), [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial), [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial) |
| Sec 3.3 | Secure and resilient | [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (partial), [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (partial), [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (partial), [STA-04](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-04) (partial) |
| Sec 3.4 | Accountable and transparent | [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (partial), [OVS-10](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-10) (partial), [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (partial), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| Sec 3.5 | Explainable and interpretable | [OVS-08](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-08) (partial), [OVS-09](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-09) (partial) |
| Sec 3.6 | Privacy-enhanced | [PRI-01](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-01) (partial), [PRI-02](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-02) (partial), [PRI-05](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-05) (partial), [PRI-04](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-04) (partial) |
| Sec 3.7 | Fair, with harmful bias managed | [ETH-01](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-01) (partial), [ETH-02](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-02) (partial), [ETH-03](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-03) (partial), [ETH-04](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-04) (partial) |

## Related

- [All AI frameworks in GGX](https://docs.genguardx.ai/risk-assessment/frameworks/)
- [Risk Library](https://docs.genguardx.ai/risk-assessment/risk-library/)
- [Your AI policy](https://docs.genguardx.ai/risk-assessment/ai-policy/)
