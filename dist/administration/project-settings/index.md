# Project Settings
Source: https://docs.genguardx.ai/administration/project-settings/
Markdown: https://docs.genguardx.ai/administration/project-settings/index.md
Description: Control who can open a project, override the organization's integrations for one project, and set project environment variables and the default job timeout.

**Project Settings** holds the settings that apply to one project only. Open the project, then click **Project Settings** under **Manage Project** at the bottom of the sidebar. The menu on the left has five pages:

| Page | What it controls |
|------|------------------|
| **Project Members** | Who can open the project, and with which project roles. See [below](#project-members). |
| **Project Roles** | The roles you hand out on Project Members. Projects start with **Manage**, **Read** and **Write**. See [Access management](https://docs.genguardx.ai/register-and-refine/collaboration/#access-management). |
| **Integrations** | The providers this project uses, inherited from the organization or overridden for this project. See [below](#integrations). |
| **Python packages** | Extra Python packages for the code this project runs. See [Python packages](https://docs.genguardx.ai/administration/python-packages/). |
| **Advanced** | Project environment variables and the default execution timeout. See [below](#advanced). |

Settings here apply only to this project. Organization-wide access is managed in **Org Settings**: see [Users and Teams](https://docs.genguardx.ai/administration/users-and-teams/) and [Organization permissions](https://docs.genguardx.ai/administration/permissions/).

## Project Members

*Figure: Project Settings → Project Members: General access set to Restricted, and empty Direct Access and Team Access lists with Add User and Add Team buttons*

The page has four sections.

| Section | What it shows |
|---------|---------------|
| **General access** | Who can open the project without being added. **Restricted** means only the users and teams listed below can open it. The other option, and access requests, are described in [How GGX is organized](https://docs.genguardx.ai/getting-started/#how-access-works). |
| **Direct Access** | Users added to this project one by one, with their project roles. Click **Add User** to add someone. Search by user name, email or role. |
| **Team Access** | Teams added to this project, with their project roles. Every member of the team gets those roles. Click **Add Team** to add one. Search by team name, member or role. |
| **Organization Access** | Users who can open every project through an organization-wide permission, such as **All Project Manage**, **All Project Read** or **All Project Write**. You cannot change these here: they come from [Organization permissions](https://docs.genguardx.ai/administration/permissions/). |

A user's access to the project is the sum of everything that applies to them: their direct roles, the roles of their teams, and their organization permissions.

**Tip**

Prefer **Team Access** for groups of people who do the same job, such as the nurses who test in a feedback portal. When someone joins or leaves the team, their access to the project follows without changes here.

## Integrations

*Figure: Project Settings → Integrations: providers grouped under Cloud providers, LLM providers and LLM gateways, each with a status of Inherited or Not set up and a Configure link*

**Project Integrations** lists every provider the platform supports, grouped by category (for example **Cloud providers**, **LLM providers** and **LLM gateways**). Each provider uses the organization's settings unless this project overrides them with its own credentials.

Each row shows a status:

| Status | Meaning |
|--------|---------|
| **Inherited** | The provider is set up in **Org Settings**, and this project uses those settings. |
| **Not set up** | Neither the organization nor this project has set up the provider. |

Click **Configure** on a row to enter credentials for this project only. Use this when a project must bill to its own account, or use a key the rest of the organization must not use. To set up a provider for every project, use [Org Settings integrations](https://docs.genguardx.ai/integrations/) instead.

To find a provider, type in **Search providers**, pick a category in **All categories**, or switch from **All** to **Connected** to see only the providers this project can use.

## Advanced

*Figure: Project Settings → Advanced: the Environment variables editor and the Default execution timeout field, each with its own Save button*

### Environment variables

Paste `.env` contents with one `NAME=value` per line, then click **Save**. Comments and quoted values are supported, and values are used literally.

- The variables are given to the code this project runs.
- A variable here overrides an organization variable with the same name. The line under the editor says whether any variable does, for example "No variable here overrides an Organization variable."
- Anyone who can run code in this project can read these values. Do not put secrets here that those people must not see.

### Default execution timeout

The maximum number of hours a job of this project may run before it is stopped, when the person who runs it chooses no limit. Leave it empty to use the organization's default. The line under the field shows the limit that applies, for example "Jobs of this project get 20 hours (the built-in limit of the platform)." Click **Save** to apply a change.

A job can still set its own time limit when it is started. See [Simulation](https://docs.genguardx.ai/evaluate-and-approve/simulation/).

## Related

- [How GGX is organized](https://docs.genguardx.ai/getting-started/): projects, access and roles
- [Collaboration](https://docs.genguardx.ai/register-and-refine/collaboration/): sharing, access requests and project roles
- [Python packages](https://docs.genguardx.ai/administration/python-packages/)
- [Advanced Settings](https://docs.genguardx.ai/administration/platform-settings/): the organization-wide limits and defaults
