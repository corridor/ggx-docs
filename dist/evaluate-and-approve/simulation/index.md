# Simulation
Source: https://docs.genguardx.ai/evaluate-and-approve/simulation/
Markdown: https://docs.genguardx.ai/evaluate-and-approve/simulation/index.md
Description: Run GGX simulation jobs on datasets to evaluate objects, generate reports, inspect metrics, validate evaluators, and compare results before approval.

A **Simulation** is the most common type of evaluation. It runs a registered object (an agent, model, RAG or prompt) on a dataset and computes one or more reports on its output.

A simulation job holds:

- **Current object:** the object being tested, at the version you open it from.
- **Evaluations:** one or more reports to compute, each with its own data source and type.
- **Data source:** the registered tables, or uploaded data, that the object runs on.
- **Metric thresholds:** optional lower and upper limits for each metric of a report, which colour the results green or red.

## How to run a Simulation

1. Open the object under **Data & AI Assets** (for example **Agents**) and click **Run → Simulation**.
2. In **Evaluation #1**, pick the report in **Select a report to run**.
3. Choose the **Evaluation Type**:
    - **Single Turn**: you provide one input per row of the data.
    - **Multi Turn**: a tester agent holds a full conversation with the agent. Each row is one test case. Include `context` for the agent's starting state and `scenario` for the tester's objective. Optionally include `reference_conversation` when the tester should follow an existing example conversation. Then configure the model that acts as the tester and describe the user it should impersonate.
4. Choose the **Data Source**:
    - **Use Registered Tables**: pick one or more registered tables under **Input Tables**.
    - **Upload Custom Data**: provide your own data for this evaluation.

    The form lists the columns the data must contain, for example `user_message`, `context` and `history` for a single-turn chat agent, or `context`, `scenario` and `reference_conversation` for multi turn. Optional columns are shown lighter.
5. Click **Add Additional Evaluation** to run more reports in the same job. If several evaluations use the same agent and data, they can share one run: see [Reuse the output of another evaluation](https://docs.genguardx.ai/evaluate-and-approve/rerun-reports/#reuse-the-output-of-another-evaluation).
6. Under **Details**, rename the job if you like and add a **Description** of what it checks, on which data and why. Click **Fill with Corra** to have Corra write both.
7. Check the line at the bottom of **Details**, for example "Runs **4** records at a time, and stops if it exceeds the time limit of **20 hours**". Click a value to change it:
    - **Records at a time**: from 1 to 8. More is faster but needs more resources.
    - **Time limit, in hours**: a job still running after this many hours is stopped. Leave it empty for the default, which comes from the project's [default execution timeout](https://docs.genguardx.ai/administration/project-settings/#default-execution-timeout) or the platform's built-in limit.
8. Click **Run Job**.

*Figure: The Run Job form for a multi-turn Simulation: Evaluation #1 with its report picker, the conversation-based setup guide, the data source and required columns, then Details with the name, description and the records-at-a-time and time-limit line*

A submitted job starts in the **NEW** status and moves through **COMPILING**, **QUEUED** and **RUNNING** before it stops at **COMPLETED** or **FAILED**.

## Reading the results

The job page has a **Job Details** tab, a **Job Results** tab and one tab for each report. **Job Details** shows the status, the compile, queue and run times, and the full configuration of every evaluation, so anyone can see exactly what was run and on which data.

*Figure: Job Details tab of a completed simulation: its status, compile, queue and run times, and the first evaluation with its report and metric thresholds*

Each report tab is a dashboard of figures. Figures can carry a target line and a drill-down button that lists the rows behind a number.

*Figure: A report tab of a completed simulation: accuracy by topic against an 88% target, with the one topic below target in red*

From the job page you can:

- **Rerun** the job with the same configuration, for example on a new version of the object. To run only the reports again on the existing output, or one report as a new attempt, see [Rerun reports and attempts](https://docs.genguardx.ai/evaluate-and-approve/rerun-reports/).
- **Hillclimb**: change prompts, models or the Code Repo branch and compare against this job. See [Hillclimb](https://docs.genguardx.ai/evaluate-and-approve/comparison/#hillclimb-change-an-agent-and-compare).
- **Compare with other Simulation** (in the **⋮** menu): open this job side by side with another run.
- Pin the job so that it stays at the top of the **Evaluations** page and the object's **Jobs** tab.

All simulation jobs are recorded on the platform, listed under **Human Integrated Testing → Evaluations → Batch** and on the object's **Jobs** tab, and can be exported as part of the automated documentation.

> **Note:** Reports and dashboards can be customized for simulation tasks. See [Reporting](https://docs.genguardx.ai/evaluate-and-approve/reporting/).

## Validating an evaluator

Simulation is also how you check that an *evaluator* can be trusted. An LLM-as-a-judge is itself a registered model, so you can run it over a **ground-truth dataset** and compare its verdicts against the known answers — computing classification metrics just as you would for any model. The same applies to a whole report: run it on labelled data with expected outputs and confirm the numbers and visuals come out as intended before relying on it in monitoring. These runs can then be attached to the object's [Approval Workflow](https://docs.genguardx.ai/evaluate-and-approve/approval-workflows/) as validation evidence.
