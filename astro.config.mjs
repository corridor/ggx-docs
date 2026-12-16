// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import sitemap from "@astrojs/sitemap";
import starlightImageZoom from "starlight-image-zoom";
import starlightSidebarTopics from "starlight-sidebar-topics";
import { llmsIntegration } from "./src/integrations/llms.mjs";
import { gitLastModified } from "./src/integrations/sitemap-lastmod.mjs";
import { stripExcalidrawScene } from "./src/integrations/strip-excalidraw.mjs";
import { redirects } from "./src/redirects.mjs";

// Base path defaults to '/' for local dev, published docs, and the Python/Flask offline package.
const base = process.env.DOCS_BASE ?? "/";

const lastModified = gitLastModified();
const basePath = base.replace(/\/?$/, "/");

const GA_ID = "G-SMFMDV1JW7";

// The "Ask GGX" docs assistant calls the website's chat API. Deployed docs call
// https://genguardx.ai/api/chat directly; in dev the browser calls /api/chat on the docs server
// and Vite forwards it here. Defaults to the website API run locally (`pnpm api` in the websites
// repo); set GGX_CHAT_API_ORIGIN=https://genguardx.ai to use production instead.
const chatApiOrigin = process.env.GGX_CHAT_API_ORIGIN ?? "http://127.0.0.1:8000";

export default defineConfig({
  site: "https://docs.genguardx.ai",
  base,
  // Old page addresses that still rank or are linked; see src/redirects.mjs.
  redirects,
  outDir: "./dist",
  // Astro 6.4.x was causing issues with the table rendering.
  // REF: https://github.com/withastro/starlight/issues/3934
  // REF: https://github.com/withastro/astro/issues/16971
  markdown: {
    gfm: true,
  },
  vite: {
    server: {
      proxy: {
        "/api/chat": { target: chatApiOrigin, changeOrigin: true },
      },
    },
  },
  integrations: [
    llmsIntegration({ site: "https://docs.genguardx.ai", base }),
    stripExcalidrawScene(),
    // Registered explicitly (Starlight would otherwise add a default one) to emit <lastmod>.
    sitemap({
      serialize(item) {
        const route = `/${new URL(item.url).pathname.slice(basePath.length)}`;
        const lastmod = lastModified.get(route);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
    starlight({
      title: "GenGuardX Docs",
      logo: {
        light: "./src/assets/ggx-black.svg",
        dark: "./src/assets/ggx-white.svg",
        alt: "GenGuardX",
        // The logo already carries the brand; keep the title for <title> and og:site_name only.
        replacesTitle: true,
      },
      favicon: "/favicon.ico",
      customCss: [
        "@fontsource/dm-sans/400.css",
        "@fontsource/dm-sans/500.css",
        "@fontsource/dm-sans/600.css",
        "@fontsource/dm-sans/700.css",
        "@fontsource/dm-mono/400.css",
        "@fontsource/dm-mono/500.css",
        "./src/styles/custom.css",
      ],
      lastUpdated: true,
      // Takes "Last updated" from git author dates (see src/route-data.ts).
      routeMiddleware: "./src/route-data.ts",
      editLink: {
        baseUrl: "https://github.com/corridor/ggx-docs/edit/main/",
      },
      components: {
        Head: "./src/components/Head.astro",
        Header: "./src/components/Header.astro",
        PageTitle: "./src/components/PageTitle.astro",
        Footer: "./src/components/Footer.astro",
        SocialIcons: "./src/components/SocialIcons.astro",
      },
      expressiveCode: {
        themes: ["github-dark-default", "github-light-default"],
        useStarlightUiThemeColors: true,
        styleOverrides: {
          borderRadius: "0.625rem",
          borderColor: "var(--sl-color-gray-5)",
          codeBackground: "var(--ggx-surface)",
          codeFontSize: "0.875rem",
          codeLineHeight: "1.7",
          frames: {
            shadowColor: "transparent",
            editorActiveTabIndicatorTopColor: "transparent",
            editorActiveTabIndicatorBottomColor: "var(--sl-color-text-accent)",
            editorTabBarBackground: "var(--ggx-surface)",
            editorTabBarBorderBottomColor: "var(--sl-color-gray-5)",
            editorActiveTabBackground: "transparent",
            terminalBackground: "var(--ggx-surface)",
            terminalTitlebarBackground: "var(--ggx-surface)",
            terminalTitlebarBorderBottomColor: "var(--sl-color-gray-5)",
          },
        },
      },
      social: [
        {
          icon: "linkedin",
          label: "LinkedIn",
          href: "https://www.linkedin.com/showcase/genguardx/",
        },
        {
          icon: "youtube",
          label: "YouTube",
          href: "https://www.youtube.com/channel/UCsXWwyPmJ0efbf9vIvUQjVA",
        },
      ],
      plugins: [
        starlightImageZoom(),
        starlightSidebarTopics([
          {
            id: "getting-started",
            label: "Get Started",
            link: "/getting-started/why-genguardx/",
            icon: "open-book",
            items: [
              { label: "Home", link: "/" },
              { label: "Why GenGuardX", slug: "getting-started/why-genguardx" },
              { label: "How GGX is organized", slug: "getting-started" },
              { label: "Platform tour", slug: "getting-started/platform-tour" },
              { label: "Using the platform", slug: "getting-started/using-the-platform" },
              { label: "FAQ", slug: "faq" },
              {
                label: "Corra AI",
                items: [
                  { label: "Overview", slug: "corra" },
                  { label: "Chat and activity", slug: "corra/chat-and-activity" },
                  { label: "Write descriptions", slug: "corra/write-descriptions" },
                  { label: "Generate portal tests", slug: "corra/generate-portal-tests" },
                  { label: "Discuss issues and tweak results", slug: "corra/discuss-and-tweak" },
                  { label: "Create a project", slug: "corra/create-a-project" },
                  { label: "Corra MCP settings", slug: "corra/corra-mcp" },
                ],
              },
            ],
          },
          {
            id: "ai-inventory",
            label: "AI Inventory",
            link: "/register-and-refine/",
            icon: "add-document",
            items: [
              { label: "Overview", slug: "register-and-refine" },
              {
                label: "Discovery",
                items: [
                  { label: "Shadow AI discovery", slug: "integrations/shadow-ai-discovery" },
                ],
              },
              {
                label: "Inventory Management",
                items: [
                  {
                    label: "Overview",
                    slug: "register-and-refine/inventory-management",
                  },
                  {
                    label: "Datasets",
                    slug: "register-and-refine/inventory-management/table-registry",
                  },
                  {
                    label: "Models",
                    slug: "register-and-refine/inventory-management/model-catalog",
                  },
                  {
                    label: "Prompts",
                    slug: "register-and-refine/inventory-management/prompts",
                  },
                  {
                    label: "RAGs",
                    slug: "register-and-refine/inventory-management/rags",
                  },
                  {
                    label: "Agents",
                    slug: "register-and-refine/inventory-management/pipelines",
                  },
                  {
                    label: "Global Functions",
                    slug: "register-and-refine/inventory-management/global-functions",
                  },
                ],
              },
              {
                label: "Collaboration",
                slug: "register-and-refine/collaboration",
              },
              {
                label: "Project Templates",
                slug: "register-and-refine/project-templates",
              },
              {
                label: "Prompt Optimization",
                slug: "register-and-refine/prompt-optimization",
              },
              {
                label: "GGX Sync",
                slug: "register-and-refine/sync",
              },
              {
                label: "Asset Registration Examples",
                collapsed: true,
                items: [
                  {
                    label: "Gemini 2.0 Flash Model Registration",
                    slug: "register-and-refine/examples/model",
                  },
                  {
                    label: "Intent Classification Agent Example",
                    items: [
                      {
                        label: "Prompt Registration",
                        slug: "register-and-refine/examples/intent-classification-pipeline-registration/prompt",
                      },
                      {
                        label: "Agent Registration",
                        slug: "register-and-refine/examples/intent-classification-pipeline-registration/pipeline",
                      },
                    ],
                  },
                  {
                    label: "Language Translation Agent Example",
                    items: [
                      {
                        label: "Agent Registration",
                        slug: "register-and-refine/examples/language-translation-pipeline-registration/pipeline",
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: "evaluation",
            label: "Evaluation",
            link: "/evaluate-and-approve/",
            icon: "approve-check-circle",
            items: [
              { label: "Overview", slug: "evaluate-and-approve" },
              { label: "Simulation", slug: "evaluate-and-approve/simulation" },
              { label: "Rerun reports and attempts", slug: "evaluate-and-approve/rerun-reports" },
              { label: "Comparison", slug: "evaluate-and-approve/comparison" },
              { label: "Reporting", slug: "evaluate-and-approve/reporting" },
              { label: "LLM Judges Gallery", slug: "llm-judges" },
              {
                label: "Human Testing",
                slug: "evaluate-and-approve/human-testing",
              },
              {
                label: "Feedback Portals",
                items: [
                  { label: "Overview", slug: "evaluate-and-approve/feedback-portals" },
                  { label: "Tester guide", slug: "evaluate-and-approve/feedback-portals/tester-guide" },
                  { label: "Generate tests with Corra", slug: "evaluate-and-approve/feedback-portals/test-generation" },
                  { label: "Testing plan", slug: "evaluate-and-approve/feedback-portals/testing-plan" },
                ],
              },
              {
                label: "Get feedback from an expert",
                slug: "evaluate-and-approve/get-feedback-from-expert",
              },
            ],
          },
          {
            id: "risk-assessment",
            label: "Risk Assessment",
            link: "/risk-assessment/",
            icon: "warning",
            items: [
              { label: "Overview", slug: "risk-assessment" },
              { label: "Identify risks", slug: "risk-assessment/identify" },
              { label: "Measure and document", slug: "risk-assessment/measure" },
              { label: "Compliance coverage", slug: "risk-assessment/compliance-coverage" },
              { label: "Risk Library", slug: "risk-assessment/risk-library" },
              {
                label: "Frameworks",
                items: [
                  { label: "Overview", slug: "risk-assessment/frameworks" },
                  { label: "EU AI Act", slug: "risk-assessment/frameworks/eu-ai-act" },
                  { label: "NIST AI RMF", slug: "risk-assessment/frameworks/nist-ai-rmf" },
                  { label: "NIST AI 600-1", slug: "risk-assessment/frameworks/nist-ai-600-1" },
                  { label: "OWASP LLM Top 10", slug: "risk-assessment/frameworks/owasp-llm-top-10" },
                  { label: "OCC SI Framework", slug: "risk-assessment/frameworks/occ-si-framework" },
                  { label: "MAS AI Risk Management", slug: "risk-assessment/frameworks/mas-ai-risk-management" },
                  { label: "CBUAE AI Consumer Protection", slug: "risk-assessment/frameworks/cbuae-ai-consumer-protection" },
                ],
              },
              { label: "Your AI policy", slug: "risk-assessment/ai-policy" },
              { label: "Reports and GRC evidence", slug: "risk-assessment/reports" },
              { label: "Fill with Corra", slug: "corra/fill-risk-assessments" },
            ],
          },
          {
            id: "governance",
            label: "Governance",
            link: "/governance/",
            icon: "document",
            items: [
              { label: "Overview", slug: "governance" },
              { label: "Approval workflows", slug: "evaluate-and-approve/approval-workflows" },
              { label: "Reviewing approvals", slug: "governance/reviewing-approvals" },
              { label: "Governance oversight", slug: "deploy-and-monitor/oversight" },
              { label: "Audit trail", slug: "governance/audit-trail" },
              { label: "Version management", slug: "register-and-refine/version-management" },
              { label: "Lineage tracking", slug: "register-and-refine/lineage-tracking" },
              { label: "Document generation", slug: "evaluate-and-approve/document-generation" },
            ],
          },
          {
            id: "monitoring",
            label: "Monitoring",
            link: "/deploy-and-monitor/",
            icon: "rocket",
            items: [
              { label: "Overview", slug: "deploy-and-monitor" },
              {
                label: "Direct to Production",
                slug: "deploy-and-monitor/direct-to-production",
              },
              { label: "Performance", slug: "deploy-and-monitor/performance" },
              { label: "Deployment Platforms", slug: "deploy-and-monitor/deploy-platforms" },
              {
                label: "Annotation Queues",
                slug: "deploy-and-monitor/annotation-queues",
              },
              { label: "Ingesting Data", slug: "deploy-and-monitor/annotation-queue-ingestion" },
              { label: "Finding Issues", slug: "deploy-and-monitor/annotation-queue-issues" },
              { label: "Reports and Figures", slug: "deploy-and-monitor/annotation-queue-reports" },
              { label: "Jobs, Chats and Insights", slug: "deploy-and-monitor/deployment-jobs" },
              { label: "Types and Custom Interfaces", slug: "deploy-and-monitor/deployment-request-types" },
              { label: "Monitoring Benchmarks", slug: "technology/benchmarks/monitoring" },
            ],
          },
          {
            id: "integrations",
            label: "Integrations",
            link: "/integrations/",
            icon: "puzzle",
            items: [
              { label: "Overview", slug: "integrations" },
              { label: "Connect GGX with MCP", slug: "integrations/mcp" },
              {
                label: "Developers",
                items: [
                  { label: "Overview", slug: "developers" },
                  { label: "Python SDK reference", slug: "developers/sdk" },
                  { label: "How GGX reads agent code", slug: "developers/code-repo-agents" },
                ],
              },
              {
                label: "LLM Providers",
                items: [
                  {
                    label: "Setting up Integrations",
                    slug: "integrations/llm-providers",
                  },
                  {
                    label: "GCP VertexAI",
                    slug: "integrations/llm-providers/gcp-vertexai",
                  },
                  {
                    label: "AWS Bedrock",
                    slug: "integrations/llm-providers/aws-bedrock",
                  },
                  {
                    label: "AzureAI",
                    slug: "integrations/llm-providers/azureai",
                  },
                  {
                    label: "OpenAI",
                    slug: "integrations/llm-providers/openai",
                  },
                  {
                    label: "HuggingFace",
                    slug: "integrations/llm-providers/huggingface",
                  },
                  {
                    label: "Anthropic",
                    slug: "integrations/llm-providers/anthropic",
                  },
                  { label: "Deepseek", slug: "integrations/llm-providers/deepseek" },
                  { label: "Groq", slug: "integrations/llm-providers/groq" },
                  { label: "Together AI", slug: "integrations/llm-providers/together-ai" },
                  { label: "Fireworks AI", slug: "integrations/llm-providers/fireworks-ai" },
                  { label: "Mistral AI", slug: "integrations/llm-providers/mistral-ai" },
                  { label: "Cohere", slug: "integrations/llm-providers/cohere" },
                  { label: "xAI", slug: "integrations/llm-providers/xai" },
                  { label: "Ollama", slug: "integrations/llm-providers/ollama" },
                  { label: "vLLM", slug: "integrations/llm-providers/vllm" },
                  { label: "LM Studio", slug: "integrations/llm-providers/lm-studio" },
                  { label: "Meta (Llama)", slug: "integrations/llm-providers/meta-llama" },
                  { label: "TypeSafe AI", slug: "integrations/llm-providers/typesafe-ai" },
                ],
              },
              {
                label: "LLM Gateways",
                items: [
                  {
                    label: "Overview",
                    slug: "integrations/llm-gateways",
                  },
                  {
                    label: "LiteLLM",
                    slug: "integrations/llm-gateways/litellm",
                  },
                  {
                    label: "Portkey",
                    slug: "integrations/llm-gateways/portkey",
                  },
                  {
                    label: "Apache APISIX",
                    slug: "integrations/llm-gateways/apache-apisix",
                  },
                  {
                    label: "OpenRouter",
                    slug: "integrations/llm-gateways/openrouter",
                  },
                  {
                    label: "Cloudflare AI Gateway",
                    slug: "integrations/llm-gateways/cloudflare-ai-gateway",
                  },
                  {
                    label: "Databricks AI Gateway",
                    slug: "integrations/llm-gateways/databricks-ai-gateway",
                  },
                  { label: "NVIDIA NIM", slug: "integrations/llm-gateways/nvidia-nim" },
                  { label: "GitHub Models", slug: "integrations/llm-gateways/github-models" },
                  { label: "Helicone AI Gateway", slug: "integrations/llm-gateways/helicone-ai-gateway" },
                  { label: "TrueFoundry AI Gateway", slug: "integrations/llm-gateways/truefoundry-ai-gateway" },
                  { label: "Vercel AI Gateway", slug: "integrations/llm-gateways/vercel-ai-gateway" },
                  { label: "Kong AI Gateway", slug: "integrations/llm-gateways/kong-ai-gateway" },
                  { label: "Envoy AI Gateway", slug: "integrations/llm-gateways/envoy-ai-gateway" },
                  { label: "Gloo AI Gateway", slug: "integrations/llm-gateways/gloo-ai-gateway" },
                  { label: "Azure API Management", slug: "integrations/llm-gateways/azure-api-management" },
                ],
              },
              {
                label: "Data Warehouses",
                items: [
                  {
                    label: "Overview",
                    slug: "integrations/data-warehouses",
                  },
                  {
                    label: "Databricks",
                    slug: "integrations/data-warehouses/databricks-unity-catalog",
                  },
                  {
                    label: "Data sources",
                    slug: "integrations/data-warehouses/data-sources",
                  },
                ],
              },
              {
                label: "Observability",
                items: [
                  {
                    label: "Overview",
                    slug: "integrations/observability",
                  },
                  {
                    label: "Langfuse",
                    slug: "integrations/observability/langfuse",
                  },
                  {
                    label: "Datadog",
                    slug: "integrations/observability/datadog",
                  },
                  { label: "Weights & Biases", slug: "integrations/observability/weights-and-biases" },
                  { label: "Fiddler AI", slug: "integrations/observability/fiddler-ai" },
                ],
              },
              {
                label: "Evaluation Providers",
                items: [
                  { label: "Overview", slug: "integrations/evaluation-providers" },
                  {
                    label: "Cleanlab",
                    slug: "integrations/evaluation-providers/cleanlab",
                  },
                  { label: "MedBAR", slug: "integrations/evaluation-providers/medbar" },
                  { label: "Guardrails AI", slug: "integrations/evaluation-providers/guardrails-ai" },
                  { label: "Perspective API", slug: "integrations/evaluation-providers/perspective-api" },
                ],
              },
              {
                label: "Agent Studios",
                items: [
                  { label: "Overview", slug: "integrations/agent-studios" },
                  { label: "Agentforce (Salesforce)", slug: "integrations/agent-studios/agentforce" },
                  { label: "Vertex AI Agent Playbooks", slug: "integrations/agent-studios/vertex-ai-agent-playbooks" },
                  { label: "Microsoft Copilot Studio", slug: "integrations/agent-studios/microsoft-copilot-studio" },
                  { label: "GitHub Copilot", slug: "integrations/agent-studios/github-copilot" },
                  { label: "Vapi AI", slug: "integrations/agent-studios/vapi-ai" },
                  { label: "Amazon Lex", slug: "integrations/agent-studios/amazon-lex" },
                  { label: "CustomGPT", slug: "integrations/agent-studios/customgpt" },
                  { label: "Custom agent builder", slug: "integrations/custom-agent-builder" },
                  { label: "Dialogflow CX", slug: "integrations/agent-studios/dialogflow-cx" },
                ],
              },
              {
                label: "Issue Trackers",
                items: [
                  { label: "Overview", slug: "integrations/issue-trackers" },
                  { label: "Jira Cloud", slug: "integrations/issue-trackers/jira-cloud" },
                  { label: "GitHub Issues", slug: "integrations/issue-trackers/github-issues" },
                  { label: "Azure Boards", slug: "integrations/issue-trackers/azure-boards" },
                  { label: "Rally", slug: "integrations/issue-trackers/rally" },
                  { label: "Aha!", slug: "integrations/issue-trackers/aha" },
                  { label: "ProdPad", slug: "integrations/issue-trackers/prodpad" },
                  { label: "ProductPlan", slug: "integrations/issue-trackers/productplan" },
                  { label: "Hive", slug: "integrations/issue-trackers/hive" },
                  { label: "Linear", slug: "integrations/issue-trackers/linear" },
                  { label: "ClickUp", slug: "integrations/issue-trackers/clickup" },
                  { label: "GitLab Issues", slug: "integrations/issue-trackers/gitlab-issues" },
                  { label: "monday dev", slug: "integrations/issue-trackers/monday-dev" },
                  { label: "Asana", slug: "integrations/issue-trackers/asana" },
                  { label: "Trello", slug: "integrations/issue-trackers/trello" },
                  { label: "ServiceNow", slug: "integrations/issue-trackers/servicenow" },
                  { label: "Basecamp", slug: "integrations/issue-trackers/basecamp" },
                  { label: "Zoho Sprints", slug: "integrations/issue-trackers/zoho-sprints" },
                  { label: "Perforce Helix ALM", slug: "integrations/issue-trackers/helix-alm" },
                  { label: "Notion", slug: "integrations/issue-trackers/notion" },
                  { label: "Smartsheet", slug: "integrations/issue-trackers/smartsheet" },
                ],
              },
              {
                label: "Issue Channels",
                items: [
                  { label: "Overview", slug: "integrations/issue-channels" },
                  { label: "Slack", slug: "integrations/issue-channels/slack" },
                  { label: "Microsoft Teams", slug: "integrations/issue-channels/microsoft-teams" },
                ],
              },
              {
                label: "Source Control",
                items: [
                  { label: "Overview", slug: "integrations/source-control" },
                  { label: "GitHub", slug: "integrations/source-control/github" },
                  { label: "GitHub Enterprise Server", slug: "integrations/source-control/github-enterprise-server" },
                  { label: "GitLab", slug: "integrations/source-control/gitlab" },
                  { label: "Bitbucket", slug: "integrations/source-control/bitbucket" },
                  { label: "Other Git server", slug: "integrations/source-control/git-server" },
                ],
              },
              {
                label: "GRC Tools",
                items: [{ label: "Overview", slug: "integrations/grc-tools" }],
              },
              {
                label: "IDE Providers",
                items: [
                  { label: "Overview", slug: "integrations/ide" },
                  { label: "JupyterHub", slug: "integrations/ide/jupyterhub" },
                  { label: "Google Colab", slug: "integrations/ide/google-colab" },
                  { label: "Visual Studio Code", slug: "integrations/ide/visual-studio-code" },
                  { label: "GitHub Codespaces", slug: "integrations/ide/github-codespaces" },
                ],
              },
              {
                label: "Single Sign-On (SAML)",
                items: [
                  { label: "Overview", slug: "integrations/sso" },
                  { label: "Google Workspace", slug: "integrations/sso/google-workspace" },
                  { label: "Auth0 by Okta", slug: "integrations/sso/auth0" },
                  { label: "OneLogin", slug: "integrations/sso/onelogin" },
                  { label: "Microsoft Entra ID", slug: "integrations/sso/microsoft-entra-id" },
                ],
              },
              {
                label: "Voice Providers",
                items: [
                  { label: "Overview", slug: "integrations/voice-providers" },
                  { label: "Deepgram", slug: "integrations/voice-providers/deepgram" },
                ],
              },
            ],
          },
          {
            id: "administration",
            label: "Administration",
            link: "/administration/",
            icon: "setting",
            items: [
              { label: "Overview", slug: "administration" },
              { label: "Users and Teams", slug: "administration/users-and-teams" },
              { label: "Organization Permissions", slug: "administration/permissions" },
              { label: "Project Settings", slug: "administration/project-settings" },
              { label: "Advanced Settings", slug: "administration/platform-settings" },
              { label: "Python packages", slug: "administration/python-packages" },
              { label: "System Health", slug: "administration/system-health" },
              {
                label: "Branding, Account and Notifications",
                slug: "administration/branding-and-notifications",
              },
              {
                label: "Self-Hosting",
                items: [
                  {
                    label: "Self Hosted Installation",
                    items: [
                      { label: "Overview", slug: "technology/self-hosting" },
                      {
                        label: "Minimum Requirements",
                        slug: "technology/self-hosting/installation/minimum-requirements",
                      },
                      {
                        label: "Installation",
                        items: [
                          {
                            label: "AWS",
                            slug: "technology/self-hosting/installation/aws",
                          },
                          {
                            label: "Azure",
                            slug: "technology/self-hosting/installation/azure",
                          },
                          {
                            label: "GCP",
                            slug: "technology/self-hosting/installation/gcp",
                          },
                          {
                            label: "Kubernetes",
                            slug: "technology/self-hosting/installation/kubernetes",
                          },
                          {
                            label: "Terraform",
                            slug: "technology/self-hosting/installation/terraform",
                          },
                          {
                            label: "Docker-based",
                            slug: "technology/self-hosting/installation/docker-based",
                          },
                          {
                            label: "Manual",
                            slug: "technology/self-hosting/installation/manual",
                          },
                        ],
                      },
                      {
                        label: "Configurations",
                        collapsed: true,
                        items: [
                          {
                            autogenerate: {
                              directory: "technology/self-hosting/configurations",
                            },
                          },
                        ],
                      },
                      {
                        label: "Hardening - Security",
                        slug: "technology/self-hosting/hardening",
                      },
                      {
                        label: "Scaling",
                        collapsed: true,
                        items: [
                          {
                            autogenerate: {
                              directory: "technology/self-hosting/scaling",
                            },
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ]),
      ],
      head: [
        {
          tag: "script",
          attrs: {
            async: true,
            src: `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`,
          },
        },
        {
          tag: "script",
          content: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`,
        },
      ],
    }),
  ],
});
