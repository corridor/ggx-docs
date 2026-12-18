# Issue trackers
Source: https://docs.genguardx.ai/integrations/issue-trackers/
Markdown: https://docs.genguardx.ai/integrations/issue-trackers/index.md
Description: Create and link tickets in Jira Cloud, GitHub, GitLab, Linear, Azure Boards, ServiceNow, Notion, and others from issues found in GGX.

When review finds a problem, GGX can turn the issue into a ticket in your tracker, link existing tickets, and keep each ticket's status visible next to the issue. Configure a tracker in **Org Settings → Integrations → Issue trackers**. To post issues into a chat channel instead, see [Issue channels](https://docs.genguardx.ai/integrations/issue-channels/).

*Figure: Org Settings Integrations page filtered to Issue Trackers, listing Jira Cloud, Linear, ClickUp, Azure Boards, GitLab, monday dev, Trello, Rally, Asana, ServiceNow, Notion and more, each with a Not connected status and a Configure link*

## How people connect

Each tracker uses one of three connection styles:

- **Sign-in (OAuth).** An administrator saves the tracker's app credentials once, and each person signs in from **My Account → Integrations**. Tickets are created as that person. The setup dialog shows the callback URL and scopes to copy into the tracker.
- **Personal token.** Each person pastes their own API key or token. A personal token acts as its owner and is recorded in the tracker under that person.
- **Organization connection.** An administrator connects once, and nobody connects individually (Notion and Smartsheet).

Where a tracker offers sign-in and a personal token (Linear, ClickUp, GitLab, monday dev, Asana), sign-in is the default and personal tokens are off until an administrator ticks **Let people connect with a personal API token**. For Rally, ProdPad, ProductPlan, and Hive, which have only tokens, nobody can connect until that box is ticked.

GGX matches a ticket's status to its own issue statuses (Needs triage, Open, Resolved, Won't fix, Duplicate) by name. Each page says how the tracker's states are read.

| Integration | Connection | What it does |
| --- | --- | --- |
| [Jira Cloud](https://docs.genguardx.ai/integrations/issue-trackers/jira-cloud/) | Sign-in | Create and link Jira tickets with an Atlassian sign-in. |
| [GitHub Issues](https://docs.genguardx.ai/integrations/issue-trackers/github-issues/) | GitHub connection | Create and link GitHub issues, including GitHub Enterprise Server, using the connection for Code Repos. |
| [GitLab Issues](https://docs.genguardx.ai/integrations/issue-trackers/gitlab-issues/) | Sign-in or token | Create and link GitLab issues on gitlab.com or a self-managed server. |
| [Linear](https://docs.genguardx.ai/integrations/issue-trackers/linear/) | Sign-in or token | Create and link Linear issues in a team. Listed in the [Linear integration directory](https://linear.app/integrations/genguardx). |
| [ClickUp](https://docs.genguardx.ai/integrations/issue-trackers/clickup/) | Sign-in or token | Create and link ClickUp tasks in a List. |
| [monday dev](https://docs.genguardx.ai/integrations/issue-trackers/monday-dev/) | Sign-in or token | Create and link items on a monday dev board. |
| [Asana](https://docs.genguardx.ai/integrations/issue-trackers/asana/) | Sign-in or token | Create and link Asana tasks in a project. Listed in the [Asana App Directory](https://asana.com/apps/genguardx). |
| [Azure Boards](https://docs.genguardx.ai/integrations/issue-trackers/azure-boards/) | Token | Create and link work items with a personal access token. |
| [Rally](https://docs.genguardx.ai/integrations/issue-trackers/rally/) | Token (admin allows) | Create and link defects, user stories, and tasks. |
| [Trello](https://docs.genguardx.ai/integrations/issue-trackers/trello/) | Token | Create and link cards in a board and list. |
| [ServiceNow](https://docs.genguardx.ai/integrations/issue-trackers/servicenow/) | Sign-in | Create and link incidents and other table records. |
| [Basecamp](https://docs.genguardx.ai/integrations/issue-trackers/basecamp/) | Sign-in | Create and link to-dos in a to-do list. |
| [Zoho Sprints](https://docs.genguardx.ai/integrations/issue-trackers/zoho-sprints/) | Sign-in | Create and link items in a project backlog. |
| [Perforce Helix ALM](https://docs.genguardx.ai/integrations/issue-trackers/helix-alm/) | Token | Create and link issues on your own Helix ALM server. |
| [Aha!](https://docs.genguardx.ai/integrations/issue-trackers/aha/) | Token | Create and link ideas with an API key. |
| [ProdPad](https://docs.genguardx.ai/integrations/issue-trackers/prodpad/) | Token (admin allows) | Create and link ideas with an API key. |
| [ProductPlan](https://docs.genguardx.ai/integrations/issue-trackers/productplan/) | Token (admin allows) | Send issues as Discovery ideas with an API token. |
| [Hive](https://docs.genguardx.ai/integrations/issue-trackers/hive/) | Token (admin allows) | Create and link actions with an API key. |
| [Notion](https://docs.genguardx.ai/integrations/issue-trackers/notion/) | Organization | Create and link pages as rows of a database. |
| [Smartsheet](https://docs.genguardx.ai/integrations/issue-trackers/smartsheet/) | Organization | Create and link rows of a sheet. |
