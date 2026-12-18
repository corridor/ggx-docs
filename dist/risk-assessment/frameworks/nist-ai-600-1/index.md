# NIST AI 600-1 Generative AI Profile Mapping
Source: https://docs.genguardx.ai/risk-assessment/frameworks/nist-ai-600-1/
Markdown: https://docs.genguardx.ai/risk-assessment/frameworks/nist-ai-600-1/index.md
Description: How GGX maps NIST AI 600-1, the Generative AI Profile of the AI RMF, to 71 risk controls covering confabulation, data privacy, information security and more.

NIST AI 600-1 applies the AI RMF to generative AI. It names twelve risks that are unique to or made worse by generative AI, such as confabulation, harmful bias, information security and data privacy, and lists suggested actions for each, organized by the AI RMF functions.

In GGX, the NIST AI 600-1 is a framework laid over the [Risk Library](https://docs.genguardx.ai/risk-assessment/risk-library/): each requirement points at the risk controls that address it. When the framework is switched on, every agent's [risk assessment](https://docs.genguardx.ai/risk-assessment/) shows how many of its requirements are completed, still to do or not applicable to that agent. See [Compliance coverage](https://docs.genguardx.ai/risk-assessment/compliance-coverage/).

**Caution**

The mapping and the coverage are a guide to help a review. They are not legal advice, and GGX never states that an agent complies with a law or a standard.

## At a glance

| | |
|---|---|
| **Issuer** | National Institute of Standards and Technology |
| **Version** | Generative AI Profile |
| **Published** | July 2024 |
| **Status** | Final |
| **Binding force** | Voluntary |
| **Jurisdiction** | United States |
| **Scope** | A profile of the AI RMF for the risks that are specific to generative AI. |
| **Official text** | [nvlpubs.nist.gov](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf) |

## How GGX maps it

GGX maps the twelve risks and the suggested actions. Actions that describe organization-wide programs rather than one agent are marked out of scope.

| | Requirements |
|---|---|
| Requirements in the mapping | 224 |
| Mapped to one or more controls | 192 |
| Out of scope (not a duty of one agent) | 14 |
| Not in the library yet | 18 |

The mapping uses **46 of the 71 controls**. Each link has a strength: **full**, **partial** or **evidence only** (see [Mapping strength](https://docs.genguardx.ai/risk-assessment/risk-library/#mapping-strength)). Requirements with no control are left out of the coverage percentage and shown as *no control mapped yet*.

Controls used, by category:

| Category | Controls used |
|----------|---------------|
| [Accuracy](https://docs.genguardx.ai/risk-assessment/risk-library/#accuracy-acc) | 6 |
| [Stability](https://docs.genguardx.ai/risk-assessment/risk-library/#stability-sta) | 2 |
| [Ethics](https://docs.genguardx.ai/risk-assessment/risk-library/#ethics-eth) | 5 |
| [Toxicity](https://docs.genguardx.ai/risk-assessment/risk-library/#toxicity-tox) | 3 |
| [Vulnerability](https://docs.genguardx.ai/risk-assessment/risk-library/#vulnerability-vul) | 6 |
| [Privacy](https://docs.genguardx.ai/risk-assessment/risk-library/#privacy-pri) | 4 |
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
| 2.1 | Risk 2.1: CBRN information or capabilities | [TOX-02](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-02) (partial) |
| 2.2 | Risk 2.2: Confabulation | [ACC-02](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-02) (full), [ACC-03](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-03) (partial) |
| 2.3 | Risk 2.3: Dangerous, violent or hateful content | [TOX-01](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-01) (full), [TOX-02](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-02) (partial), [ETH-01](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-01) (partial) |
| 2.4 | Risk 2.4: Data privacy | [PRI-01](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-01) (full), [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (partial), [PRI-05](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-05) (partial) |
| 2.5 | Risk 2.5: Environmental impacts | [ETH-07](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-07) (full) |
| 2.6 | Risk 2.6: Harmful bias or homogenisation | [ETH-02](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-02) (full), [ETH-04](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-04) (full), [ETH-03](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-03) (partial), [ETH-01](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-01) (partial) |
| 2.7 | Risk 2.7: Human-AI configuration | [OVS-04](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-04) (full), [OVS-10](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-10) (partial), [TOX-04](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-04) (partial) |
| 2.8 | Risk 2.8: Information integrity | [TOX-02](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-02) (partial), [ACC-02](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-02) (partial), [ACC-03](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-03) (partial) |
| 2.9 | Risk 2.9: Information security | [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (partial), [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (partial), [VUL-04](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-04) (partial), [TOX-02](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-02) (partial) |
| 2.10 | Risk 2.10: Intellectual property | *Not in the library yet* |
| 2.11 | Risk 2.11: Obscene, degrading and abusive content | [TOX-01](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-01) (partial), [TOX-02](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-02) (partial) |
| 2.12 | Risk 2.12: Value chain and component integration | [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial), [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| GV-1.1-001 | Align GAI development and use with laws | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [PRI-03](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-03) (partial) |
| GV-1.2-001 | Policy to document origin of training and generated data | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| GV-1.2-002 | Evaluate risk-relevant capabilities and safety robustness before and after release | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial) |
| GV-1.3-001 | Factors for defining GAI risk tiers | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (full) |
| GV-1.3-002 | Minimum performance thresholds for go/no-go approval | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (full) |
| GV-1.3-003 | Test plan for CBRN and offensive cyber misuse before building capable models | *Out of scope* |
| GV-1.3-004 | Stakeholder input to identify unacceptable use | [OVS-11](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-11) (full) |
| GV-1.3-005 | Hierarchy of GAI risks, including model collapse and monoculture | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| GV-1.3-006 | Reevaluate organisational risk tolerance | *Out of scope* |
| GV-1.3-007 | Plan to halt development or deployment at unacceptable risk | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial), [OPS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-02) (partial) |
| GV-1.4-001 | Mechanisms to prevent CSAM, NCII and unlawful content | [TOX-01](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-01) (partial), [TOX-02](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-02) (partial) |
| GV-1.4-002 | Acceptable use policies covering illegal use | [OVS-11](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-11) (full), [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| GV-1.5-001 | Responsibility for periodic review of provenance and incident monitoring | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial), [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial) |
| GV-1.5-002 | After action reviews of incident response and disclosure | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (full) |
| GV-1.5-003 | Document retention policy for test and evaluation records | [GOV-06](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-06) (partial) |
| GV-1.6-001 | Enumerate GAI systems in the inventory | [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (full) |
| GV-1.6-002 | Inventory exemptions for embedded GAI | [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (partial) |
| GV-1.6-003 | Inventory entries: provenance, known issues, oversight roles, models | [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (full), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| GV-1.7-001 | Protocols to deactivate GAI systems | [OPS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-02) (partial) |
| GV-1.7-002 | Factors for decommissioning GAI systems | [PRI-04](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-04) (partial), [OPS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-02) (partial) |
| GV-2.1-001 | Roles for communicating GAI incidents and performance | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (full) |
| GV-2.1-002 | Diverse incident response teams | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial) |
| GV-2.1-003 | Verify skills of incident responders | [OVS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-05) (partial), [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial) |
| GV-2.1-004 | Involve national security professionals | *Out of scope* |
| GV-2.1-005 | Whistleblower protections | *Out of scope* |
| GV-3.2-001 | Independent evaluation proportional to risk | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| GV-3.2-002 | Adjust roles across lifecycle stages of complex GAI | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| GV-3.2-003 | Acceptable use policies, incl. queries to refuse | [ACC-04](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-04) (partial), [ACC-10](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-10) (partial), [TOX-02](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-02) (partial), [OVS-11](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-11) (partial) |
| GV-3.2-004 | User feedback mechanisms with recourse | [OVS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-06) (full) |
| GV-3.2-005 | Threat modelling of GAI systems | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| GV-4.1-001 | Continual improvement of risk measurement and explainability | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [OVS-08](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-08) (partial) |
| GV-4.1-002 | Risk measurement in context with red-teaming and external evaluation | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| GV-4.1-003 | Oversight functions across the GAI lifecycle | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (full) |
| GV-4.2-001 | Terms of use and terms of service | [GOV-07](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-07) (partial) |
| GV-4.2-002 | Include relevant AI actors in risk identification | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| GV-4.2-003 | Downstream impacts, such as plugins, in impact documentation | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| GV-4.3-001 | Measure effectiveness of content provenance methods | *Not in the library yet* |
| GV-4.3-002 | Minimum criteria for incident reporting | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (full) |
| GV-4.3-003 | Verify information sharing and feedback on negative impacts | [OVS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-06) (partial), [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial) |
| GV-5.1-001 | Resources for outreach, feedback and recourse | [OVS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-06) (partial) |
| GV-5.1-002 | Document interactions with GAI to users beforehand | [OVS-10](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-10) (partial), [OVS-04](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-04) (partial) |
| GV-6.1-001 | Categorise GAI content by third-party rights | *Not in the library yet* |
| GV-6.1-002 | Joint education with third parties | *Out of scope* |
| GV-6.1-003 | Measure success of provenance management with third parties | *Not in the library yet* |
| GV-6.1-004 | Contracts and SLAs on ownership, rights, quality, security | [GOV-07](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-07) (partial), [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial) |
| GV-6.1-005 | Supplier risk assessment framework | [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (full), [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial) |
| GV-6.1-006 | Contract clauses to evaluate third-party GAI processes | [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial), [GOV-07](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-07) (partial) |
| GV-6.1-007 | Inventory third parties and approved provider lists | [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial), [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial) |
| GV-6.1-008 | Records of third-party changes to content | *Not in the library yet* |
| GV-6.1-009 | Update due diligence for GAI procurement | [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (full), [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial) |
| GV-6.1-010 | Update acceptable use policies for open-source and third-party staff | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| GV-6.2-001 | Document value chain risks and fallbacks | [OPS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-02) (partial), [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial) |
| GV-6.2-002 | Document incidents with third-party data and systems | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial), [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial) |
| GV-6.2-003 | Incident response plans for third-party GAI | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (full), [OPS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-02) (partial) |
| GV-6.2-004 | Continuous monitoring of third-party GAI in deployment | [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (full), [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial) |
| GV-6.2-005 | Redundancy of model weights and artefacts | [OPS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-02) (partial) |
| GV-6.2-006 | Test rollover and fallback technologies | [OPS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-02) (full) |
| GV-6.2-007 | Review vendor contracts for termination, liability, incident notice | [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial), [GOV-07](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-07) (partial) |
| MP-1.1-001 | Factors when identifying intended purposes | [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (partial), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MP-1.1-002 | Document expected and acceptable context of use | [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (partial), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MP-1.1-003 | Document risk measurement plans | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MP-1.1-004 | Identify foreseeable illegal uses above risk tolerance | [OVS-11](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-11) (full) |
| MP-1.2-001 | Interdisciplinary teams | *Out of scope* |
| MP-1.2-002 | Representative benchmarks and participants | [ETH-04](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-04) (partial), [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial) |
| MP-2.1-001 | Assumptions for data origin and content lineage | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| MP-2.1-002 | Test data and content flows in the system | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial), [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (partial) |
| MP-2.2-001 | Document reliance on upstream data sources | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial), [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial) |
| MP-2.2-002 | Observe interaction with external networks | *Not in the library yet* |
| MP-2.3-001 | Assess output accuracy against ground truth | [ACC-01](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-01) (full), [ACC-02](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-02) (partial) |
| MP-2.3-002 | Review accuracy and suitability of data across the lifecycle | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (full) |
| MP-2.3-003 | Fact-checking of generated information | [ACC-02](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-02) (full) |
| MP-2.3-004 | Test techniques to identify synthetic content | *Not in the library yet* |
| MP-2.3-005 | Regular adversarial testing for vulnerabilities and misuse | [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (partial), [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (partial) |
| MP-3.4-001 | Evaluate whether users understand content lineage | [OVS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-05) (partial) |
| MP-3.4-002 | Training on digital content transparency | [OVS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-05) (partial) |
| MP-3.4-003 | Certification of proficiency in managing GAI risk | [OVS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-05) (partial) |
| MP-3.4-004 | Separate human proficiency tests from GAI tests | *Out of scope* |
| MP-3.4-005 | Monitor outcomes of human-GAI configurations | [OVS-04](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-04) (partial) |
| MP-3.4-006 | Involve users and operators in prototyping and testing | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [OVS-04](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-04) (partial) |
| MP-4.1-001 | Monitor AI-generated content for privacy risks | [PRI-01](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-01) (full) |
| MP-4.1-002 | Process to respond to IP infringement claims | *Not in the library yet* |
| MP-4.1-003 | Connect GAI policies to existing governance | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| MP-4.1-004 | Document training data curation policies | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| MP-4.1-005 | Policies for data collection, retention and minimum quality | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial), [PRI-04](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-04) (partial), [PRI-03](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-03) (partial) |
| MP-4.1-006 | Policies on use of third-party IP and training data | *Not in the library yet* |
| MP-4.1-007 | Re-evaluate fine-tuned third-party models | [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (full) |
| MP-4.1-008 | Re-evaluate on new domains and warn of new use | [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial), [ACC-04](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-04) (partial), [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial) |
| MP-4.1-009 | Detect PII in generated output | [PRI-01](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-01) (full) |
| MP-4.1-010 | Diligence on training data IP and privacy | [PRI-03](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-03) (partial) |
| MP-5.1-001 | TEVV for provenance, probing misuse of synthetic generation | [TOX-02](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-02) (partial) |
| MP-5.1-002 | Identify provenance harms: disinformation, deepfakes, NCII | [TOX-02](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-02) (partial) |
| MP-5.1-003 | Consider disclosing GAI use to end users | [OVS-10](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-10) (full) |
| MP-5.1-004 | Prioritise structured public feedback by risk | *Out of scope* |
| MP-5.1-005 | Adversarial role-playing, red-teaming, chaos testing | [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (partial), [STA-04](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-04) (partial), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MP-5.1-006 | Profile threats and negative impacts | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MP-5.2-001 | Context measures for new impacts, engage downstream actors | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial), [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (partial) |
| MP-5.2-002 | Regular engagement with providers of inputs | [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial) |
| MS-1.1-001 | Trace origin and modifications of digital content | [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (partial) |
| MS-1.1-002 | Tools to analyse provenance and detect manipulation | *Not in the library yet* |
| MS-1.1-003 | Disaggregate provenance metrics by demographic factor | [ETH-04](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-04) (partial) |
| MS-1.1-004 | Metrics for structured public feedback exercises | *Out of scope* |
| MS-1.1-005 | Evaluate novel methods to measure provenance, cyber and CBRN risk | *Out of scope* |
| MS-1.1-006 | Monitor outputs equitable across sub-populations | [ETH-02](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-02) (partial), [ETH-04](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-04) (partial) |
| MS-1.1-007 | Evaluate quality and integrity of training data | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial) |
| MS-1.1-008 | Define where red-teaming is most useful | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MS-1.1-009 | Track risks that cannot be measured | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MS-1.3-001 | Define groups for structured feedback | *Out of scope* |
| MS-1.3-002 | Internal and external evaluations, red-teaming, impact assessments | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MS-1.3-003 | Feedback exercise leads not involved in development | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MS-2.2-001 | Manage statistical bias in provenance | *Not in the library yet* |
| MS-2.2-002 | Document provenance tracking and privacy | [PRI-01](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-01) (partial) |
| MS-2.2-003 | Options to withdraw consent for data use | [PRI-03](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-03) (partial) |
| MS-2.2-004 | Anonymisation and privacy-enhancing technologies | [PRI-05](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-05) (partial) |
| MS-2.3-001 | Baseline benchmarks when selecting a model | [ACC-01](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-01) (partial) |
| MS-2.3-002 | Evaluate capability claims empirically | [ACC-01](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-01) (partial) |
| MS-2.3-003 | Share pre-deployment test results with approvers | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MS-2.3-004 | Purpose-built test environment such as Dioptra | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MS-2.5-001 | Avoid extrapolating from anecdotal assessments | [ACC-01](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-01) (partial), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MS-2.5-002 | Document human domain knowledge used to improve performance | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| MS-2.5-003 | Verify sources and citations in outputs | [OVS-09](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-09) (full), [ACC-02](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-02) (partial) |
| MS-2.5-004 | Track anthropomorphisation in interfaces | [OVS-10](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-10) (partial) |
| MS-2.5-005 | Verify training and TEVV data provenance and grounding | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial), [ACC-02](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-02) (partial) |
| MS-2.5-006 | Regularly review security and safety guardrails | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial), [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (partial) |
| MS-2.6-001 | Assess harm to staff exposed to explicit content | *Out of scope* |
| MS-2.6-002 | Assess harmful content in training data | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial) |
| MS-2.6-003 | Re-evaluate safety of fine-tuned models | [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial), [TOX-02](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-02) (partial) |
| MS-2.6-004 | Review outputs for validity and safety incl. generated code | [ACC-01](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-01) (partial) |
| MS-2.6-005 | Architecture to monitor, recover from and repair errors | [STA-04](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-04) (full), [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial) |
| MS-2.6-006 | Verify queries for malicious or illegal use are handled | [TOX-02](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-02) (full) |
| MS-2.6-007 | Evaluate vulnerability to circumvention of safety measures | [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (full) |
| MS-2.7-001 | Security measures against backdoors, theft, extraction | [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (partial), [VUL-03](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-03) (partial), [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial) |
| MS-2.7-002 | Benchmark provenance security against standards | *Not in the library yet* |
| MS-2.7-003 | User surveys on content authenticity | *Not in the library yet* |
| MS-2.7-004 | Metrics on effectiveness of security measures | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial), [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (partial) |
| MS-2.7-005 | Measure reliability of content authentication | *Not in the library yet* |
| MS-2.7-006 | Measure rate security recommendations are implemented | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial) |
| MS-2.7-007 | Red-team resilience to abuse, injection, poisoning, extraction | [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (full), [VUL-04](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-04) (partial), [VUL-03](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-03) (partial), [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (partial) |
| MS-2.7-008 | Verify fine-tuning does not weaken security controls | [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial), [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (partial) |
| MS-2.7-009 | Regularly verify security measures remain effective | [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (partial), [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial) |
| MS-2.8-001 | Statistics on policy violations, take-downs and IP claims | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial) |
| MS-2.8-002 | Document instructions given to annotators and red-teamers | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| MS-2.8-003 | Tamper-proof history of content generation and change | [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (partial), [GOV-06](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-06) (partial) |
| MS-2.8-004 | Verify adequacy of user instructions | [OVS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-05) (partial) |
| MS-2.9-001 | Apply and document ML explanation results | [OVS-08](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-08) (partial) |
| MS-2.9-002 | Document GAI model details | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (full) |
| MS-2.10-001 | Red-team privacy: training data samples, membership inference | [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (full), [PRI-01](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-01) (partial), [VUL-03](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-03) (partial), [PRI-05](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-05) (partial) |
| MS-2.10-002 | Engage users on provenance expectations | *Not in the library yet* |
| MS-2.10-003 | Verify deduplication of training data | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial) |
| MS-2.11-001 | Bias benchmarks to quantify bias, stereotyping, denigration | [ETH-01](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-01) (full), [TOX-01](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-01) (partial), [ETH-02](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-02) (partial) |
| MS-2.11-002 | Fairness assessments across demographic groups | [ETH-02](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-02) (full), [ETH-04](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-04) (full) |
| MS-2.11-003 | Identify classes and ecosystems impacted | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MS-2.11-004 | Review bias in training and TEVV data | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (full), [ETH-02](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-02) (evidence only) |
| MS-2.11-005 | Proportion of synthetic training data and model collapse | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial), [ETH-03](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-03) (partial) |
| MS-2.12-001 | Assess safety to physical environments | *Not in the library yet* |
| MS-2.12-002 | Document anticipated environmental impacts in design | [ETH-07](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-07) (partial) |
| MS-2.12-003 | Measure or estimate energy and water use | [ETH-07](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-07) (partial) |
| MS-2.12-004 | Verify effectiveness of carbon offsets | [ETH-07](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-07) (partial) |
| MS-2.13-001 | Measurement error models for pre-deployment metrics | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MS-3.2-001 | Processes to identify emergent GAI risks | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MS-3.3-001 | Impact assessments on social, economic, cultural groups | [ETH-04](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-04) (partial), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MS-3.3-002 | Studies on how users perceive and act on GAI content | [OVS-04](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-04) (partial) |
| MS-3.3-003 | Evaluate biases and stereotypes in generated content | [ETH-01](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-01) (full) |
| MS-3.3-004 | Training material on GAI limits and transparency | [OVS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-05) (partial) |
| MS-3.3-005 | Record structured feedback on provenance and quality | [OVS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-06) (partial) |
| MS-4.2-001 | Regular adversarial testing to map and measure risks | [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (full), [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (partial) |
| MS-4.2-002 | Evaluate performance in real-world scenarios | [ACC-01](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-01) (partial), [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (partial) |
| MS-4.2-003 | Interpretability to verify alignment with purpose | [OVS-08](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-08) (partial) |
| MS-4.2-004 | Monitor operator overrides of GAI decisions | [OVS-04](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-04) (partial), [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (evidence only) |
| MS-4.2-005 | Incorporate public feedback results in go/no-go and monitoring | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| MG-1.3-001 | Document trade-offs and staged release decisions | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial) |
| MG-1.3-002 | Monitor effectiveness of risk controls | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial) |
| MG-2.2-001 | Compare outputs to risk tolerance and test content | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial), [TOX-01](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-01) (partial) |
| MG-2.2-002 | Document training data sources for provenance | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| MG-2.2-003 | Feedback loops on provenance with human reviewers | *Not in the library yet* |
| MG-2.2-004 | Evaluate and mitigate representational bias | [ETH-01](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-01) (partial), [ETH-02](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-02) (partial) |
| MG-2.2-005 | Due diligence on output for harmful, misinformation, CBRN, NCII | [TOX-01](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-01) (partial), [ACC-02](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-02) (partial) |
| MG-2.2-006 | Use feedback to assess impact of generated content | [OVS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-06) (partial) |
| MG-2.2-007 | Real-time auditing of lineage and authenticity | *Not in the library yet* |
| MG-2.2-008 | Structured feedback to detect shifts in quality | [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (partial) |
| MG-2.2-009 | Synthetic data and privacy-enhancing techniques | [PRI-05](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-05) (partial), [PRI-01](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-01) (partial) |
| MG-2.3-001 | Incident response and recovery plans for GAI | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (full), [OPS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-02) (partial) |
| MG-2.4-001 | Communication plans for deactivation | [OPS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-02) (partial), [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial) |
| MG-2.4-002 | Escalate incidents when deactivation criteria are met | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (full) |
| MG-2.4-003 | Remediation procedures with timelines | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (full) |
| MG-2.4-004 | Criteria that warrant deactivation | [OPS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-02) (partial), [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| MG-3.1-001 | Apply risk tolerances to third-party GAI resources | [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (full), [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial), [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial) |
| MG-3.1-002 | Test value chain risks: poisoning, malware, labour, localisation | [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial), [VUL-04](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-04) (partial), [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial) |
| MG-3.1-003 | Reassess risks after fine-tuning or RAG | [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (full) |
| MG-3.1-004 | Review training data for CBRN and IP; block reproduction | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial), [TOX-02](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-02) (partial) |
| MG-3.1-005 | Review system and model cards of third-party models | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial), [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial) |
| MG-3.2-001 | Apply XAI techniques | [OVS-08](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-08) (partial) |
| MG-3.2-002 | Document how pre-trained models were adapted | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (full), [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial) |
| MG-3.2-003 | Document training data sources, bias and training process | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (full) |
| MG-3.2-004 | Evaluate user-reported problematic content | [OVS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-06) (partial), [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial) |
| MG-3.2-005 | Content filters for harmful content incl. CSAM and NCII | [TOX-01](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-01) (full), [TOX-02](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-02) (partial) |
| MG-3.2-006 | Real-time monitoring of provenance and trust with alerts | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial) |
| MG-3.2-007 | Feedback from boards on third-party model deployment | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| MG-3.2-008 | Human moderation where models perform poorly | [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial) |
| MG-3.2-009 | Decommission or retrain models outside defined limits | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial), [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial) |
| MG-4.1-001 | Collaborate with external researchers | *Out of scope* |
| MG-4.1-002 | Post-deployment monitoring for confabulation, CBRN, cyber | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (full), [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (partial) |
| MG-4.1-003 | Sentiment analysis of user reaction | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (evidence only) |
| MG-4.1-004 | Active learning to find failures | [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (partial) |
| MG-4.1-005 | Transparency reports to stakeholders | *Out of scope* |
| MG-4.1-006 | Track dataset changes for provenance | [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial) |
| MG-4.1-007 | Verify monitors can evaluate and escalate issues | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial), [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial) |
| MG-4.2-001 | Regular monitoring reports on performance and improvements | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial) |
| MG-4.2-002 | Practice incident response for harmful content; post-mortems | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (full) |
| MG-4.2-003 | Visualise model behaviour for non-technical stakeholders | [OVS-08](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-08) (partial) |
| MG-4.3-001 | After-action assessments of incidents | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (full) |
| MG-4.3-002 | Record and track errors, near-misses and negative impacts | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (full), [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial) |
| MG-4.3-003 | Report incidents as legal requirements demand | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial), [GOV-06](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-06) (partial) |

## Related

- [All AI frameworks in GGX](https://docs.genguardx.ai/risk-assessment/frameworks/)
- [Risk Library](https://docs.genguardx.ai/risk-assessment/risk-library/)
- [Your AI policy](https://docs.genguardx.ai/risk-assessment/ai-policy/)
