# AI Regulations and Frameworks for AI Agents
Source: https://docs.genguardx.ai/risk-assessment/frameworks/
Markdown: https://docs.genguardx.ai/risk-assessment/frameworks/index.md
Description: The AI regulations and standards built into GGX, including the EU AI Act, NIST AI RMF, NIST AI 600-1 and OWASP LLM Top 10, each mapped to 71 risk controls for AI agents.

GGX comes with the main AI regulations, standards and supervisory guidance built in. Each one is mapped to the [Risk Library](https://docs.genguardx.ai/risk-assessment/risk-library/), so a single [risk assessment](https://docs.genguardx.ai/risk-assessment/) of an agent shows its coverage of every framework at once: document a control once, and every requirement that points at it moves forward.

A framework is an **overlay**, never the scope of an assessment. Which controls an agent needs comes from [Identify](https://docs.genguardx.ai/risk-assessment/identify/); the frameworks only read that work through their own structure.

**Caution**

The mappings and the coverage are a guide to help a review. They are not legal advice, and GGX never states that an agent complies with a law or a standard.

## Built-in frameworks

| Framework | Issuer | Binding force | Requirements | Mapped | Controls used |
|-----------|--------|---------------|--------------|--------|---------------|
| [EU AI Act](https://docs.genguardx.ai/risk-assessment/frameworks/eu-ai-act/) | European Union | Law | 169 | 116 | 47 |
| [NIST AI RMF](https://docs.genguardx.ai/risk-assessment/frameworks/nist-ai-rmf/) | National Institute of Standards and Technology | Voluntary | 79 | 67 | 44 |
| [NIST AI 600-1](https://docs.genguardx.ai/risk-assessment/frameworks/nist-ai-600-1/) | National Institute of Standards and Technology | Voluntary | 224 | 192 | 46 |
| [OWASP LLM Top 10](https://docs.genguardx.ai/risk-assessment/frameworks/owasp-llm-top-10/) | OWASP GenAI Security Project | Awareness list | 104 | 99 | 40 |
| [OCC SI Framework](https://docs.genguardx.ai/risk-assessment/frameworks/occ-si-framework/) | Office of the Comptroller of the Currency | Supervisory guidance for examiners | 96 | 87 | 50 |
| [MAS AI Risk Management](https://docs.genguardx.ai/risk-assessment/frameworks/mas-ai-risk-management/) | Monetary Authority of Singapore | Supervisory guidelines | 101 | 86 | 43 |
| [CBUAE AI Consumer Protection](https://docs.genguardx.ai/risk-assessment/frameworks/cbuae-ai-consumer-protection/) | Central Bank of the UAE | Supervisory guidance | 39 | 34 | 35 |

**Requirements** is the number of requirements in GGX's mapping of the framework, **Mapped** those that point at one or more controls, and **Controls used** how many of the 71 controls the framework uses.

## Turn frameworks on

Frameworks are switched on, off and made the default under **Org Settings → AI Policy**, which also holds your organization's own policy. See [Your AI policy](https://docs.genguardx.ai/risk-assessment/ai-policy/). Only the frameworks that are on appear in an assessment's Compliance section.

## How a mapping is made

- Each requirement is quoted from the official text, with its page, and linked to one to four controls.
- Each link has a strength: **full**, **partial** or **evidence only** (see [Mapping strength](https://docs.genguardx.ai/risk-assessment/risk-library/#mapping-strength)).
- A requirement with no control is marked **out of scope** (a duty of the organization, not of one agent) or **not in the library yet** (a gap that GGX will close).
- In the app, **View in document** on a requirement opens the source text at the right page.

GenGuardX maintains the built-in mappings; they cannot be edited. To map your own policy, see [Map passages to controls](https://docs.genguardx.ai/risk-assessment/ai-policy/#map-passages-to-controls).
