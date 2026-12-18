# OCC Bulletin 2026-54 (SI Framework) Mapping
Source: https://docs.genguardx.ai/risk-assessment/frameworks/occ-si-framework/
Markdown: https://docs.genguardx.ai/risk-assessment/frameworks/occ-si-framework/index.md
Description: How GGX maps OCC Bulletin 2026-54, the supervisory framework for banks' use of advanced and agentic AI, to its risk controls, so each agent's assessment shows coverage.

OCC Bulletin 2026-54 (Super Intelligence: Supervisory Framework) is the resource OCC examiners use to assess a bank's use of advanced and agentic AI. It sets no requirements for banks, but it tells a bank what examiners will look for, which makes it a practical checklist for US banks deploying AI agents.

In GGX, the OCC SI Framework is a framework laid over the [Risk Library](https://docs.genguardx.ai/risk-assessment/risk-library/): each requirement points at the risk controls that address it. When the framework is switched on, every agent's [risk assessment](https://docs.genguardx.ai/risk-assessment/) shows how many of its requirements are completed, still to do or not applicable to that agent. See [Compliance coverage](https://docs.genguardx.ai/risk-assessment/compliance-coverage/).

**Caution**

The mapping and the coverage are a guide to help a review. They are not legal advice, and GGX never states that an agent complies with a law or a standard.

## At a glance

| | |
|---|---|
| **Issuer** | Office of the Comptroller of the Currency |
| **Version** | Bulletin 2026-54 |
| **Published** | November 2026 |
| **Status** | Final |
| **Binding force** | Supervisory guidance for examiners; not a bank requirement |
| **Jurisdiction** | United States |
| **Scope** | How OCC examiners assess a bank's use of advanced and agentic AI, scaled to the significance of each use. |
| **Official text** | [www.occ.gov](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-54.html) |

## How GGX maps it

GGX maps the framework's 16 components (2.1 to 2.16) with their named considerations, and sections 1.1, 3.1 and 3.2. A requirement id such as `2.11/prompt-injection` is the component followed by its consideration.

| | Requirements |
|---|---|
| Requirements in the mapping | 96 |
| Mapped to one or more controls | 87 |
| Out of scope (not a duty of one agent) | 8 |
| Not in the library yet | 1 |

The mapping uses **50 of the 71 controls**. Each link has a strength: **full**, **partial** or **evidence only** (see [Mapping strength](https://docs.genguardx.ai/risk-assessment/risk-library/#mapping-strength)). Requirements with no control are left out of the coverage percentage and shown as *no control mapped yet*.

Controls used, by category:

| Category | Controls used |
|----------|---------------|
| [Accuracy](https://docs.genguardx.ai/risk-assessment/risk-library/#accuracy-acc) | 5 |
| [Stability](https://docs.genguardx.ai/risk-assessment/risk-library/#stability-sta) | 5 |
| [Ethics](https://docs.genguardx.ai/risk-assessment/risk-library/#ethics-eth) | 2 |
| [Toxicity](https://docs.genguardx.ai/risk-assessment/risk-library/#toxicity-tox) | 1 |
| [Vulnerability](https://docs.genguardx.ai/risk-assessment/risk-library/#vulnerability-vul) | 6 |
| [Privacy](https://docs.genguardx.ai/risk-assessment/risk-library/#privacy-pri) | 6 |
| [Actions](https://docs.genguardx.ai/risk-assessment/risk-library/#actions-act) | 5 |
| [Oversight](https://docs.genguardx.ai/risk-assessment/risk-library/#oversight-ovs) | 9 |
| [Operations](https://docs.genguardx.ai/risk-assessment/risk-library/#operations-ops) | 4 |
| [Governance](https://docs.genguardx.ai/risk-assessment/risk-library/#governance-gov) | 7 |

## Use it in GGX

1. An organization admin opens **Org Settings → AI Policy** and switches the framework on. It can also be made the **Default AI policy**.
2. Open the framework there to read its summary, documents and **Mapping** tab (by requirement or by control).
3. On an agent's risk assessment, answer [Identify](https://docs.genguardx.ai/risk-assessment/identify/) and document each control in [Measure](https://docs.genguardx.ai/risk-assessment/measure/).
4. In the assessment's **Summary**, the framework's row shows completed, to do and not applicable requirements. **Details** lists each requirement with its controls.

## Requirement mapping

Every requirement of the mapping with the GGX controls it points at. Links open the control in the Risk Library.

| Requirement | Title | GGX controls |
|-------------|-------|--------------|
| 1.1 | Overarching principle | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| 2.1 | Defined purpose and permitted use | [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (full), [OVS-11](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-11) (partial), [ACC-04](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-04) (partial) |
| 2.1/authorized-users | Authorized users and use cases | [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (partial), [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (partial) |
| 2.1/data-systems-actions | Data, systems and actions stated as testable | [ACT-03](https://docs.genguardx.ai/risk-assessment/risk-library/#act-03) (full), [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (partial) |
| 2.1/decision-boundaries | Decision boundaries and escalation | [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (full), [ACT-04](https://docs.genguardx.ai/risk-assessment/risk-library/#act-04) (partial) |
| 2.1/inventory | Inventory and change management | [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (full), [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial) |
| 2.1/scope-drift | Scope drift | [ACT-03](https://docs.genguardx.ai/risk-assessment/risk-library/#act-03) (full), [ACC-04](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-04) (partial), [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (evidence only) |
| 2.2 | Risk classification and criticality assessment | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [OVS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-02) (partial), [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| 2.2/consequence-reversibility | Decision consequence and reversibility | [ACT-04](https://docs.genguardx.ai/risk-assessment/risk-library/#act-04) (partial), [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| 2.2/autonomy-permissions | Autonomy and permissions | [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial), [ACT-03](https://docs.genguardx.ai/risk-assessment/risk-library/#act-03) (partial) |
| 2.2/impact | Customer, financial, compliance and operational impact | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [ETH-05](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-05) (partial) |
| 2.2/data-explainability-provenance | Data, explainability and provenance | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| 2.2/aggregate-exposure | Aggregate exposure | [ETH-05](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-05) (partial), [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial) |
| 2.3 | Human-in-the-loop and human-on-the-loop controls | [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (full) |
| 2.3/competency-authority | Competency and authority of the reviewer | [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial), [OVS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-05) (partial) |
| 2.3/meaningful-review | Meaningful review | [OVS-04](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-04) (full), [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial) |
| 2.3/span-of-control | Span of control and monitoring | [OVS-04](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-04) (partial), [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial) |
| 2.3/override-logging | Override, logging and escalation | [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (partial), [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial) |
| 2.3/independence | Independence of the reviewer | [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial) |
| 2.4 | Governance and accountability | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (full), [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (partial) |
| 2.4/risk-appetite | Risk appetite and autonomy exposure | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| 2.4/approval-authority | Approval authority | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial) |
| 2.4/reviewer-fluency | Reviewer fluency and information access | [OVS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-05) (partial) |
| 2.4/third-party-ownership | Third-party ownership | [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (partial), [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial) |
| 2.4/reporting-challenge | Reporting and challenge | *Out of scope* |
| 2.5 | Model risk management extensions | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial), [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial) |
| 2.5/continuous-change-drift | Continuous change and drift | [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (full), [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial) |
| 2.5/explainability-limits | Explainability limits | [OVS-08](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-08) (partial) |
| 2.5/non-determinism | Non-determinism and reproducibility | [STA-01](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-01) (full) |
| 2.5/comparative-testing | Comparative testing | [ACC-01](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-01) (evidence only), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (evidence only) |
| 2.6 | Data governance | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (full), [PRI-04](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-04) (partial) |
| 2.6/data-lineage | Data lineage | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (full), [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial), [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial) |
| 2.6/drift-representativeness | Drift and representativeness | [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (full), [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial) |
| 2.6/synthetic-data | Synthetic data | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (full), [ETH-03](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-03) (partial) |
| 2.6/permitted-sources | Permitted sources and access | [ACT-03](https://docs.genguardx.ai/risk-assessment/risk-library/#act-03) (partial), [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (partial), [PRI-02](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-02) (partial) |
| 2.6/data-architecture | Data architecture | *Out of scope* |
| 2.7 | Privacy | [PRI-03](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-03) (full), [PRI-04](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-04) (partial), [PRI-01](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-01) (partial), [PRI-06](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-06) (partial) |
| 2.7/memorization-inference | Model memorization and inference | [PRI-01](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-01) (partial), [PRI-05](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-05) (partial), [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (partial) |
| 2.7/prompt-output-retention | Prompt and output retention | [PRI-01](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-01) (full), [PRI-04](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-04) (full) |
| 2.7/vendor-data-use | Vendor data use | [GOV-07](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-07) (partial), [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial), [PRI-03](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-03) (partial) |
| 2.7/cross-border | Cross-border processing | [PRI-06](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-06) (full) |
| 2.8 | Compliance | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [GOV-06](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-06) (evidence only) |
| 2.8/bsa-sanctions | Bank Secrecy Act and sanctions compliance | [ACC-01](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-01) (partial), [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial) |
| 2.8/consumer-compliance | Consumer compliance | [ACC-02](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-02) (partial), [OVS-11](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-11) (partial) |
| 2.8/hallucinations | Hallucinations about fees, rates and policies | [ACC-02](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-02) (full), [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial), [OVS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-06) (partial) |
| 2.9 | Third-party and vendor risk | [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (full) |
| 2.9/provider-agent-visibility | Provider agent visibility | [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial), [ACT-07](https://docs.genguardx.ai/risk-assessment/risk-library/#act-07) (partial), [ACT-03](https://docs.genguardx.ai/risk-assessment/risk-library/#act-03) (partial) |
| 2.9/si-incidents | SI incidents | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (full) |
| 2.9/liability | Liability | [GOV-07](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-07) (full), [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial) |
| 2.9/change-and-exit | Change and exit | [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial), [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial) |
| 2.10 | Operational resilience | [OPS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-02) (full), [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial), [STA-04](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-04) (partial) |
| 2.10/misfire-containment | Misfire detection and containment | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial), [ACT-05](https://docs.genguardx.ai/risk-assessment/risk-library/#act-05) (partial), [ACT-06](https://docs.genguardx.ai/risk-assessment/risk-library/#act-06) (partial), [ACT-03](https://docs.genguardx.ai/risk-assessment/risk-library/#act-03) (partial) |
| 2.10/business-continuity | Business continuity and fail-over | [OPS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-02) (full) |
| 2.10/recovery-review | Recovery and post-incident review | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (full), [ACT-04](https://docs.genguardx.ai/risk-assessment/risk-library/#act-04) (partial) |
| 2.10/customer-remediation | Customer remediation | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial), [OVS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-06) (partial) |
| 2.10/external-agents | External SI agent interactions | [ACT-07](https://docs.genguardx.ai/risk-assessment/risk-library/#act-07) (full), [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (partial) |
| 2.10/stress-systemic | Stress and systemic effects | [ETH-05](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-05) (partial), [ACT-06](https://docs.genguardx.ai/risk-assessment/risk-library/#act-06) (partial) |
| 2.11 | Cybersecurity | [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (partial), [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial), [VUL-04](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-04) (partial), [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial) |
| 2.11/prompt-injection | Prompt injection and jailbreaking | [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (full) |
| 2.11/poisoning | Data and model poisoning | [VUL-04](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-04) (full) |
| 2.11/extraction-leakage | Model extraction and data leakage | [VUL-03](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-03) (full), [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (full) |
| 2.11/excessive-agency | Tool use and excessive agency | [ACT-03](https://docs.genguardx.ai/risk-assessment/risk-library/#act-03) (full), [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (partial) |
| 2.11/non-human-identities | Non-human identities and permissible use | [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (full), [ACT-07](https://docs.genguardx.ai/risk-assessment/risk-library/#act-07) (partial) |
| 2.12 | Performance monitoring | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (full), [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (partial) |
| 2.12/accuracy-quality | Accuracy and output quality | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (full), [ACC-01](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-01) (partial), [ACC-02](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-02) (partial), [ACC-03](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-03) (partial) |
| 2.12/population-input-drift | Population and input drift | [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (full) |
| 2.12/behavioral-consistency | Behavioral consistency | [STA-01](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-01) (full), [STA-02](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-02) (partial) |
| 2.12/vendor-model-changes | Vendor and model changes | [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial), [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial), [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (partial) |
| 2.12/feedback-loops | Feedback loops and escalation | [ETH-03](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-03) (partial), [VUL-04](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-04) (partial), [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial) |
| 2.13 | Testing | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (full) |
| 2.13/design-development | Testing in design and development | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial) |
| 2.13/pre-deployment | Pre-deployment testing | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (full), [STA-05](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-05) (partial), [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (partial) |
| 2.13/deployment-use | Testing in deployment and use | [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (full), [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (partial), [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial) |
| 2.13/subjective-reviews | Subjective reviews | [ACC-01](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-01) (evidence only), [ACC-02](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-02) (evidence only) |
| 2.13/adversarial-testing | Adversarial testing | [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (full), [STA-02](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-02) (partial), [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (partial) |
| 2.13/red-teaming | Red teaming | [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (partial), [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial), [TOX-02](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-02) (partial) |
| 2.13/llm-as-judge | LLM-as-a-judge | *Not in the library yet* |
| 2.13/hallucination-detection | Hallucination detection and mitigation | [ACC-02](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-02) (full), [ACC-03](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-03) (full), [OVS-09](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-09) (partial) |
| 2.14 | Documentation and auditability | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (full), [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (partial), [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (partial) |
| 2.14/decision-traceability | Decision traceability | [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (full) |
| 2.14/version-change-control | Version and change control | [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (full) |
| 2.14/retention-access | Retention and access | [GOV-06](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-06) (full), [PRI-04](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-04) (partial) |
| 2.14/proportionality | Proportionality | *Out of scope* |
| 2.15 | Internal audit and independent challenge | *Out of scope* |
| 2.15/independence | Independence of audit | *Out of scope* |
| 2.15/access | Audit access | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (evidence only), [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (evidence only), [GOV-06](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-06) (evidence only) |
| 2.15/control-agents-backstops | Control agents and backstops | [OPS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-02) (evidence only), [ACT-06](https://docs.genguardx.ai/risk-assessment/risk-library/#act-06) (evidence only) |
| 2.16 | Reporting and transparency | *Out of scope* |
| 2.16/incident-thresholds | Incident thresholds | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (full) |
| 2.16/use-case-reporting | Use-case and change reporting | *Out of scope* |
| 2.16/information-quality | Information quality | *Out of scope* |
| 3.1 | Illustrative risk-tiering methodology | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (full), [OVS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-02) (partial) |
| 3.1/decision-consequence | Tiering factor: decision consequence | [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial), [ACT-03](https://docs.genguardx.ai/risk-assessment/risk-library/#act-03) (partial) |
| 3.1/explainability | Tiering factor: explainability | [OVS-08](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-08) (full), [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (partial) |
| 3.1/data-sensitivity | Tiering factor: data sensitivity | [PRI-01](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-01) (evidence only) |
| 3.2 | Illustrative risk tier definitions | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |

## Related

- [All AI frameworks in GGX](https://docs.genguardx.ai/risk-assessment/frameworks/)
- [Risk Library](https://docs.genguardx.ai/risk-assessment/risk-library/)
- [Your AI policy](https://docs.genguardx.ai/risk-assessment/ai-policy/)
