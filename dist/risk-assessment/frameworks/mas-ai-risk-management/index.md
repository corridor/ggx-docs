# MAS AI Risk Management Guidelines Mapping
Source: https://docs.genguardx.ai/risk-assessment/frameworks/mas-ai-risk-management/
Markdown: https://docs.genguardx.ai/risk-assessment/frameworks/mas-ai-risk-management/index.md
Description: How GGX maps the Monetary Authority of Singapore's Guidelines on AI Risk Management for financial institutions to its risk controls, tracked in each agent's assessment.

The MAS Guidelines on Artificial Intelligence Risk Management set out how financial institutions in Singapore should oversee AI, keep an inventory of AI uses, rate their materiality and control them across their life cycle, applied in proportion to each institution's size and risk profile.

In GGX, the MAS AI Risk Management is a framework laid over the [Risk Library](https://docs.genguardx.ai/risk-assessment/risk-library/): each requirement points at the risk controls that address it. When the framework is switched on, every agent's [risk assessment](https://docs.genguardx.ai/risk-assessment/) shows how many of its requirements are completed, still to do or not applicable to that agent. See [Compliance coverage](https://docs.genguardx.ai/risk-assessment/compliance-coverage/).

**Caution**

The mapping and the coverage are a guide to help a review. They are not legal advice, and GGX never states that an agent complies with a law or a standard.

## At a glance

| | |
|---|---|
| **Issuer** | Monetary Authority of Singapore |
| **Version** | Guidelines |
| **Published** | October 2026 |
| **Status** | Final; takes effect on 7 October 2027 (Sections 5 and 6: by 7 October 2028) |
| **Binding force** | Supervisory guidelines: expectations applied in proportion to the size and risk profile |
| **Jurisdiction** | Singapore |
| **Scope** | How financial institutions oversee AI, identify and rate its uses, and control it over its life cycle. |
| **Official text** | [www.mas.gov.sg](https://www.mas.gov.sg/regulation/guidelines/guidelines-on-artificial-intelligence-risk-management-for-financial-institutions) |

## How GGX maps it

GGX maps the guidelines' expectations on oversight, identification, risk materiality and life-cycle controls. Expectations that concern the institution's board and organization rather than one agent are marked out of scope.

| | Requirements |
|---|---|
| Requirements in the mapping | 101 |
| Mapped to one or more controls | 86 |
| Out of scope (not a duty of one agent) | 12 |
| Not in the library yet | 3 |

The mapping uses **43 of the 71 controls**. Each link has a strength: **full**, **partial** or **evidence only** (see [Mapping strength](https://docs.genguardx.ai/risk-assessment/risk-library/#mapping-strength)). Requirements with no control are left out of the coverage percentage and shown as *no control mapped yet*.

Controls used, by category:

| Category | Controls used |
|----------|---------------|
| [Accuracy](https://docs.genguardx.ai/risk-assessment/risk-library/#accuracy-acc) | 5 |
| [Stability](https://docs.genguardx.ai/risk-assessment/risk-library/#stability-sta) | 3 |
| [Ethics](https://docs.genguardx.ai/risk-assessment/risk-library/#ethics-eth) | 2 |
| [Toxicity](https://docs.genguardx.ai/risk-assessment/risk-library/#toxicity-tox) | 1 |
| [Vulnerability](https://docs.genguardx.ai/risk-assessment/risk-library/#vulnerability-vul) | 7 |
| [Privacy](https://docs.genguardx.ai/risk-assessment/risk-library/#privacy-pri) | 3 |
| [Actions](https://docs.genguardx.ai/risk-assessment/risk-library/#actions-act) | 1 |
| [Oversight](https://docs.genguardx.ai/risk-assessment/risk-library/#oversight-ovs) | 9 |
| [Operations](https://docs.genguardx.ai/risk-assessment/risk-library/#operations-ops) | 5 |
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
| 1.7 | Review risk management against AI developments | *Out of scope* |
| 2.5(a) | Basic policies: accountability for AI oversight | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial), [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (evidence only) |
| 2.5(b) | Basic policies: permitted and prohibited uses, human oversight | [OVS-11](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-11) (partial), [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial), [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| 2.5(c) | Basic policies: approved list of AI tools | *Out of scope* |
| 2.5(d) | Basic policies: staff education | [OVS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-05) (partial) |
| 2.5(e) | Basic policies: compliance checks | *Out of scope* |
| 2.5(f) | Basic policies: review of eligibility for them | *Out of scope* |
| 3.2 | Board and senior management oversee AI risk | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (evidence only) |
| 3.3 | Consistent standards, accountability and coordination | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| 3.4(a) | Board approves the AI governance approach | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| 3.4(b) | AI risk in the risk appetite framework | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| 3.4(c) | Roles of board and senior management | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| 3.4(d) | Board understands AI | *Out of scope* |
| 3.4(e) | Board keeps the approach up to date | *Out of scope* |
| 3.5(a) | Implement AI risk frameworks | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| 3.5(b) | Review the effectiveness of the frameworks | *Out of scope* |
| 3.5(c) | Controls across the AI life cycle | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial) |
| 3.5(d) | Roles across business lines and control functions | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial), [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (evidence only) |
| 3.5(e) | Escalation of material risks and exceptions | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial), [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (evidence only) |
| 3.5(f) | Update the board on AI risk | *Out of scope* |
| 3.5(g) | Competence and resources | [OVS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-05) (partial) |
| 3.6 | Local accountability for group frameworks | *Out of scope* |
| 4.1 | Identification, inventory and materiality assessment | [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (partial), [OVS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-02) (partial), [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| 4.2 | Consistent identification of AI use | [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (evidence only) |
| 4.3 | Control function for AI identification | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| 4.4 | Residual risk of unidentified AI | *Out of scope* |
| 4.5 | Accurate AI inventory | [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (partial) |
| 4.6 | Link the AI inventory to other inventories | *Out of scope* |
| 4.7 | Attributes of the AI inventory | [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (partial), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| 4.8 | Review the design of the inventory | *Out of scope* |
| 4.9 | Control function for the inventory | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| 4.10 | Risk materiality assessment methodology | [OVS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-02) (partial), [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| 4.11 | Inherent and residual risk materiality | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [OVS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-02) (partial) |
| 4.12(a) | Materiality dimension: impact | [OVS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-02) (partial) |
| 4.12(b) | Materiality dimension: complexity | [OVS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-02) (partial) |
| 4.12(c) | Materiality dimension: reliance | [OVS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-02) (partial) |
| 4.13 | Control function for materiality assessment | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| 5.1 | Controls over the whole life cycle | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial), [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| 5.2 | Proportionate controls and residual risk | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| 5.3 | Contingency plans and kill switches | [OPS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-02) (partial), [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial) |
| 5.4 | Data management controls | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial) |
| 5.4(a) | Data fit for purpose | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial), [ETH-02](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-02) (evidence only) |
| 5.4(b) | Representative data | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial) |
| 5.4(c) | Data quality and its monitoring | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial), [ACC-05](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-05) (partial), [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (evidence only) |
| 5.4(d) | Data classification | *Not in the library yet* |
| 5.4(e) | Data security | [PRI-04](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-04) (partial), [PRI-01](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-01) (partial), [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (partial) |
| 5.4(f) | Data privacy | [PRI-03](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-03) (partial) |
| 5.4(g) | Auditability and lineage of data | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial), [GOV-06](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-06) (evidence only) |
| 5.5 | Transparency and explainability controls | [OVS-08](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-08) (partial), [OVS-10](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-10) (partial), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (evidence only) |
| 5.6 | Level of transparency by context and materiality | [OVS-08](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-08) (partial), [OVS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-06) (partial), [OVS-10](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-10) (partial) |
| 5.7 | Define fair outcomes and control bias | [ETH-02](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-02) (partial), [ETH-03](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-03) (partial) |
| 5.8 | Fairness assessments | [ETH-02](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-02) (partial) |
| 5.9 | Appropriate human oversight | [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial), [OVS-04](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-04) (partial) |
| 5.9(a) | Roles for human oversight | [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial), [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| 5.9(b) | Capability and authority of overseers | [OVS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-05) (partial), [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial) |
| 5.9(c) | Design for human oversight | [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial), [ACC-03](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-03) (partial) |
| 5.9(d) | Records and review of oversight | [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (partial), [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (evidence only), [GOV-06](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-06) (partial) |
| 5.10 | Controls over third-party AI | [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (evidence only) |
| 5.11 | Accountability for third-party AI | [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial), [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (evidence only) |
| 5.11(a) | Transparency of third-party providers | [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (evidence only) |
| 5.11(b) | Supply chain assessments | [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial), [VUL-04](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-04) (evidence only) |
| 5.11(c) | Concentration risk | [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (evidence only), [OPS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-02) (evidence only) |
| 5.11(d) | Notice of third-party changes | [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial), [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial) |
| 5.11(e) | Contingency for third-party AI | [OPS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-02) (partial) |
| 5.11(f) | Legal agreements with providers | [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial), [GOV-07](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-07) (evidence only) |
| 5.11(g) | Staff capability for third-party AI | [OVS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-05) (partial) |
| 5.11(h) | Deeper assessment of complex third-party AI | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial) |
| 5.12 | Documented selection of models and features | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (evidence only) |
| 5.13 | Weigh newer and more complex AI | [OVS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-02) (partial) |
| 5.14 | Evaluation and testing before deployment | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [STA-02](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-02) (partial), [ACC-01](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-01) (evidence only) |
| 5.14(a) | Evaluation measures and thresholds | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| 5.14(b) | Testing approaches | [STA-02](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-02) (partial), [ACC-01](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-01) (evidence only), [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (evidence only), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| 5.14(c) | Overfitting mitigation | *Not in the library yet* |
| 5.15 | Guardrails and failure modes of GenAI and agents | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [ACC-02](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-02) (evidence only), [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (evidence only), [TOX-02](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-02) (evidence only) |
| 5.16 | Technology and cybersecurity controls | [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (partial), [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial) |
| 5.16(a) | Secure deployment environment | [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (partial), [PRI-01](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-01) (evidence only) |
| 5.16(b) | Access control | [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (partial) |
| 5.16(c) | Third-party components and services | [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial), [OPS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-01) (partial), [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial) |
| 5.17 | Reproducibility and auditability | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial), [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (evidence only), [GOV-06](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-06) (evidence only) |
| 5.18 | Pre-deployment reviews | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| 5.19 | Independent validation of high materiality AI | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| 5.20 | Documented review of other AI | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| 5.21 | Report and action review findings | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| 5.22 | Technology and cybersecurity reviews | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (evidence only) |
| 5.22(a) | Secure design review and checklists | [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (partial), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (evidence only) |
| 5.22(b) | Vulnerability testing and red teaming | [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (partial), [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (partial), [VUL-03](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-03) (partial), [VUL-04](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-04) (partial), [VUL-06](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-06) (partial) |
| 5.23 | Ongoing monitoring of deployed AI | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial), [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (partial) |
| 5.23(a) | Monitoring measures, thresholds and drift | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial), [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (partial), [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (evidence only) |
| 5.23(b) | AI incident and issue management | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial), [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial), [OVS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-06) (evidence only) |
| 5.23(c) | Accountable person for monitoring | [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (partial), [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial), [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (evidence only) |
| 5.23(d) | Monitoring records and logged access | [GOV-06](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-06) (partial), [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (partial), [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (partial) |
| 5.23(e) | Training for monitoring and reporting | [OVS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-05) (partial) |
| 5.24 | Re-validations and reviews | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial), [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (evidence only) |
| 5.25 | Change management of deployed AI | [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial) |
| 5.25(a) | Significance of changes and re-approval | [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| 5.25(b) | Change control and version history | [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial), [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (partial), [ACT-08](https://docs.genguardx.ai/risk-assessment/risk-library/#act-08) (evidence only) |
| 5.25(c) | Controls for automatic updates | [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial), [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (partial), [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (evidence only) |
| 5.26 | Retirement and decommissioning | *Not in the library yet* |
| 6.1 | Competence, conduct and resources | [OVS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-05) (partial) |
| 6.2 | Regular review of capabilities | [OVS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-05) (evidence only) |
| 6.3 | Adequate technology infrastructure | [STA-05](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-05) (partial), [OPS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-01) (partial) |

## Related

- [All AI frameworks in GGX](https://docs.genguardx.ai/risk-assessment/frameworks/)
- [Risk Library](https://docs.genguardx.ai/risk-assessment/risk-library/)
- [Your AI policy](https://docs.genguardx.ai/risk-assessment/ai-policy/)
