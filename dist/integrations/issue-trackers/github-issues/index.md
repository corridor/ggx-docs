# GitHub Issues
Source: https://docs.genguardx.ai/integrations/issue-trackers/github-issues/
Markdown: https://docs.genguardx.ai/integrations/issue-trackers/github-issues/index.md
Description: Create and link GitHub issues from GGX issues and keep their status in sync, using the GitHub connection you already use for Code Repos.

[GitHub Issues](https://docs.github.com/en/issues) is GitHub's issue tracker. GGX uses it to turn issues found in annotation queues and feedback portals into GitHub issues.

## What it does in GGX

- Create a GitHub issue from a GGX issue (Issues Found) in a repository you pick.
- Link an existing GitHub issue by number or URL.
- Show each linked issue's status in GGX and refresh it in the background and on demand.
- GitHub has two states, open and closed, so GGX shows the state GitHub reports and maps closed issues to a resolved outcome.

## How to connect

GitHub Issues needs no connection of its own. It uses the GitHub connection that each person already makes for Code Repos. See [GitHub](https://docs.genguardx.ai/integrations/source-control/github/). The GenGuardX GitHub App must be allowed **Issues (read and write)** on the repositories you use; reconnect GitHub if GitHub asks for more access.

## Notes

- GitHub issue types belong to the organization and are not chosen in GGX.
- GitHub Enterprise Server works the same way. It appears as **GitHub Enterprise Issues** and uses the GitHub Enterprise Server connection that each person makes for Code Repos. Link an issue by `owner/repo#123` or by its URL on your server.
