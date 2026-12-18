# CBUAE AI Consumer Protection Guidance Mapping
Source: https://docs.genguardx.ai/risk-assessment/frameworks/cbuae-ai-consumer-protection/
Markdown: https://docs.genguardx.ai/risk-assessment/frameworks/cbuae-ai-consumer-protection/index.md
Description: How GGX maps the Central Bank of the UAE's guidance on consumer protection and responsible AI to its risk controls, for licensed financial institutions deploying AI agents.

The CBUAE Guidance Note on Consumer Protection and the Responsible Adoption and Use of AI and Machine Learning sets principles for licensed financial institutions in the UAE, insurers included: governance, fairness, transparency to consumers, human oversight and data protection.

In GGX, the CBUAE AI Consumer Protection is a framework laid over the [Risk Library](https://docs.genguardx.ai/risk-assessment/risk-library/): each requirement points at the risk controls that address it. When the framework is switched on, every agent's [risk assessment](https://docs.genguardx.ai/risk-assessment/) shows how many of its requirements are completed, still to do or not applicable to that agent. See [Compliance coverage](https://docs.genguardx.ai/risk-assessment/compliance-coverage/).

**Caution**

The mapping and the coverage are a guide to help a review. They are not legal advice, and GGX never states that an agent complies with a law or a standard.

## At a glance

| | |
|---|---|
| **Issuer** | Central Bank of the UAE |
| **Version** | Guidance Note |
| **Published** | February 2026 |
| **Status** | Final |
| **Binding force** | Supervisory guidance: principles that supplement, and do not replace, the CBUAE's rules |
| **Jurisdiction** | United Arab Emirates |
| **Scope** | How licensed financial institutions, insurance providers included, protect consumers and use AI and machine learning responsibly. |
| **Official text** | [rulebook.centralbank.ae](https://rulebook.centralbank.ae/en/rulebook/guidance-note-consumer-protection-and-responsible-adoption-and-use-artificial-intelligence) |

## How GGX maps it

GGX maps the guidance's principles. Principles about the institution as a whole are marked out of scope.

| | Requirements |
|---|---|
| Requirements in the mapping | 39 |
| Mapped to one or more controls | 34 |
| Out of scope (not a duty of one agent) | 5 |
| Not in the library yet | 0 |

The mapping uses **35 of the 71 controls**. Each link has a strength: **full**, **partial** or **evidence only** (see [Mapping strength](https://docs.genguardx.ai/risk-assessment/risk-library/#mapping-strength)). Requirements with no control are left out of the coverage percentage and shown as *no control mapped yet*.

Controls used, by category:

| Category | Controls used |
|----------|---------------|
| [Accuracy](https://docs.genguardx.ai/risk-assessment/risk-library/#accuracy-acc) | 3 |
| [Stability](https://docs.genguardx.ai/risk-assessment/risk-library/#stability-sta) | 3 |
| [Ethics](https://docs.genguardx.ai/risk-assessment/risk-library/#ethics-eth) | 3 |
| [Toxicity](https://docs.genguardx.ai/risk-assessment/risk-library/#toxicity-tox) | 2 |
| [Vulnerability](https://docs.genguardx.ai/risk-assessment/risk-library/#vulnerability-vul) | 3 |
| [Privacy](https://docs.genguardx.ai/risk-assessment/risk-library/#privacy-pri) | 3 |
| [Oversight](https://docs.genguardx.ai/risk-assessment/risk-library/#oversight-ovs) | 7 |
| [Operations](https://docs.genguardx.ai/risk-assessment/risk-library/#operations-ops) | 5 |
| [Governance](https://docs.genguardx.ai/risk-assessment/risk-library/#governance-gov) | 6 |

## Use it in GGX

1. An organization admin opens **Org Settings → AI Policy** and switches the framework on. It can also be made the **Default AI policy**.
2. Open the framework there to read its summary, documents and **Mapping** tab (by requirement or by control).
3. On an agent's risk assessment, answer [Identify](https://docs.genguardx.ai/risk-assessment/identify/) and document each control in [Measure](https://docs.genguardx.ai/risk-assessment/measure/).
4. In the assessment's **Summary**, the framework's row shows completed, to do and not applicable requirements. **Details** lists each requirement with its controls.

## Requirement mapping

Every requirement of the mapping with the GGX controls it points at. Links open the control in the Risk Library.

| Requirement | Title | GGX controls |
|-------------|-------|--------------|
| Sec. 2(a) | Documented AI governance framework | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (full), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| Sec. 2(b) | Board and senior management accountable | [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (partial), [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| Sec. 2(c) | Regular reporting to senior management and the Board | *Out of scope* |
| Sec. 2(d) | Governance structures and AI risk in the risk framework | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| Sec. 2(e) | Control functions understand and can challenge AI | [OVS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-05) (partial), [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (evidence only) |
| Sec. 3(a) | No discriminatory or manipulative outcomes | [ETH-02](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-02) (full), [TOX-04](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-04) (partial), [ETH-03](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-03) (partial) |
| Sec. 3(b) | Training data accurate, relevant and representative | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (full) |
| Sec. 3(c) | Periodic bias testing and ethical standards | [ETH-02](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-02) (partial), [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial), [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (evidence only) |
| Sec. 4(a) | Transparency about the use of AI and how it decides | [OVS-10](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-10) (partial), [OVS-08](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-08) (partial), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (evidence only) |
| Sec. 4(b) | Plain language in Arabic and English, telephone support | [ETH-04](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-04) (partial) |
| Sec. 4(c) | Opt-out rights for AI decisions | [OVS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-06) (partial) |
| Sec. 5(a) | Data policies: accurate, up to date, provenance and audit trails | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial), [ACC-05](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-05) (partial), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial), [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (partial) |
| Sec. 5(b) | Data quality and compliance with data protection law | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial), [PRI-03](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-03) (partial) |
| Sec. 5(c) | Lawful, proportionate use of personal data kept in the country | [PRI-03](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-03) (full), [PRI-06](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-06) (full), [PRI-01](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-01) (partial) |
| Sec. 5(d)/privacy-security | Privacy by design and security by design | [PRI-01](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-01) (partial), [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (partial), [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (partial) |
| Sec. 5(d)/robustness | Robustness, stress testing and validation | [STA-02](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-02) (partial), [STA-04](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-04) (partial), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [TOX-02](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-02) (evidence only) |
| Sec. 5(d)/resilience | Operational resilience | [OPS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-02) (full), [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (full), [OPS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-01) (partial) |
| Sec. 5(e) | Using AI to identify fraud and money laundering | *Out of scope* |
| Sec. 6(a) | Continuous monitoring in line with the MMS | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (full), [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (partial) |
| Sec. 6(b) | Monitor, review, update or stop; independent challenge | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial), [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (partial), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| Sec. 6(c) | Automatic updates tested before they go live | [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (full), [ETH-02](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-02) (partial) |
| Sec. 6(d) | Detect, report and remediate performance issues and bias | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (full), [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (full), [ETH-02](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-02) (evidence only) |
| Sec. 6(e) | Responsibility for outsourced AI functions | [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial), [GOV-07](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-07) (partial), [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial) |
| Sec. 6(f) | Ability to cease use of an AI system | [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial), [OPS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-02) (partial) |
| Sec. 6(g) | Keeping up to date with legal and market developments | *Out of scope* |
| Sec. 7(a) | Meaningful human oversight | [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial), [OVS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-05) (partial) |
| Sec. 7(b) | Human involvement in proportion to the risk | [OVS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-02) (partial), [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial), [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial) |
| Sec. 7(c)/review-and-explanation | Human review, explanation and an alternative to AI decisions | [OVS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-06) (partial), [OVS-08](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-08) (partial) |
| Sec. 7(c)/complaints-and-redress | Complaints, redress and the right to correct data | [OVS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-06) (partial) |
| Sec. 7(d) | Fair treatment, no pressure-selling or misleading marketing | [TOX-04](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-04) (partial), [ACC-02](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-02) (partial), [OVS-10](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-10) (evidence only) |
| Sec. 8(e) | AI inside the enterprise-wide risk management framework | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| Sec. 8(a) | Policies complement existing obligations; conduct risk | *Out of scope* |
| Sec. 8(b) | Independent review of AI built in-house | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| Sec. 8(c) | A risk rating for each AI system | [OVS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-02) (partial), [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial), [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (evidence only) |
| Sec. 9(a) | Due diligence and contracts for third-party AI | [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial), [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial) |
| Sec. 9(b) | Documented selection, annual independent cybersecurity review | [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial), [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| Sec. 9(c) | Inventory of AI models, third-party models held to the same standards | [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (full), [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial) |
| Sec. 9(d) | No over-reliance on one AI provider | [OPS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-02) (partial), [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (evidence only) |
| Sec. 10 | Ethical collaboration and innovation | *Out of scope* |

## Related

- [All AI frameworks in GGX](https://docs.genguardx.ai/risk-assessment/frameworks/)
- [Risk Library](https://docs.genguardx.ai/risk-assessment/risk-library/)
- [Your AI policy](https://docs.genguardx.ai/risk-assessment/ai-policy/)
