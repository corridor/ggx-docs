# AI Compliance Coverage by Framework
Source: https://docs.genguardx.ai/risk-assessment/compliance-coverage/
Markdown: https://docs.genguardx.ai/risk-assessment/compliance-coverage/index.md
Description: See how far an AI agent's risk assessment covers the EU AI Act, NIST AI RMF, OWASP LLM Top 10 and other frameworks in GGX, requirement by requirement.

The **Compliance** section of a [risk assessment](https://docs.genguardx.ai/risk-assessment/)'s Summary lays each active [framework](https://docs.genguardx.ai/risk-assessment/frameworks/) over the assessment and says how much of it is documented. You do the work once, in Identify and Measure, and every framework reads it through its own structure: a control documented for *ACC-02* moves forward every requirement, in every framework, that points at it.

**Caution**

Coverage is a guide to help a review. It is not legal advice, and GGX never states that an agent complies with a law or a standard.

## The framework rows

Each framework that is switched on under **Org Settings → AI Policy** has a row with its logo, name and version, and a bar in three parts:

- **Completed** (solid): the requirement is covered.
- **To do** (grey): work is left.
- **Not applicable** (hatched): the requirement does not concern this agent.

Next to the bar are the counts, for example **31 completed · 0 to do · 68 not applicable**, the percentage complete and, when there are some, **N requirements have no control mapped yet**.

## How a requirement is counted

Each requirement of a framework is mapped to one or more controls of the [Risk Library](https://docs.genguardx.ai/risk-assessment/risk-library/). Its status is the first rule that holds:

| Status | Rule |
|--------|------|
| **No control mapped** | No control is mapped to the requirement yet. It is a gap of the library, not work for you, and is left out of the numbers. |
| **Not applicable** | None of its mapped controls applies to this agent: Identify left them all out. |
| **Completed** | Every mapped control that applies has a text in Measure. |
| **To do** | At least one mapped control that applies has no text yet. |

A control that does not apply neither completes nor blocks a requirement, and a text written on it does not count. The **percentage** is completed divided by completed plus to do. Nothing is stored: coverage is computed each time you open the page, from the current answers and texts.

**Note: Read the whole line**

A framework can read **100% complete** while many of its requirements are not applicable or not yet mapped. Look at all the counts, not only the percentage, before you rely on it.

## Details

Click **Details** next to a framework to see its requirements one by one, grouped as **To do**, **Completed** and **Not applicable** (folded).

*Figure: Compliance details for the EU AI Act: the definitions of Completed, To do and Not applicable, then the completed requirements, each with its mapped controls; controls that do not apply are struck through*

Under each requirement, chips show the controls mapped to it. A struck-through chip is a control that does not apply to this agent. Click a chip to open that control's text in Measure, or Identify when the control is left out.

## What is and is not in the view

- Only the built-in frameworks are listed. [Your organization's own policy](https://docs.genguardx.ai/risk-assessment/ai-policy/) is mapped by passages, not requirements, so it has no row; its passages show on the controls they point at.
- Controls that an organization admin added are not mapped by any built-in framework, so they do not change the coverage.
- Controls turned off for the organization count as not applicable.

## Related

- [AI frameworks in GGX](https://docs.genguardx.ai/risk-assessment/frameworks/), with the full mapping of each one
- [Measure and document](https://docs.genguardx.ai/risk-assessment/measure/)
