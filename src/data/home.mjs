// Content for the home page sections. Shared by the Astro components that render them and by
// src/integrations/llms.mjs, which writes the same content into index.md and llms-full.txt.

// Lifecycle stages on the home page; names and order match genguardx.ai.
export const lifecycleStages = [] = [
  {
    title: "Build & Connect",
    tone: "build",
    cards: [
      { title: "Register agents", href: "/register-and-refine/inventory-management/pipelines/", icon: "puzzle" },
      { title: "Shadow AI discovery", href: "/integrations/shadow-ai-discovery/", icon: "magnifier" },
      { title: "Models", href: "/register-and-refine/inventory-management/model-catalog/", icon: "setting" },
      { title: "Prompts", href: "/register-and-refine/inventory-management/prompts/", icon: "comment" },
      { title: "Datasets", href: "/register-and-refine/inventory-management/table-registry/", icon: "database" },
      { title: "Integrations", href: "/integrations/", icon: "link" },
      { title: "Project templates", href: "/register-and-refine/project-templates/", icon: "add-document" },
      { title: "Python SDK", href: "/developers/sdk/", icon: "laptop" },
      { title: "GGX Sync", href: "/register-and-refine/sync/", icon: "code-branch" },
    ],
  },
  {
    title: "Business Confidence",
    tone: "business",
    cards: [
      { title: "Feedback portals", href: "/evaluate-and-approve/feedback-portals/", icon: "comment-alt" },
      { title: "Testing plan", href: "/evaluate-and-approve/feedback-portals/testing-plan/", icon: "list-format" },
      { title: "Generate tests with Corra", href: "/evaluate-and-approve/feedback-portals/test-generation/", icon: "star" },
      { title: "Expert feedback", href: "/evaluate-and-approve/get-feedback-from-expert/", icon: "pen" },
      { title: "Simulation", href: "/evaluate-and-approve/simulation/", icon: "random" },
    ],
  },
  {
    title: "Risk Approval",
    tone: "risk",
    cards: [
      { title: "Risk assessment", href: "/risk-assessment/", icon: "warning" },
      { title: "Reporting", href: "/evaluate-and-approve/reporting/", icon: "analytics" },
      { title: "LLM judges", href: "/llm-judges/", icon: "approve-check-circle" },
      { title: "Approval workflows", href: "/evaluate-and-approve/approval-workflows/", icon: "approve-check" },
      { title: "Document generation", href: "/evaluate-and-approve/document-generation/", icon: "document" },
    ],
  },
  {
    title: "Deployment",
    tone: "deploy",
    cards: [
      { title: "Direct to production", href: "/deploy-and-monitor/direct-to-production/", icon: "rocket" },
      { title: "Deployment platforms", href: "/deploy-and-monitor/deploy-platforms/", icon: "server" },
      { title: "Deployment jobs", href: "/deploy-and-monitor/deployment-jobs/", icon: "clock" },
      { title: "Request types", href: "/deploy-and-monitor/deployment-request-types/", icon: "bars" },
    ],
  },
  {
    title: "Monitoring",
    tone: "monitor",
    cards: [
      { title: "Performance", href: "/deploy-and-monitor/performance/", icon: "analytics" },
      { title: "Oversight", href: "/deploy-and-monitor/oversight/", icon: "magnifier" },
      { title: "Annotation queues", href: "/deploy-and-monitor/annotation-queues/", icon: "notes" },
      { title: "Issues found", href: "/deploy-and-monitor/annotation-queue-issues/", icon: "error" },
    ],
  },
  {
    title: "Re-evaluate",
    tone: "reeval",
    cards: [
      { title: "Rerun reports", href: "/evaluate-and-approve/rerun-reports/", icon: "random" },
      { title: "Compare versions", href: "/evaluate-and-approve/comparison/", icon: "list-format" },
      { title: "Prompt optimization", href: "/register-and-refine/prompt-optimization/", icon: "up-arrow" },
      { title: "Version management", href: "/register-and-refine/version-management/", icon: "code-branch" },
      { title: "Lineage", href: "/register-and-refine/lineage-tracking/", icon: "link-alt" },
    ],
  },
];

// One icon per stage, shared by the hero's lifecycle graphic and the lifecycle section.
export const lifecycleIcons = {
  build: "puzzle",
  business: "comment-alt",
  risk: "approve-check",
  deploy: "rocket",
  monitor: "analytics",
  reeval: "random",
};

// "Everyone has to say yes": the question each team asks; hrefs are relative to the site base.
export const homeQuestions = [] = [
  {
    tone: "business",
    question: "Does the AI do what it's supposed to?",
    role: "The business owner",
    icon: "comment-alt",
    answer: "Run realistic scenarios yourself in a feedback portal. No developer required.",
    href: "evaluate-and-approve/feedback-portals/",
  },
  {
    tone: "risk",
    question: "Does the AI block what it’s **not** supposed to do?",
    role: "Risk and compliance",
    icon: "approve-check",
    answer: "Standardized evaluations, risk assessments and a defensible audit trail.",
    href: "risk-assessment/",
  },
  {
    tone: "ai",
    question: "We changed one prompt. Do we retest everything?",
    role: "The AI team",
    icon: "laptop",
    answer: "Saved tests and reports rerun on every new version. Nothing starts over.",
    href: "evaluate-and-approve/rerun-reports/",
  },
];
