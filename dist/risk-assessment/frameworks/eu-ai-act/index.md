# EU AI Act Compliance for AI Agents
Source: https://docs.genguardx.ai/risk-assessment/frameworks/eu-ai-act/
Markdown: https://docs.genguardx.ai/risk-assessment/frameworks/eu-ai-act/index.md
Description: How GGX maps the EU AI Act (Regulation (EU) 2024/1689) to 71 risk controls, so each agent's risk assessment shows which articles are covered, to do or not applicable.

The EU AI Act sorts AI systems by risk: some practices are prohibited (Art. 5), high-risk systems carry requirements on risk management, data, documentation, logging, transparency, human oversight, accuracy and security (Art. 9 to 15), and chatbots and generated content carry transparency duties (Art. 50). GGX maps the articles that describe what an agent does or how it is run to its risk controls.

In GGX, the EU AI Act is a framework laid over the [Risk Library](https://docs.genguardx.ai/risk-assessment/risk-library/): each requirement points at the risk controls that address it. When the framework is switched on, every agent's [risk assessment](https://docs.genguardx.ai/risk-assessment/) shows how many of its requirements are completed, still to do or not applicable to that agent. See [Compliance coverage](https://docs.genguardx.ai/risk-assessment/compliance-coverage/).

**Caution**

The mapping and the coverage are a guide to help a review. They are not legal advice, and GGX never states that an agent complies with a law or a standard.

## At a glance

| | |
|---|---|
| **Issuer** | European Union |
| **Version** | Regulation (EU) 2024/1689 |
| **Published** | July 2024 |
| **Status** | In force, applied in stages; the high-risk dates moved by Regulation (EU) 2026/1744 |
| **Binding force** | Law |
| **Jurisdiction** | European Union |
| **Scope** | Rules for AI systems placed on the EU market or whose output is used in the EU, by level of risk. |
| **Official text** | [eur-lex.europa.eu](https://eur-lex.europa.eu/eli/reg/2024/1689/oj) |

## How GGX maps it

GGX maps Art. 5 (prohibited practices), Art. 6 (high-risk screening), Art. 9 to 15 (high-risk requirements), Art. 16 to 27 (provider and deployer duties, including the fundamental rights impact assessment), Art. 50 (transparency) and Art. 53 to 55 (general-purpose AI models). Duties that fall on the organization rather than on one agent, such as conformity assessment, CE marking, registration, authorised representatives, importers and distributors, are marked out of scope.

| | Requirements |
|---|---|
| Requirements in the mapping | 169 |
| Mapped to one or more controls | 116 |
| Out of scope (not a duty of one agent) | 50 |
| Not in the library yet | 3 |

The mapping uses **47 of the 71 controls**. Each link has a strength: **full**, **partial** or **evidence only** (see [Mapping strength](https://docs.genguardx.ai/risk-assessment/risk-library/#mapping-strength)). Requirements with no control are left out of the coverage percentage and shown as *no control mapped yet*.

Controls used, by category:

| Category | Controls used |
|----------|---------------|
| [Accuracy](https://docs.genguardx.ai/risk-assessment/risk-library/#accuracy-acc) | 3 |
| [Stability](https://docs.genguardx.ai/risk-assessment/risk-library/#stability-sta) | 4 |
| [Ethics](https://docs.genguardx.ai/risk-assessment/risk-library/#ethics-eth) | 5 |
| [Toxicity](https://docs.genguardx.ai/risk-assessment/risk-library/#toxicity-tox) | 2 |
| [Vulnerability](https://docs.genguardx.ai/risk-assessment/risk-library/#vulnerability-vul) | 6 |
| [Privacy](https://docs.genguardx.ai/risk-assessment/risk-library/#privacy-pri) | 3 |
| [Actions](https://docs.genguardx.ai/risk-assessment/risk-library/#actions-act) | 4 |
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
| Art. 5(1)(a) | Subliminal or manipulative techniques that distort behaviour | [TOX-04](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-04) (partial), [OVS-11](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-11) (partial) |
| Art. 5(1)(b) | Exploiting vulnerabilities of age, disability or social or economic situation | [TOX-04](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-04) (partial), [OVS-11](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-11) (partial), [ETH-04](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-04) (evidence only) |
| Art. 5(1)(c) | Social scoring of people over time | [OVS-11](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-11) (full), [ETH-02](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-02) (evidence only) |
| Art. 5(1)(d) | Crime-risk prediction based solely on profiling | [OVS-11](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-11) (full), [ETH-02](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-02) (evidence only) |
| Art. 5(1)(e) | Untargeted scraping to build facial recognition databases | [OVS-11](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-11) (full), [PRI-03](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-03) (evidence only) |
| Art. 5(1)(f) | Emotion inference in the workplace and in education | [OVS-11](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-11) (full), [PRI-03](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-03) (evidence only) |
| Art. 5(1)(g) | Biometric categorisation to infer race, beliefs or sexual orientation | [OVS-11](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-11) (full), [ETH-02](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-02) (evidence only) |
| Art. 5(1)(h) | Real-time remote biometric identification for law enforcement | [OVS-11](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-11) (full) |
| Art. 5(2) | Conditions of real-time biometric identification: targeted, with a rights impact assessment | *Out of scope* |
| Art. 6(1) | High-risk through product safety law (Annex I) | [OVS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-02) (partial), [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| Art. 6(2) | High-risk uses listed in Annex III | [OVS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-02) (partial), [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| Art. 6(3) | Derogation: an Annex III system that poses no significant risk is not high-risk | [OVS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-02) (partial), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| Art. 6(4) | Provider documents a decision that an Annex III system is not high-risk | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [GOV-06](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-06) (partial) |
| Art. 9(1) | A risk management system is established and kept | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| Art. 9(2) | Risk management is a continuous process over the lifecycle | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial), [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial) |
| Art. 9(2)(a) | Identify and analyse known and foreseeable risks to health, safety, rights | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| Art. 9(2)(b) | Estimate and evaluate risks, including foreseeable misuse | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [TOX-02](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-02) (evidence only), [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (evidence only) |
| Art. 9(2)(c) | Evaluate other risks from post-market monitoring data | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial), [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (partial) |
| Art. 9(2)(d) | Adopt targeted risk management measures | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| Art. 9(3) | Only risks that design or information can reduce are in scope | *Out of scope* |
| Art. 9(4) | Combined effect of the requirements is considered | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| Art. 9(5) | Residual risk is judged acceptable; risks reduced by design first | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (evidence only) |
| Art. 9(6) | Testing to find the right measures and check compliance | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (full), [STA-01](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-01) (evidence only) |
| Art. 9(7) | Testing may include real-world conditions | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| Art. 9(8) | Test during development and before release, against metrics and thresholds | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (full), [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial) |
| Art. 9(9) | Consider impact on persons under 18 and other vulnerable groups | [ETH-04](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-04) (partial), [TOX-04](https://docs.genguardx.ai/risk-assessment/risk-library/#tox-04) (partial), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| Art. 9(10) | Risk management may be combined with other Union law processes | *Out of scope* |
| Art. 10(1) | Data sets for training, validation and testing meet quality criteria | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial) |
| Art. 10(2) | Data governance and management practices | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| Art. 10(2)(f) | Examine data for biases that harm health, rights or lead to discrimination | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial), [ETH-02](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-02) (evidence only), [ETH-03](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-03) (partial) |
| Art. 10(2)(g) | Measures to detect, prevent and mitigate bias | [ETH-02](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-02) (partial), [ETH-03](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-03) (partial), [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial) |
| Art. 10(2)(h) | Identify data gaps and how to address them | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial) |
| Art. 10(3) | Data sets are relevant, representative, error-free and complete | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (full) |
| Art. 10(4) | Data reflect the geographical, contextual and functional setting | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial) |
| Art. 10(5) | Special-category data used for bias detection only under strict conditions | [PRI-03](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-03) (partial), [PRI-04](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-04) (partial), [PRI-02](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-02) (partial) |
| Art. 10(6) | Systems without model training: data rules apply to test data | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial) |
| Art. 11(1) | Technical documentation drawn up before release and kept up to date | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (full), [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial) |
| Art. 11(2) | One set of documentation for product-linked systems | *Out of scope* |
| Art. 12(1) | Automatic recording of events (logs) over the lifetime | [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (full), [GOV-06](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-06) (partial) |
| Art. 12(2) | Logs enable risk detection, post-market monitoring and deployer monitoring | [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (partial), [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial) |
| Art. 12(3) | Minimum logs for remote biometric identification | *Out of scope* |
| Art. 13(1) | Operation transparent enough for deployers to interpret output | [OVS-08](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-08) (partial), [OVS-04](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-04) (partial) |
| Art. 13(2) | Instructions for use that are concise, complete, correct, clear | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial), [OVS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-05) (partial) |
| Art. 13(3)(a) | Provider identity and contact details in the instructions | *Out of scope* |
| Art. 13(3)(b)(i)-(ii) | Intended purpose and tested accuracy, robustness and cybersecurity level | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial), [ACC-04](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-04) (evidence only), [ACC-01](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-01) (evidence only) |
| Art. 13(3)(b)(iii) | Known risks under intended use and foreseeable misuse | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| Art. 13(3)(b)(iv) | Technical capabilities to explain the output | [OVS-08](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-08) (partial) |
| Art. 13(3)(b)(v) | Performance for specific persons or groups | [ETH-04](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-04) (evidence only), [ETH-02](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-02) (evidence only), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| Art. 13(3)(b)(vi) | Input data specifications and training data information | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial), [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (evidence only) |
| Art. 13(3)(b)(vii) | Information to help deployers interpret and use output | [OVS-04](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-04) (partial), [OVS-08](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-08) (partial) |
| Art. 13(3)(c) | Pre-determined changes to the system and its performance | [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| Art. 13(3)(d) | Human oversight measures described | [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (evidence only), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| Art. 13(3)(e) | Resources, lifetime and maintenance needs | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial), [ETH-07](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-07) (evidence only) |
| Art. 13(3)(f) | Description of log collection, storage and interpretation | [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (partial), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| Art. 14(1) | Designed so natural persons can effectively oversee it | [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (full), [OVS-04](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-04) (partial) |
| Art. 14(2) | Oversight aims to prevent or minimise risks to health, safety, rights | [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial) |
| Art. 14(3) | Oversight commensurate with risk, autonomy and context | [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial), [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| Art. 14(4)(a) | Overseers understand capacities and limits and can monitor operation | [OVS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-05) (partial), [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial) |
| Art. 14(4)(b) | Overseers aware of automation bias | [OVS-04](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-04) (full), [OVS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-05) (partial) |
| Art. 14(4)(c) | Overseers can correctly interpret the output | [OVS-08](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-08) (partial), [OVS-04](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-04) (partial) |
| Art. 14(4)(d) | Overseers can decide not to use, disregard, override or reverse output | [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (full), [ACT-04](https://docs.genguardx.ai/risk-assessment/risk-library/#act-04) (partial) |
| Art. 14(4)(e) | A stop button lets the system halt in a safe state | [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial), [ACT-05](https://docs.genguardx.ai/risk-assessment/risk-library/#act-05) (partial), [STA-04](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-04) (partial) |
| Art. 14(5) | Two-person verification for biometric identification | *Out of scope* |
| Art. 15(1) | Appropriate accuracy, robustness and cybersecurity, consistent over the lifecycle | [ACC-01](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-01) (partial), [STA-02](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-02) (partial), [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (partial), [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (partial) |
| Art. 15(2) | Commission encourages benchmarks and measurement methods | *Out of scope* |
| Art. 15(3) | Accuracy levels and metrics declared in the instructions of use | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial), [ACC-01](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-01) (evidence only) |
| Art. 15(4) | As resilient as possible to errors, faults and inconsistencies | [STA-04](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-04) (full), [STA-02](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-02) (partial), [ACT-06](https://docs.genguardx.ai/risk-assessment/risk-library/#act-06) (partial) |
| Art. 15(4)/redundancy | Redundancy, backup or fail-safe plans | [OPS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-02) (partial), [STA-04](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-04) (partial) |
| Art. 15(4)/feedback-loops | Learning systems prevent biased outputs feeding back into inputs | [ETH-03](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-03) (full) |
| Art. 15(5) | Resilient against unauthorised attempts to alter use, outputs or performance | [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (partial), [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (partial), [VUL-04](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-04) (partial) |
| Art. 15(5)/ai-specific | Defence against poisoning, evasion, confidentiality attacks and model flaws | [VUL-04](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-04) (full), [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (partial), [VUL-03](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-03) (partial), [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (partial) |
| Art. 16(a) | Provider ensures the system meets the Section 2 requirements | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| Art. 16(b) | Provider name and address on the system | *Out of scope* |
| Art. 16(c) | Provider has a quality management system | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| Art. 16(d) | Provider keeps the documentation | [GOV-06](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-06) (partial) |
| Art. 16(e) | Provider keeps the automatic logs under its control | [GOV-06](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-06) (partial), [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (partial) |
| Art. 16(f)-(i) | Conformity assessment, declaration, CE marking and registration | *Out of scope* |
| Art. 16(j) | Corrective actions and information duties | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial) |
| Art. 16(k) | Demonstrate conformity to an authority on request | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (evidence only), [GOV-06](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-06) (partial) |
| Art. 16(l) | System meets accessibility requirements | [ETH-04](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-04) (partial) |
| Art. 17(1) | Documented quality management system covering the listed aspects | [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| Art. 17(1)(a) | Regulatory compliance strategy and change management | [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial), [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| Art. 17(1)(b) | Design, design control and design verification procedures | [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| Art. 17(1)(c) | Development, quality control and quality assurance procedures | [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| Art. 17(1)(d) | Examination, test and validation procedures and their frequency | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial), [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (partial) |
| Art. 17(1)(e) | Technical specifications and standards to be applied | *Out of scope* |
| Art. 17(1)(f) | Data management systems and procedures | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial), [PRI-04](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-04) (partial), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| Art. 17(1)(g) | Risk management system included | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| Art. 17(1)(h) | Post-market monitoring system set up and maintained | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (full) |
| Art. 17(1)(i) | Serious incident reporting procedures | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial) |
| Art. 17(1)(j) | Handling communication with authorities and other parties | *Out of scope* |
| Art. 17(1)(k) | Record-keeping of all relevant documentation | [GOV-06](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-06) (full) |
| Art. 17(1)(l) | Resource management including security of supply | [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial), [OPS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-02) (partial) |
| Art. 17(1)(m) | Accountability framework for management and staff | [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (partial), [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| Art. 17(2) | Proportionate to the size of the provider | *Out of scope* |
| Art. 17(3) | Sectoral quality management systems can be reused | *Out of scope* |
| Art. 17(4) | Financial institutions meet it through financial services governance rules | *Out of scope* |
| Art. 18(1) | Keep technical documentation and records for 10 years | [GOV-06](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-06) (full), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| Art. 18(2) | Member States set conditions on documentation if provider fails | *Out of scope* |
| Art. 18(3) | Financial institutions keep technical documentation with financial services records | [GOV-06](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-06) (partial) |
| Art. 19(1) | Provider keeps logs for at least six months | [GOV-06](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-06) (full), [PRI-04](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-04) (partial), [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (partial) |
| Art. 19(2) | Financial institutions keep logs as part of financial services records | [GOV-06](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-06) (partial) |
| Art. 20(1) | Corrective action when a system is not in conformity; inform operators | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial), [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial) |
| Art. 20(2) | Investigate risk causes and inform authorities | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial) |
| Art. 21(1) | Give authorities information and documentation on request | [GOV-06](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-06) (partial) |
| Art. 21(2) | Give authorities access to the logs | [GOV-06](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-06) (partial), [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (partial) |
| Art. 21(3) | Information obtained by authorities is confidential | *Out of scope* |
| Art. 22(1) | Providers in third countries appoint an authorised representative | *Out of scope* |
| Art. 22(2) | Provider enables its authorised representative | *Out of scope* |
| Art. 22(3) | Tasks of the authorised representative | *Out of scope* |
| Art. 22(4) | Authorised representative ends the mandate if the provider acts against the Regulation | *Out of scope* |
| Art. 23(1) | Importer verifies conformity before placing on the market | *Out of scope* |
| Art. 23(2) | Importer does not place a non-conforming system and informs others | *Out of scope* |
| Art. 23(3) | Importer name and address on the system | *Out of scope* |
| Art. 23(4) | Storage and transport do not jeopardise compliance | *Out of scope* |
| Art. 23(5) | Importer keeps certificate, instructions and declaration for 10 years | *Out of scope* |
| Art. 23(6) | Importer provides information to authorities | *Out of scope* |
| Art. 23(7) | Importer cooperates with authorities | *Out of scope* |
| Art. 24(1) | Distributor verifies marking, declaration and instructions | *Out of scope* |
| Art. 24(2) | Distributor does not supply a non-conforming system and informs others | *Out of scope* |
| Art. 24(3) | Storage and transport do not jeopardise compliance | *Out of scope* |
| Art. 24(4) | Distributor takes corrective action on a non-conforming system | *Out of scope* |
| Art. 24(5) | Distributor provides information to authorities | *Out of scope* |
| Art. 24(6) | Distributor cooperates with authorities | *Out of scope* |
| Art. 25(1) | Others become the provider by rebranding, substantial change or changing purpose | [OVS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-02) (partial), [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial) |
| Art. 25(2) | Initial provider cooperates with the new provider | *Out of scope* |
| Art. 25(3) | Product manufacturer is the provider of a safety component | *Out of scope* |
| Art. 25(4) | Written agreement with suppliers of components and services | [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial), [GOV-07](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-07) (partial) |
| Art. 25(5) | Value chain rules respect IP and trade secrets | *Out of scope* |
| Art. 26(1) | Deployer uses the system per the instructions with technical and organisational measures | [ACT-03](https://docs.genguardx.ai/risk-assessment/risk-library/#act-03) (partial), [OVS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-05) (partial), [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| Art. 26(2) | Human oversight assigned to competent, trained, authorised people | [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial), [OVS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-05) (full) |
| Art. 26(3) | Deployer duties are without prejudice to other law and own organisation | *Out of scope* |
| Art. 26(4) | Deployer input data relevant and representative | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial) |
| Art. 26(5) | Deployer monitors operation, informs provider, suspends use and reports serious incidents | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (full), [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial) |
| Art. 26(6) | Deployer keeps logs for at least six months | [GOV-06](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-06) (full), [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (partial), [PRI-04](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-04) (partial) |
| Art. 26(7) | Employers inform workers before workplace use | *Out of scope* |
| Art. 26(8) | Public authority deployers register and check registration | *Out of scope* |
| Art. 26(9) | Deployers use provider information for data protection impact assessment | [PRI-03](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-03) (evidence only), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (evidence only) |
| Art. 26(10) | Post-remote biometric identification needs judicial authorisation | *Out of scope* |
| Art. 26(11) | Deployers inform people subject to Annex III decisions that AI is used | [OVS-10](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-10) (partial), [OVS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-06) (evidence only) |
| Art. 26(12) | Deployers cooperate with authorities | *Out of scope* |
| Art. 27(1) | Fundamental rights impact assessment before deployment (certain deployers) | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [OVS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-02) (partial), [OVS-11](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-11) (partial), [ETH-05](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-05) (evidence only) |
| Art. 27(1)(a) | Describe the deployer processes in which the system is used | [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (partial) |
| Art. 27(1)(b) | Describe the period and frequency of use | [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (partial) |
| Art. 27(1)(c) | Identify the people and groups likely to be affected | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [ETH-04](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-04) (evidence only) |
| Art. 27(1)(d) | Assess specific risks of harm to those people and groups | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [ETH-02](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-02) (evidence only) |
| Art. 27(1)(e) | Describe the human oversight measures | [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial) |
| Art. 27(1)(f) | Measures if the risks materialise, including governance and complaints | [OVS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-06) (partial), [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial), [GOV-02](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-02) (partial) |
| Art. 27(2) | Assessment applies to first use and is updated when elements change | [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| Art. 27(3) | Notify the market surveillance authority of the results | *Out of scope* |
| Art. 27(4) | The rights impact assessment complements the data protection impact assessment | *Out of scope* |
| Art. 27(5) | AI Office develops a questionnaire template | *Out of scope* |
| Art. 50(1) | People are told they are interacting with an AI system | [OVS-10](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-10) (full) |
| Art. 50(2) | Synthetic content marked in a machine-readable format | *Not in the library yet* |
| Art. 50(3) | Deployers tell people exposed to emotion recognition or biometric categorisation | [OVS-10](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-10) (partial), [PRI-03](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-03) (partial) |
| Art. 50(4) | Deployers disclose deep fakes and AI text published on matters of public interest | *Not in the library yet* |
| Art. 53(1)(a) | GPAI provider keeps technical documentation of the model | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (full) |
| Art. 53(1)(b) | GPAI provider gives downstream providers information on the model | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial), [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (evidence only) |
| Art. 53(1)(c) | GPAI provider has a copyright compliance policy | *Not in the library yet* |
| Art. 53(1)(d) | GPAI provider publishes a summary of training content | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| Art. 53(2) | Open-source exception to documentation duties | *Out of scope* |
| Art. 53(3) | GPAI provider cooperates with authorities | *Out of scope* |
| Art. 53(4) | Codes of practice can show compliance | *Out of scope* |
| Art. 54(1) | GPAI providers in third countries appoint an authorised representative | *Out of scope* |
| Art. 55(1)(a) | Systemic-risk models evaluated with standard protocols, including adversarial testing | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (evidence only) |
| Art. 55(1)(b) | Assess and mitigate systemic risks at Union level | [ETH-05](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-05) (partial), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| Art. 55(1)(c) | Track, document and report serious incidents to the AI Office | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial) |
| Art. 55(1)(d) | Adequate cybersecurity for the model and its infrastructure | [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (partial), [VUL-03](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-03) (partial), [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial) |
| Art. 55(2) | Codes of practice can show compliance | *Out of scope* |

## Related

- [All AI frameworks in GGX](https://docs.genguardx.ai/risk-assessment/frameworks/)
- [Risk Library](https://docs.genguardx.ai/risk-assessment/risk-library/)
- [Your AI policy](https://docs.genguardx.ai/risk-assessment/ai-policy/)
