# Shadow AI discovery
Source: https://docs.genguardx.ai/integrations/shadow-ai-discovery/
Markdown: https://docs.genguardx.ai/integrations/shadow-ai-discovery/index.md
Description: Find the AI agents built across your AWS, Azure, Google Cloud, Copilot Studio and Vapi accounts, and register them in GGX so they can be tested and governed.

Teams build agents in many places: a Bedrock agent in one AWS region, a Copilot Studio agent in a Power Platform environment, a Dialogflow CX agent in a Google Cloud project nobody else knows about. Shadow AI discovery searches the cloud accounts you have already connected to GGX, lists every agent it finds, and lets you register any of them in GGX with one click. A registered agent can then be tested, evaluated, approved and monitored like any other agent.

Discovery is **read-only**. It uses the login of an integration you set up in **Org Settings → Integrations**, never changes anything in the cloud account, and stores no credentials of its own.

## How it works

1. **Connect a source.** Set up the cloud integration in **Org Settings → Integrations** (or in a project's own settings). The [sources](#sources) table names the integration each one uses and the [permissions](#permissions) it needs.

2. **Open the agent picker.** In a project, create an agent and choose the input type **External Agent**. The picker shows each cloud (AWS, Google Cloud, Azure) and the agent platforms. Opening a cloud shows the agents found by its last search; the first visit starts one.

3. **Review what was found.** Agents are grouped by service, each card showing its name, region or location, and status. Anything the search could not read is listed under **Not checked**, with the reason.

4. **Register an agent.** Choose an agent and GGX fills in the agent form: a Chat agent with run logic that talks to the agent where it runs. Save it, and the agent is in your inventory, ready for [simulations](https://docs.genguardx.ai/evaluate-and-approve/simulation/), [human testing](https://docs.genguardx.ai/evaluate-and-approve/human-testing/) and [approval workflows](https://docs.genguardx.ai/evaluate-and-approve/approval-workflows/).

## Sources

| Source | Integration it uses | What is found | Searched across |
| --- | --- | --- | --- |
| **AWS** | Amazon AWS (or the Amazon Bedrock login if there is none) | Amazon Connect contact flows and AI agents, Amazon Lex V2 bots, Bedrock Agents, Bedrock AgentCore runtimes, Amazon Q Business applications | Every enabled region of the account |
| **Azure** | Microsoft Azure | Azure Bot Service bots, Microsoft Foundry projects and the agents inside them | The connected subscription |
| **Microsoft Copilot Studio** | Microsoft Azure (same Entra login; no subscription needed) | Copilot Studio agents | Every Power Platform environment the login can see |
| **Google Cloud** | Google Cloud (Dialogflow CX) | Dialogflow CX agents, Vertex AI Agent Engine reasoning engines | Every location of every active project the login can list |
| **Vapi** | Vapi AI | Assistants and squads | The connected Vapi account |

Agents in code are found a different way: when you connect a Git repository, GGX finds the agents defined in its code. See [How GGX reads agent code](https://docs.genguardx.ai/developers/code-repo-agents/).

## What you can register

Most discovered agents can be registered and chatted with directly. A few need a step first, and the picker says why on the card.

| Agent | Can be registered | Note |
| --- | --- | --- |
| Amazon Connect flow, Connect AI agent | Yes | |
| Amazon Lex bot, Bedrock agent | Yes | Chats with the test alias (the working draft) |
| Bedrock AgentCore runtime | Yes | |
| Amazon Q Business application | No | Its chat only answers a person signed in with IAM Identity Center |
| Azure Bot Service bot | Yes | Its Direct Line channel must be on |
| Microsoft Foundry agent | Yes | The project itself is listed but not registered |
| Copilot Studio agent | Yes | Must be published with **No authentication**, and its web channel secret saved in the project's environment variables. The picker walks you through each step |
| Dialogflow CX agent, Agent Engine | Yes | |
| Vapi assistant or squad | Yes | |

Each registered cloud agent also shows **What is this agent made of?**: its prompts, model, guardrail, tools, knowledge bases and the path a conversation takes, read live from the cloud each time you open it. Missing safeguards, such as an agent with no guardrail or a Copilot Studio agent open to anonymous users, are flagged.

## Searches

Searching every region or project of an account can take a while, so the search runs on the server, not in your browser. Close the picker and it keeps going.

- **Progress.** While a search runs, the list fills in as each region or project finishes ("Still searching… 12 of 17 regions"). **Stop** ends it and keeps what was found so far.
- **Last result.** The picker shows the last list immediately, with "Discovery ran last at …". **Refresh** searches the whole account again; the refresh icon on a service searches only that service.
- **Not checked.** A region, project or environment the search could not read (a missing permission, a timeout, an API not enabled) is listed with its reason, never dropped. **Retry these** searches only those again.
- **Scope.** Results are kept per project and cloud. Anyone who can read the project can view, refresh or stop its search.

## Permissions

Discovery only needs read access. Registering an agent so GGX can chat with it needs a little more, as noted below. A missing permission is named in the picker's warning, for example `the connected login is missing the connect:ListInstances permission`.

### AWS

Give the login read access to the agent services:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "sts:GetCallerIdentity",
        "connect:ListInstances", "connect:DescribeInstance", "connect:ListContactFlows",
        "connect:DescribeContactFlow", "connect:ListIntegrationAssociations",
        "wisdom:ListAIAgents", "wisdom:GetAIAgent", "wisdom:GetAIPrompt", "wisdom:GetAIGuardrail",
        "lex:ListBots", "lex:DescribeBot", "lex:ListBotLocales", "lex:ListIntents", "lex:ListSlots",
        "bedrock:ListAgents", "bedrock:GetAgent", "bedrock:ListAgentActionGroups", "bedrock:ListAgentKnowledgeBases",
        "bedrock-agentcore:ListAgentRuntimes", "bedrock-agentcore:GetAgentRuntime",
        "qbusiness:ListApplications"
      ],
      "Resource": "*"
    }
  ]
}
```

Add `ec2:DescribeRegions` to search only the account's enabled regions; without it, a fixed list of common regions is searched. To chat with registered agents, add `connect:StartChatContact` and `connectparticipant:*` for Connect flows, `wisdom:CreateSession`, `wisdom:SendMessage` and `wisdom:GetNextMessage` for Connect AI agents, `lex:RecognizeText`, `bedrock:InvokeAgent`, and `bedrock-agentcore:InvokeAgentRuntime`.

### Azure

- The **Reader** role on the subscription lists bots and Foundry projects.
- The **Azure AI User** role on each AI Services account lists the agents inside its projects. Without it, the projects are still listed and one warning names the accounts.
- To chat with a Bot Service bot, the login needs `Microsoft.BotService/botServices/channels/listChannelWithKeys/action` (included in **Contributor**, not in Reader).

### Microsoft Copilot Studio

For an app login, add it as an **application user** in each Power Platform environment that has agents (Power Platform admin center → the environment → **Settings → Users + permissions → Application users**). Give it a role with organization-wide Read on the `bot` and `botcomponent` tables. A person's login (`az login`) uses that person's own roles.

### Google Cloud

- **Dialogflow API Reader** to list and describe Dialogflow CX agents, and **Dialogflow API Client** to chat with them.
- **Vertex AI Viewer** to list Agent Engine reasoning engines, and **Vertex AI User** to query them.
- The APIs must be enabled in each project. To search projects beyond the integration's own, the login must be able to list projects.

## What's stored

- The **last list of agents** found, per project and cloud, with when the search ran and what was not checked. Each search replaces it.
- Never credentials, prompts or conversation content from the source. Secrets such as a Bot Service Direct Line key are read when needed and not kept.
- An agent's structure (**What is this agent made of?**) is read live each time and not stored.

## Limits

- **One account per integration.** AWS reads only the account of the login, not the other accounts of an AWS Organization; Azure reads one subscription. Connect each account you want searched.
- **Opt-in AWS regions** the account has not enabled are not searched.
- **Registration is a snapshot.** If an agent changes in the cloud, its registered run logic does not change. The structure view is always current.
- **Copilot Studio secrets are copied by hand**, one per agent, because no Microsoft API returns them.

## FAQ

<details>
<summary>Does discovery change anything in my cloud accounts?</summary>

No. Every call it makes is a read. Registering an agent only creates the agent in GGX.

</details>

<details>
<summary>Does it read prompts or conversations?</summary>

It lists agents and, when you open an agent's structure, reads its configuration (such as its instructions and model) from the cloud without storing it. It never reads past conversations.

</details>

<details>
<summary>Why does an agent I know about not appear?</summary>

Check **Not checked** in the picker. The usual causes are a missing permission, an API not enabled in the project, an agent in a different account or subscription than the one connected, or an AWS opt-in region.

</details>
