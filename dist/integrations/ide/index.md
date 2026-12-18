# IDE providers
Source: https://docs.genguardx.ai/integrations/ide/
Markdown: https://docs.genguardx.ai/integrations/ide/index.md
Description: Open JupyterHub, Google Colab, Visual Studio Code or GitHub Codespaces from GGX, and see which of them you configure yourself.

IDE providers give users a development environment to open from GGX. They are listed in **Org Settings → Integrations** under **IDE/Notebook Integrations**.

*Figure: Org Settings Integrations page filtered to IDE/Notebook Integrations, listing JupyterHub (Connected), Google Colab, Visual Studio Code and GitHub Codespaces with a Configure link each*

| Integration | What it does | Who sets it up |
| --- | --- | --- |
| [JupyterHub](https://docs.genguardx.ai/integrations/ide/jupyterhub/) | Managed Jupyter notebooks on your own JupyterHub. | An organization administrator, in **Org Settings → Integrations**. |
| [Google Colab](https://docs.genguardx.ai/integrations/ide/google-colab/) | Work with notebooks on Google Colab. | The GGX Team. |
| [Visual Studio Code](https://docs.genguardx.ai/integrations/ide/visual-studio-code/) | Browser-based VS Code development environment. | The GGX Team. |
| [GitHub Codespaces](https://docs.genguardx.ai/integrations/ide/github-codespaces/) | Codespaces hosted on GitHub. | The GGX Team. |

## How users open an IDE

Once an IDE is configured for the organization, its name appears under **IDEs** in the profile menu. Selecting it opens the configured URL in a new browser tab. Which user details are added to that URL depends on the query parameters saved with the integration. See [JupyterHub](https://docs.genguardx.ai/integrations/ide/jupyterhub/) for the list.

## Notes

- Only JupyterHub opens a configuration dialog. For the other three, selecting **Configure** shows the message "Not available - contact the GGX Team to configure this".
