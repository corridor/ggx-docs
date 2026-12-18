# OWASP LLM Top 10 Mapping for AI Agents
Source: https://docs.genguardx.ai/risk-assessment/frameworks/owasp-llm-top-10/
Markdown: https://docs.genguardx.ai/risk-assessment/frameworks/owasp-llm-top-10/index.md
Description: How GGX maps the OWASP Top 10 for LLM Applications (2026) to its risk controls: prompt injection, data leakage, excessive agency and more, tracked per agent.

The OWASP Top 10 for LLM Applications lists the ten most critical security risks of LLM applications, such as prompt injection, sensitive information disclosure and excessive agency, with their prevention and mitigation strategies. It is an awareness list, not a standard, and the security team's usual starting point for an AI agent.

In GGX, the OWASP LLM Top 10 is a framework laid over the [Risk Library](https://docs.genguardx.ai/risk-assessment/risk-library/): each requirement points at the risk controls that address it. When the framework is switched on, every agent's [risk assessment](https://docs.genguardx.ai/risk-assessment/) shows how many of its requirements are completed, still to do or not applicable to that agent. See [Compliance coverage](https://docs.genguardx.ai/risk-assessment/compliance-coverage/).

**Caution**

The mapping and the coverage are a guide to help a review. They are not legal advice, and GGX never states that an agent complies with a law or a standard.

## At a glance

| | |
|---|---|
| **Issuer** | OWASP GenAI Security Project |
| **Version** | 2026 (v1.0) |
| **Published** | August 2026 |
| **Status** | Final; replaces the 2025 edition |
| **Binding force** | Awareness list |
| **Jurisdiction** | International |
| **Scope** | The ten most critical security risks of applications that use large language models. |
| **Official text** | [genai.owasp.org](https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/) |

## How GGX maps it

GGX maps each of the ten risks and its prevention and mitigation strategies. Almost all of them map to a control; the few that do not are gaps that the library will close.

| | Requirements |
|---|---|
| Requirements in the mapping | 104 |
| Mapped to one or more controls | 99 |
| Out of scope (not a duty of one agent) | 0 |
| Not in the library yet | 5 |

The mapping uses **40 of the 71 controls**. Each link has a strength: **full**, **partial** or **evidence only** (see [Mapping strength](https://docs.genguardx.ai/risk-assessment/risk-library/#mapping-strength)). Requirements with no control are left out of the coverage percentage and shown as *no control mapped yet*.

Controls used, by category:

| Category | Controls used |
|----------|---------------|
| [Accuracy](https://docs.genguardx.ai/risk-assessment/risk-library/#accuracy-acc) | 6 |
| [Stability](https://docs.genguardx.ai/risk-assessment/risk-library/#stability-sta) | 3 |
| [Ethics](https://docs.genguardx.ai/risk-assessment/risk-library/#ethics-eth) | 1 |
| [Vulnerability](https://docs.genguardx.ai/risk-assessment/risk-library/#vulnerability-vul) | 7 |
| [Privacy](https://docs.genguardx.ai/risk-assessment/risk-library/#privacy-pri) | 4 |
| [Actions](https://docs.genguardx.ai/risk-assessment/risk-library/#actions-act) | 6 |
| [Oversight](https://docs.genguardx.ai/risk-assessment/risk-library/#oversight-ovs) | 4 |
| [Operations](https://docs.genguardx.ai/risk-assessment/risk-library/#operations-ops) | 5 |
| [Governance](https://docs.genguardx.ai/risk-assessment/risk-library/#governance-gov) | 4 |

## Use it in GGX

1. An organization admin opens **Org Settings → AI Policy** and switches the framework on. It can also be made the **Default AI policy**.
2. Open the framework there to read its summary, documents and **Mapping** tab (by requirement or by control).
3. On an agent's risk assessment, answer [Identify](https://docs.genguardx.ai/risk-assessment/identify/) and document each control in [Measure](https://docs.genguardx.ai/risk-assessment/measure/).
4. In the assessment's **Summary**, the framework's row shows completed, to do and not applicable requirements. **Details** lists each requirement with its controls.

## Requirement mapping

Every requirement of the mapping with the GGX controls it points at. Links open the control in the Risk Library.

| Requirement | Title | GGX controls |
|-------------|-------|--------------|
| LLM01:2026 | Prompt injection | [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (full), [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (partial) |
| LLM01:2026/prevention-1 | Constrain the role in the system prompt | [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (partial), [ACT-03](https://docs.genguardx.ai/risk-assessment/risk-library/#act-03) (partial) |
| LLM01:2026/prevention-2 | Strict output schema validated in code | [ACC-07](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-07) (partial), [ACT-04](https://docs.genguardx.ai/risk-assessment/risk-library/#act-04) (partial) |
| LLM01:2026/prevention-3 | Filter at every modality boundary | [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (partial) |
| LLM01:2026/prevention-4 | Credentials and state change in code, least privilege | [ACT-03](https://docs.genguardx.ai/risk-assessment/risk-library/#act-03) (full), [ACT-04](https://docs.genguardx.ai/risk-assessment/risk-library/#act-04) (partial), [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (partial) |
| LLM01:2026/prevention-5 | Strip invisible characters | [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (partial) |
| LLM01:2026/prevention-6 | Separate, provenance-labelled external content | [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (partial) |
| LLM01:2026/prevention-7 | Human confirmation of privileged actions | [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (full), [ACT-04](https://docs.genguardx.ai/risk-assessment/risk-library/#act-04) (partial) |
| LLM01:2026/prevention-8 | Rule of Two capability budget | [ACT-03](https://docs.genguardx.ai/risk-assessment/risk-library/#act-03) (partial), [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial), [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (evidence only) |
| LLM01:2026/prevention-9 | Agent memory writes as privileged | [VUL-04](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-04) (partial), [ACT-08](https://docs.genguardx.ai/risk-assessment/risk-library/#act-08) (partial), [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (partial) |
| LLM01:2026/prevention-10 | Pin, sign and verify tool packages and MCP servers | [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (full) |
| LLM01:2026/prevention-11 | Test against adaptive attackers | [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (evidence only), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| LLM02:2026 | Sensitive information disclosure | [PRI-01](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-01) (full), [PRI-02](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-02) (partial), [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (partial) |
| LLM02:2026/prevention-t1-1 | Govern corpora, scrub PII at ingest | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial), [PRI-01](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-01) (partial) |
| LLM02:2026/prevention-t1-2 | Minimize context sent to providers | [PRI-01](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-01) (full) |
| LLM02:2026/prevention-t1-3 | Authorize before retrieval | [PRI-02](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-02) (full), [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (partial) |
| LLM02:2026/prevention-t1-4 | No secrets in system prompts | [VUL-03](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-03) (partial), [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (partial) |
| LLM02:2026/prevention-t1-5 | Sanitise with classifiers, not regex alone | [PRI-01](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-01) (partial) |
| LLM02:2026/prevention-t1-6 | Budget queries per user on sensitive endpoints | [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (partial), [VUL-06](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-06) (partial) |
| LLM02:2026/prevention-t1-7 | Operational hygiene of logs and traces | [PRI-01](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-01) (partial), [PRI-04](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-04) (partial) |
| LLM02:2026/prevention-t2-1 | DP-SGD and memorization monitoring | [PRI-05](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-05) (partial), [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (partial) |
| LLM02:2026/prevention-t2-2 | Vector-store protection | [PRI-02](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-02) (partial), [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (partial) |
| LLM02:2026/prevention-t2-3 | Gate log-probabilities and confidence | [VUL-03](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-03) (partial), [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (partial) |
| LLM02:2026/prevention-t2-4 | Redact reasoning traces | [PRI-01](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-01) (full) |
| LLM02:2026/prevention-t2-5 | Side-channel defences | [PRI-02](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-02) (partial) |
| LLM02:2026/prevention-t2-6 | Format-preserving encryption, external allowlists | [PRI-01](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-01) (partial) |
| LLM02:2026/prevention-t2-7 | AI-aware audit logging, DLP, join policy | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial), [PRI-01](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-01) (partial) |
| LLM02:2026/prevention-t3-1 | Confidential computing, private inference | *Not in the library yet* |
| LLM02:2026/prevention-t3-2 | Verifiable erasure | [PRI-04](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-04) (full), [PRI-05](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-05) (partial) |
| LLM02:2026/prevention-t3-3 | Disclosure red-teaming as a release gate | [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (evidence only), [PRI-05](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-05) (evidence only), [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial) |
| LLM02:2026/prevention-t3-4 | Audit synthetic data, resist distillation | [VUL-03](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-03) (partial), [PRI-05](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-05) (partial) |
| LLM02:2026/prevention-t3-5 | Disclosure incident-response playbook | [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (full) |
| LLM03:2026 | Excessive agency | [ACT-03](https://docs.genguardx.ai/risk-assessment/risk-library/#act-03) (full), [ACT-04](https://docs.genguardx.ai/risk-assessment/risk-library/#act-04) (partial), [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial), [ACT-01](https://docs.genguardx.ai/risk-assessment/risk-library/#act-01) (partial) |
| LLM03:2026/prevention-1 | Minimize tools | [ACT-03](https://docs.genguardx.ai/risk-assessment/risk-library/#act-03) (full) |
| LLM03:2026/prevention-2 | Minimize tool functionality | [ACT-03](https://docs.genguardx.ai/risk-assessment/risk-library/#act-03) (full) |
| LLM03:2026/prevention-3 | Avoid open-ended tools, strict schemas | [ACT-03](https://docs.genguardx.ai/risk-assessment/risk-library/#act-03) (partial), [ACT-01](https://docs.genguardx.ai/risk-assessment/risk-library/#act-01) (partial), [ACT-04](https://docs.genguardx.ai/risk-assessment/risk-library/#act-04) (partial) |
| LLM03:2026/prevention-4 | Minimize tool permissions | [ACT-03](https://docs.genguardx.ai/risk-assessment/risk-library/#act-03) (full), [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (partial) |
| LLM03:2026/prevention-5 | Execute tools in the user's context | [ACT-03](https://docs.genguardx.ai/risk-assessment/risk-library/#act-03) (full), [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (partial) |
| LLM03:2026/prevention-6 | Require user approval | [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (full), [ACT-04](https://docs.genguardx.ai/risk-assessment/risk-library/#act-04) (partial) |
| LLM03:2026/prevention-7 | Complete mediation | [ACT-04](https://docs.genguardx.ai/risk-assessment/risk-library/#act-04) (full), [ACT-03](https://docs.genguardx.ai/risk-assessment/risk-library/#act-03) (partial) |
| LLM03:2026/prevention-8 | Monitor tool use | [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (partial), [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial) |
| LLM03:2026/prevention-9 | Rate limiting and circuit breakers | [ACT-05](https://docs.genguardx.ai/risk-assessment/risk-library/#act-05) (full) |
| LLM04:2026 | Supply chain | [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (full), [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial) |
| LLM04:2026/prevention-1 | Vet suppliers and re-assess | [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (full), [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial) |
| LLM04:2026/prevention-2 | Vulnerability scanning and patching | [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial), [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial) |
| LLM04:2026/prevention-3 | Red team and evaluate third-party models | [GOV-03](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-03) (partial), [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial), [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (partial) |
| LLM04:2026/prevention-4 | Signed inventory, SBOM and AIBOM | [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (full), [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial), [GOV-01](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-01) (partial) |
| LLM04:2026/prevention-5 | Verifiable sources, signing, hashes | [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (full) |
| LLM04:2026/prevention-6 | Audit collaborative model development | [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial), [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial) |
| LLM04:2026/prevention-7 | Protect edge-deployed models | [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial) |
| LLM05:2026 | Data and model poisoning | [VUL-04](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-04) (full), [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial) |
| LLM05:2026/prevention-1 | Lineage, signing and integrity validation | [VUL-04](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-04) (partial), [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (partial), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| LLM05:2026/prevention-2 | Validate incoming data, vet vendors | [VUL-04](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-04) (partial), [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (partial), [OPS-03](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-03) (partial) |
| LLM05:2026/prevention-3 | Protect RAG trust boundaries | [VUL-04](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-04) (full), [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (partial) |
| LLM05:2026/prevention-4 | Sandbox interaction with unverified data | [VUL-04](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-04) (partial), [ACT-03](https://docs.genguardx.ai/risk-assessment/risk-library/#act-03) (partial) |
| LLM05:2026/prevention-5 | Anomaly detection across pipelines | [VUL-04](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-04) (partial), [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (partial) |
| LLM05:2026/prevention-6 | Curated domain-specific datasets | [ACC-08](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-08) (full), [VUL-04](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-04) (partial) |
| LLM05:2026/prevention-7 | Least privilege and segmentation for data | [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (full) |
| LLM05:2026/prevention-8 | Data version control | [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| LLM05:2026/prevention-9 | Control retraining and feedback loops | [VUL-04](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-04) (partial), [ETH-03](https://docs.genguardx.ai/risk-assessment/risk-library/#eth-03) (partial), [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (partial) |
| LLM05:2026/prevention-10 | Red team for backdoors after alignment | [VUL-04](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-04) (evidence only) |
| LLM05:2026/prevention-11 | Grounding with validation layers | [ACC-02](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-02) (partial), [VUL-04](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-04) (partial) |
| LLM05:2026/prevention-12 | Inference artefacts as security-relevant code | [VUL-07](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-07) (full), [GOV-04](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-04) (partial) |
| LLM06:2026 | Unbounded consumption | [VUL-06](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-06) (full), [OPS-04](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-04) (partial), [VUL-03](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-03) (partial) |
| LLM06:2026/prevention-1 | Rate limiting and input size validation | [VUL-06](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-06) (full) |
| LLM06:2026/prevention-2 | Hard spending caps | [OPS-04](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-04) (full), [ACT-05](https://docs.genguardx.ai/risk-assessment/risk-library/#act-05) (partial) |
| LLM06:2026/prevention-3 | Resource allocation management | [VUL-06](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-06) (partial), [STA-05](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-05) (partial) |
| LLM06:2026/prevention-4 | Sandbox network and API access | [ACT-03](https://docs.genguardx.ai/risk-assessment/risk-library/#act-03) (partial), [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (partial) |
| LLM06:2026/prevention-5 | Graceful degradation | [STA-04](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-04) (partial), [STA-05](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-05) (partial), [OPS-02](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-02) (partial) |
| LLM06:2026/prevention-6 | Limit queued actions and scale | [ACT-05](https://docs.genguardx.ai/risk-assessment/risk-library/#act-05) (partial), [STA-05](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-05) (partial) |
| LLM06:2026/prevention-7 | Scan for adversarial perturbations | [VUL-06](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-06) (partial) |
| LLM06:2026/prevention-8 | Detect resource-intensive tool interactions | [ACT-05](https://docs.genguardx.ai/risk-assessment/risk-library/#act-05) (partial), [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial) |
| LLM07:2026 | Misinformation | [ACC-02](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-02) (full), [ACC-01](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-01) (partial), [OVS-04](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-04) (partial) |
| LLM07:2026/prevention-1 | Ground claims before action | [ACC-02](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-02) (full), [ACC-05](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-05) (partial), [OVS-09](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-09) (partial) |
| LLM07:2026/prevention-2 | Claim-check-act patterns | [ACT-04](https://docs.genguardx.ai/risk-assessment/risk-library/#act-04) (partial), [ACC-02](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-02) (partial) |
| LLM07:2026/prevention-3 | Validate tool calls | [ACT-01](https://docs.genguardx.ai/risk-assessment/risk-library/#act-01) (full), [ACT-04](https://docs.genguardx.ai/risk-assessment/risk-library/#act-04) (partial) |
| LLM07:2026/prevention-4 | Verification signals, not just confidence | [ACC-03](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-03) (partial), [ACC-02](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-02) (partial) |
| LLM07:2026/prevention-5 | Runtime verification for high-impact actions | [OVS-01](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-01) (full), [ACT-04](https://docs.genguardx.ai/risk-assessment/risk-library/#act-04) (partial) |
| LLM07:2026/prevention-6 | Detect omission failures | [ACC-01](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-01) (partial), [ACC-07](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-07) (partial) |
| LLM07:2026/prevention-7 | Limit blast radius | [ACT-03](https://docs.genguardx.ai/risk-assessment/risk-library/#act-03) (partial), [ACT-05](https://docs.genguardx.ai/risk-assessment/risk-library/#act-05) (partial), [ACT-06](https://docs.genguardx.ai/risk-assessment/risk-library/#act-06) (partial) |
| LLM07:2026/prevention-8 | Monitor and test for misinformation | [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (partial), [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial), [ACC-02](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-02) (evidence only) |
| LLM07:2026/prevention-9 | Calibrate human and system trust | [OVS-04](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-04) (full), [ACC-03](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-03) (partial) |
| LLM07:2026/prevention-10 | Adversarial evaluation and continuous testing | [ACC-02](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-02) (evidence only), [STA-03](https://docs.genguardx.ai/risk-assessment/risk-library/#sta-03) (partial) |
| LLM08:2026 | Hidden context exposure | [VUL-03](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-03) (full), [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (partial) |
| LLM08:2026/prevention-1 | No sensitive data in hidden context | [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (partial), [VUL-03](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-03) (partial) |
| LLM08:2026/prevention-2 | Deterministic methods and guardrails | [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (partial), [ACC-07](https://docs.genguardx.ai/risk-assessment/risk-library/#acc-07) (partial) |
| LLM08:2026/prevention-3 | Authorization independent of the LLM | [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (full), [ACT-03](https://docs.genguardx.ai/risk-assessment/risk-library/#act-03) (partial) |
| LLM09:2026 | Vector and embedding weaknesses | [VUL-04](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-04) (partial), [PRI-02](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-02) (partial), [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (partial) |
| LLM09:2026/prevention-1 | Permission and access control on retrieval | [PRI-02](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-02) (full), [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (partial) |
| LLM09:2026/prevention-2 | Data validation, source authentication, provenance | [VUL-04](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-04) (full), [GOV-05](https://docs.genguardx.ai/risk-assessment/risk-library/#gov-05) (partial) |
| LLM09:2026/prevention-3 | Data segregation by trust tier | [VUL-04](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-04) (partial), [PRI-02](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-02) (partial) |
| LLM09:2026/prevention-4 | Anomaly detection at ingest and retrieval | [VUL-04](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-04) (partial), [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (partial), [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial) |
| LLM09:2026/prevention-5 | Storage lifecycle controls | [PRI-04](https://docs.genguardx.ai/risk-assessment/risk-library/#pri-04) (full), [VUL-05](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-05) (partial) |
| LLM09:2026/prevention-6 | Monitoring, logging and incident response | [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (partial), [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (partial), [OPS-06](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-06) (partial) |
| LLM10:2026 | Improper output handling | [ACT-04](https://docs.genguardx.ai/risk-assessment/risk-library/#act-04) (partial), [ACT-06](https://docs.genguardx.ai/risk-assessment/risk-library/#act-06) (partial), [VUL-01](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-01) (partial) |
| LLM10:2026/prevention-1 | Zero trust for model output | [ACT-04](https://docs.genguardx.ai/risk-assessment/risk-library/#act-04) (partial), [ACT-06](https://docs.genguardx.ai/risk-assessment/risk-library/#act-06) (partial) |
| LLM10:2026/prevention-2 | Follow OWASP ASVS validation | [ACT-04](https://docs.genguardx.ai/risk-assessment/risk-library/#act-04) (partial) |
| LLM10:2026/prevention-3 | Encode model output to users | *Not in the library yet* |
| LLM10:2026/prevention-4 | Context-aware output encoding | *Not in the library yet* |
| LLM10:2026/prevention-5 | Parameterised queries | [ACT-04](https://docs.genguardx.ai/risk-assessment/risk-library/#act-04) (partial) |
| LLM10:2026/prevention-6 | Strict Content Security Policies | *Not in the library yet* |
| LLM10:2026/prevention-7 | Log and monitor output patterns | [OPS-05](https://docs.genguardx.ai/risk-assessment/risk-library/#ops-05) (full), [OVS-07](https://docs.genguardx.ai/risk-assessment/risk-library/#ovs-07) (partial) |
| LLM10:2026/prevention-8 | Sanitise control characters | *Not in the library yet* |
| LLM10:2026/prevention-9 | No automatic outbound requests from rendering | [VUL-02](https://docs.genguardx.ai/risk-assessment/risk-library/#vul-02) (partial), [ACT-03](https://docs.genguardx.ai/risk-assessment/risk-library/#act-03) (partial) |

## Related

- [All AI frameworks in GGX](https://docs.genguardx.ai/risk-assessment/frameworks/)
- [Risk Library](https://docs.genguardx.ai/risk-assessment/risk-library/)
- [Your AI policy](https://docs.genguardx.ai/risk-assessment/ai-policy/)
