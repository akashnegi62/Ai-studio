export type ViewId =
  | 'dashboard'
  | 'governance'
  | 'intelligence'
  | 'inference'
  | 'observability'
  | 'ai-workforce'
  | 'sutra'
  | 'agents'
  | 'usage-history'
  | 'support'
  | 'settings';

export type TeamState = 'done' | 'prog' | 'pend';

export interface Person {
  id: string;
  name: string;
  tint: string;
  role: string;
}

export interface TeamMember {
  id: string;
  name: string;
  tint: string;
  task: string;
  state: TeamState;
}

export interface ConnectorItem {
  id: string;
  name: string;
  detail: string;
  pico: 'api' | 'flow' | 'dash' | 'speed' | 'qa' | 'new';
}

export interface AnalyticsDay {
  d: string;
  full: string;
  v: number;
  kind: 'plan' | 'mid' | 'light' | 'dark';
}

export interface NotificationItem {
  id: string;
  who: string;
  verb: string;
  what: string;
  tail: string;
  ago: string;
  unread: boolean;
  view: ViewId;
}

export const PEOPLE: Person[] = [
  { id: 'nc', name: 'Akash Negi', tint: '#000000', role: 'Member' },
  { id: 'ad', name: 'Alexandra Deff', tint: '#f6c6c2', role: 'AI Security Architect' },
  { id: 'ea', name: 'Edwin Adenike', tint: '#cdeccf', role: 'Sutra Context Engineer' },
  { id: 'ik', name: 'Isaac Oluwatemilorun', tint: '#cfd6f7', role: 'Compliance Operations' },
  { id: 'dc', name: 'David Oshodi', tint: '#f5dfb5', role: 'Workforce Reliability' },
];

export const INITIAL_TEAM: TeamMember[] = [
  {
    id: 'm1',
    name: 'Alexandra Deff',
    tint: '#f6c6c2',
    task: 'Prompt Injection Classifier Rules',
    state: 'done',
  },
  {
    id: 'm2',
    name: 'Edwin Adenike',
    tint: '#cdeccf',
    task: 'Sutra MCP Federated CRM Queries',
    state: 'prog',
  },
  {
    id: 'm3',
    name: 'Isaac Oluwatemilorun',
    tint: '#cfd6f7',
    task: 'SOC 2 Audit Trail Retention',
    state: 'pend',
  },
  {
    id: 'm4',
    name: 'David Oshodi',
    tint: '#f5dfb5',
    task: 'Agent Execution Rights Policy',
    state: 'prog',
  },
];

export const INITIAL_CONNECTORS: ConnectorItem[] = [
  { id: 'c1', name: 'Salesforce CRM', detail: 'Federated live query via MCP', pico: 'api' },
  { id: 'c2', name: 'SharePoint Knowledge', detail: 'Indexed SOPs & documents', pico: 'flow' },
  { id: 'c3', name: 'Slack Escalations', detail: 'Human sign-off routing', pico: 'dash' },
  { id: 'c4', name: 'Okta Directory Sync', detail: 'SSO & role provisioning', pico: 'speed' },
  { id: 'c5', name: 'SmartRFP Ingestion', detail: 'Versioned event stream', pico: 'qa' },
];

export const ANALYTICS_DAYS: AnalyticsDay[] = [
  { d: 'S', full: 'Sunday', v: 60, kind: 'plan' },
  { d: 'M', full: 'Monday', v: 86, kind: 'mid' },
  { d: 'T', full: 'Tuesday', v: 74, kind: 'light' },
  { d: 'W', full: 'Wednesday', v: 96, kind: 'dark' },
  { d: 'T', full: 'Thursday', v: 95, kind: 'plan' },
  { d: 'F', full: 'Friday', v: 70, kind: 'plan' },
  { d: 'S', full: 'Saturday', v: 85, kind: 'plan' },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    who: 'ad',
    verb: 'escalated',
    what: 'Bulk CRM export in SmartRFP',
    tail: 'for approval',
    ago: '12m',
    unread: true,
    view: 'governance',
  },
  {
    id: 'n2',
    who: 'ea',
    verb: 'updated',
    what: 'SharePoint Knowledge Plane chunking',
    tail: '',
    ago: '38m',
    unread: true,
    view: 'intelligence',
  },
  {
    id: 'n3',
    who: 'ik',
    verb: 'archived',
    what: 'Immutable audit snapshot #418',
    tail: 'to compliance store',
    ago: '2h',
    unread: false,
    view: 'governance',
  },
];

export const ACCENT_SWATCHES = [
  { hex: '#1d7347', label: 'Forest' },
  { hex: '#18685c', label: 'Pine' },
  { hex: '#285c8f', label: 'Cobalt' },
  { hex: '#634894', label: 'Plum' },
  { hex: '#8c5319', label: 'Amber' },
];

export const TIMEZONES = [
  'America/Los_Angeles (UTC-08:00)',
  'America/New_York (UTC-05:00)',
  'Europe/London (UTC+00:00)',
  'Europe/Berlin (UTC+01:00)',
  'Asia/Kolkata (UTC+05:30)',
  'Asia/Singapore (UTC+08:00)',
];

export const RITVAM_PRINCIPLES = [
  {
    id: 'arch',
    title: 'Architectural, not advisory',
    body: 'Enforcement sits at an unbypassable chokepoint governing every agent.',
  },
  {
    id: 'failsafe',
    title: 'Critical controls fail safe',
    body: 'Severity determines fail-open vs fail-closed behavior, never server uptime.',
  },
  {
    id: 'artifacts',
    title: 'Compliance artifacts persist',
    body: 'Audit trails, retention, and approvals provide audit-ready security evidence.',
  },
  {
    id: 'layered',
    title: 'Guardrails are layered',
    body: 'Fast deterministic rules run first, backed by semantic injection classifiers.',
  },
];

export const RITVAM_CONTROLS = [
  {
    id: 'model-access',
    category: 'Access',
    title: 'Model Access Control',
    body: 'Enforce approved LLMs per role, sensitivity level, and cost policy.',
  },
  {
    id: 'prompt-policies',
    category: 'Guardrails',
    title: 'Prompt Policies',
    body: 'Standardize prompt templates and block injection or jailbreak inputs.',
  },
  {
    id: 'data-access',
    category: 'Access',
    title: 'Data Access Policies',
    body: 'Scope source reads per agent and tenant, halting adapters on disconnect.',
  },
  {
    id: 'execution-rights',
    category: 'Execution',
    title: 'Agent Execution Rights',
    body: 'Block bulk, sensitive, or cross-tenant actions at the enforcement layer.',
  },
  {
    id: 'approval-workflows',
    category: 'Approvals',
    title: 'Approval Workflows',
    body: 'Pause high-risk and bulk actions for admin sign-off with logged decisions.',
  },
  {
    id: 'human-escalations',
    category: 'Approvals',
    title: 'Human Escalations',
    body: 'Route edge cases, anomalies, and violations to human supervisors.',
  },
  {
    id: 'audit-trails',
    category: 'Compliance',
    title: 'Audit Trails',
    body: 'Write immutable logs for every block, approval, denial, and policy change.',
  },
  {
    id: 'compliance-controls',
    category: 'Compliance',
    title: 'Compliance Controls',
    body: 'Enforce regulatory policies with evidence-grade governance artifacts.',
  },
];

export const RITVAM_FAQS = [
  {
    q: 'What does Ritvam govern across the Ritvam.ai platform?',
    a: 'Ritvam governs every AI action in the platform — model access, prompt inputs, data access, agent execution rights, bulk operations, and human escalation routing. Every governance event writes an immutable audit row.',
  },
  {
    q: 'Can an agent bypass governance by skipping an SDK call?',
    a: 'No. Enforcement sits at an architectural chokepoint an agent cannot bypass, so even an agent that does not explicitly call Ritvam remains governed.',
  },
  {
    q: 'What happens if the governance server is temporarily unreachable?',
    a: 'Critical controls fail safe. Severity determines fail-open vs fail-closed behavior rather than server availability.',
  },
  {
    q: 'How are prompt injection and data exfiltration detected?',
    a: 'Guardrails are layered: fast deterministic rules execute first, backed by a semantic classifier layer targeting injection, exfiltration, and impersonation.',
  },
];

export const SUTRA_PLANES = [
  {
    id: 'knowledge',
    title: 'Knowledge Plane',
    body: 'Ingests, chunks, embeds, and retrieves documents, SOPs, and structured records.',
  },
  {
    id: 'memory',
    title: 'Memory Plane',
    body: 'Maintains your entity graph, interaction history, and derived user preferences.',
  },
  {
    id: 'telemetry',
    title: 'Telemetry Plane',
    body: 'Streams behavioral signals, dashboards, and risk analytics into Ritvam.',
  },
];

export const SUTRA_DATA_FLOWS = [
  {
    id: 'apps-to-sutra',
    title: 'Ritvam.ai Apps → Sutra',
    body: 'First-party apps emit events and artifacts via a versioned ingestion API.',
  },
  {
    id: 'ext-to-context',
    title: 'External Systems → Context',
    body: 'CRM, ERP, and ITSM connect via federated MCP queries with zero bulk copying.',
  },
  {
    id: 'agents-to-sutra',
    title: 'Agents & Ritvam → Sutra',
    body: 'Every agent and AI worker connects to Sutra as an MCP context client.',
  },
];

export const SUTRA_BENEFITS = [
  {
    id: 'silos',
    title: 'Eliminate Knowledge Silos',
    body: 'Unify documents, CRM, SOPs, and proposals into one searchable substrate.',
  },
  {
    id: 'workflows',
    title: 'Accelerate Cross-Team Workflows',
    body: 'Shared context cuts duplicate requests between sales and delivery teams.',
  },
  {
    id: 'grounding',
    title: 'Ground AI in Real Business Context',
    body: 'Agents read live operational data instead of guessing from training weights.',
  },
  {
    id: 'governance',
    title: 'Compliance-Ready Data Governance',
    body: 'Enforce role-based context access with SOC 2 and GDPR audit trails.',
  },
  {
    id: 'research',
    title: 'Reduce Research Overhead',
    body: 'Retrieve past answers, proposals, and decisions across teams instantly.',
  },
  {
    id: 'intelligence',
    title: 'Continuous Organisational Intelligence',
    body: 'Every interaction feeds behavioral signals back into Sutra for higher accuracy.',
  },
];

export const SUTRA_INTEGRATIONS = [
  {
    id: 'webhooks',
    title: 'Webhooks',
    pico: 'api' as const,
    body: 'Stream real-time agent actions, credit usage, and policy alerts to your endpoints.',
  },
  {
    id: 'crm',
    title: 'CRM Connectors',
    pico: 'flow' as const,
    body: 'Sync Salesforce, HubSpot, and Zoho CRM records in live agent flows.',
  },
  {
    id: 'workflow',
    title: 'Workflow Automation',
    pico: 'dash' as const,
    body: 'Trigger agents or push outputs with Zapier, Make, and n8n pipelines.',
  },
  {
    id: 'notifications',
    title: 'Notification Channels',
    pico: 'speed' as const,
    body: 'Route escalations, alerts, and summaries to Slack, Teams, or email.',
  },
  {
    id: 'sso',
    title: 'SSO & Directory Sync',
    pico: 'qa' as const,
    body: 'Connect Okta, Azure AD, or Google Workspace for SSO and role sync.',
  },
  {
    id: 'datasources',
    title: 'Data Sources',
    pico: 'new' as const,
    body: 'Index SharePoint, Confluence, Notion, or custom knowledge bases in Sutra.',
  },
];

export const SUTRA_FAQS = [
  {
    q: 'What is Sutra and how does it work with Ritvam and MIRA?',
    a: 'Sutra is the contextual foundation of Ritvam.ai — a governed context and memory substrate that every agent, AI worker, and Ritvam reads from at reasoning and execution time. It connects your organisation\'s data sources (documents, CRM, SOPs, past interactions) into a unified layer so AI acts on real business context, not generic assumptions.',
  },
  {
    q: 'Does Sutra bulk-copy external CRM and ERP records?',
    a: 'No. External systems such as CRM, ERP, and ITSM connect through MCP as federated live queries rather than bulk ingestion, so source data remains in the origin system.',
  },
  {
    q: 'How is multi-tenant isolation enforced for regulated customers?',
    a: 'Sutra uses per-tenant isolated stores rather than shared tables with a tenant column, and deploys across SaaS, private VPC, hybrid, customer-managed, and air-gapped on-premises environments.',
  },
];

export const BLANK_PAGE_META: Record<
  'observability' | 'usage-history' | 'support',
  { title: string; subtitle: string; section: string }
> = {
  observability: {
    title: 'Observability',
    subtitle: 'Execution traces, latency, and telemetry streams.',
    section: 'Main Menu',
  },
  'usage-history': {
    title: 'Usage History',
    subtitle: 'Execution logs and credit consumption ledger.',
    section: 'Operations / AI Workforce',
  },
  support: {
    title: 'Support',
    subtitle: 'Enterprise support and priority connector requests.',
    section: 'System',
  },
};

export interface MiraTier {
  tier: string;
  params: string;
  scoreRange: string;
  examples: string;
  workload: string;
}

export const MIRA_TIERS: MiraTier[] = [
  {
    tier: 'Tier 1',
    params: '1B – 4B',
    scoreRange: '0.00 – 0.20',
    examples: 'Llama 3.2-3B, Qwen 2.5-3B',
    workload: 'Classification, extraction, formatting, short replies',
  },
  {
    tier: 'Tier 2',
    params: '7B – 14B',
    scoreRange: '0.21 – 0.45',
    examples: 'Qwen 2.5-7B, Mistral 7B, Gemma 2-9B',
    workload: 'Summarisation, structured JSON, standard chat',
  },
  {
    tier: 'Tier 3',
    params: '24B – 34B',
    scoreRange: '0.46 – 0.65',
    examples: 'Qwen 2.5-32B, Mistral Small 24B',
    workload: 'Multi-step RAG, code synthesis, moderate reasoning',
  },
  {
    tier: 'Tier 4',
    params: '70B – 72B',
    scoreRange: '0.66 – 0.85',
    examples: 'Llama 3.3-70B, Qwen 2.5-72B',
    workload: 'Complex analysis, RFP drafting, policy evaluation',
  },
  {
    tier: 'Tier 5',
    params: '120B+ / MoE',
    scoreRange: '0.86 – 1.00',
    examples: 'DeepSeek-V3, Qwen 2.5-Max / R1',
    workload: 'Deep multi-hop reasoning, architecture & legal review',
  },
];

export interface MiraModelEntry {
  rank: number;
  name: string;
  id: string;
  tier: string;
  params: string;
  context: string;
}

export const MIRA_TEXT_MODELS: MiraModelEntry[] = [
  { rank: 1, name: 'Llama 3.3-70B Instruct', id: 'llama-3.3-70b-instruct', tier: 'Tier 4', params: '70B', context: '128K' },
  { rank: 2, name: 'Qwen 2.5-7B Instruct', id: 'qwen-2.5-7b-instruct', tier: 'Tier 2', params: '7B', context: '128K' },
  { rank: 3, name: 'Mistral 7B Instruct v0.3', id: 'mistral-7b-instruct', tier: 'Tier 2', params: '7B', context: '32K' },
  { rank: 4, name: 'DeepSeek-V3', id: 'deepseek-v3', tier: 'Tier 5', params: '671B MoE', context: '128K' },
  { rank: 5, name: 'Qwen 2.5-32B Instruct', id: 'qwen-2.5-32b-instruct', tier: 'Tier 3', params: '32B', context: '128K' },
  { rank: 6, name: 'DeepSeek-R1', id: 'deepseek-r1', tier: 'Tier 5', params: '671B MoE', context: '128K' },
  { rank: 7, name: 'Qwen 2.5-72B Instruct', id: 'qwen-2.5-72b-instruct', tier: 'Tier 4', params: '72B', context: '128K' },
  { rank: 8, name: 'Mistral Small 24B', id: 'mistral-small-24b', tier: 'Tier 3', params: '24B', context: '32K' },
  { rank: 9, name: 'Gemma 2-9B IT', id: 'gemma-2-9b-it', tier: 'Tier 2', params: '9B', context: '8K' },
  { rank: 10, name: 'Llama 3.2-3B Instruct', id: 'llama-3.2-3b-instruct', tier: 'Tier 1', params: '3B', context: '128K' },
];

export const MIRA_EMBEDDING_MODELS: MiraModelEntry[] = [
  { rank: 1, name: 'BGE-M3', id: 'bge-m3', tier: 'Embedding', params: '568M', context: '8K' },
  { rank: 2, name: 'Nomic Embed Text', id: 'nomic-embed-text', tier: 'Embedding', params: '137M', context: '8K' },
];

export const MIRA_CAPABILITIES = [
  {
    id: 'smart-routing',
    title: 'Smart Routing',
    body: 'Score prompt complexity and route requests to the optimal Tier 1–5 model.',
  },
  {
    id: 'openai-compatible',
    title: 'OpenAI-Compatible API',
    body: 'Drop-in OpenAI replacement by pointing base URL to mira.thq.digital/v1.',
  },
  {
    id: 'india-residency',
    title: 'India Data Residency',
    body: 'Process inference on India-hosted GPUs with full DPDP Act alignment.',
  },
  {
    id: 'inr-billing',
    title: 'INR-Native Billing',
    body: 'GST-compliant INR invoicing with zero FX exposure from your THQ wallet.',
  },
  {
    id: 'per-request-metering',
    title: 'Per-Request Metering',
    body: 'Log model, tier, and token counts per call in Usage History.',
  },
  {
    id: 'embedding-support',
    title: 'Embedding Support',
    body: 'Serve nomic-embed-text and BGE-M3 via an OpenAI-compatible /v1/embeddings endpoint.',
  },
];

export const MIRA_LIFECYCLE_STEPS = [
  {
    step: '01',
    title: 'Request arrives at mira.thq.digital/v1',
    body: 'Validate JWT or MIRA key, check rate limits, and normalize the request.',
  },
  {
    step: '02',
    title: 'Complexity classifier scores the request',
    body: 'Score token count, code presence, and reasoning depth from 0.0 to 1.0.',
  },
  {
    step: '03',
    title: 'Router assigns the optimal model tier',
    body: 'Map score to Tier 1–5 while honoring pinned models and tier caps.',
  },
  {
    step: '04',
    title: 'Quality validation on the response',
    body: 'Detect empty, truncated, or invalid outputs and escalate one tier on retry.',
  },
  {
    step: '05',
    title: 'Response returned + usage logged',
    body: 'Return X-Mira-Tier headers and asynchronously record token usage to billing.',
  },
];

export const MIRA_FAQS = [
  {
    q: 'How is MIRA different from just using the OpenAI API?',
    a: 'MIRA runs open-weight LLMs on India-hosted sovereign GPU infrastructure with DPDP Act alignment, INR-native GST-compliant billing, and automatic 5-tier complexity routing so simpler requests do not pay flagship model rates.',
  },
  {
    q: "What's the difference between Simple API and Smart API?",
    a: 'Simple API lets you pick an exact model or tier directly with full determinism and no automatic escalation. Smart API scores each request from 0.0 to 1.0 and routes it to the smallest tier capable of handling it, escalating only when quality validation requires it.',
  },
  {
    q: 'How do I switch from OpenAI to MIRA?',
    a: 'Update your environment variables to set OPENAI_BASE_URL=https://mira.thq.digital/v1 and OPENAI_API_KEY=mira_sk_.... Existing OpenAI SDK code continues to work without any application rewrite.',
  },
  {
    q: 'What are the 5 MIRA tiers?',
    a: 'MIRA groups open-weight models into 5 parameter-based tiers ranging from compact 1B–4B models (Tier 1) and 7B–14B models (Tier 2) up to 24B–34B (Tier 3), 70B–72B (Tier 4), and 120B+ / MoE models (Tier 5).',
  },
  {
    q: 'Can I pin a specific model or disable auto-escalation?',
    a: 'Yes. You can pin any model in the catalogue directly via Simple API, or pass constraints such as no_escalation and max_tier caps in your Smart API requests.',
  },
  {
    q: 'How is MIRA priced?',
    a: 'All inference consumption is priced and invoiced natively in Indian Rupees (INR) with built-in GST compliance and zero FX exposure, drawing from your unified THQ credit wallet.',
  },
  {
    q: 'Does MIRA support embeddings?',
    a: 'Yes. MIRA serves embedding models including nomic-embed-text and BGE-M3 through an OpenAI-compatible /v1/embeddings endpoint alongside chat completions.',
  },
];

export const AI_WORKERS = [
  {
    id: 'ai-sdr',
    title: 'AI SDR',
    functionArea: 'Sales',
    body: 'Qualifies and engages outbound prospects with personalised outreach at scale.',
  },
  {
    id: 'ai-sales-executive',
    title: 'AI Sales Executive',
    functionArea: 'Sales',
    body: 'Drives discovery, proposals, objection handling, and deal progression.',
  },
  {
    id: 'ai-support-executive',
    title: 'AI Support Executive',
    functionArea: 'Support',
    body: 'Resolves customer tickets end-to-end using full interaction history.',
  },
  {
    id: 'ai-executive-assistant',
    title: 'AI Executive Assistant',
    functionArea: 'Leadership',
    body: 'Manages calendars, meeting briefs, and stakeholder coordination.',
  },
  {
    id: 'ai-hiring-assistant',
    title: 'AI Hiring Assistant',
    functionArea: 'People Ops',
    body: 'Screens resumes, schedules interviews, and tracks candidate pipelines.',
  },
  {
    id: 'ai-it-admin',
    title: 'AI IT Admin',
    functionArea: 'IT Operations',
    body: 'Handles access requests, alert monitoring, and policy-bound IT tasks 24×7.',
  },
  {
    id: 'ai-finance-executive',
    title: 'AI Finance Executive',
    functionArea: 'Finance',
    body: 'Processes invoices, reconciles accounts, and flags anomalies for review.',
  },
  {
    id: 'ai-marketing-executive',
    title: 'AI Marketing Executive',
    functionArea: 'Marketing',
    body: 'Creates on-brand campaigns, creative briefs, and performance reports.',
  },
];

export const AI_WORKFORCE_PRINCIPLES = [
  {
    id: 'governance-first',
    title: 'Governance-first execution',
    body: 'Every action passes through Ritvam to enforce rights, data boundaries, and escalations.',
  },
  {
    id: 'context-aware',
    title: 'Context-aware by design',
    body: 'Workers read SOPs, CRM records, and live operational data from Sutra.',
  },
  {
    id: 'mira-powered',
    title: 'MIRA-powered inference',
    body: 'MIRA automates complexity scoring, cost routing, and frontier model escalation.',
  },
  {
    id: 'human-supervised',
    title: 'Human-supervised autonomy',
    body: 'High-risk actions and edge cases pause for human supervisor approval.',
  },
];

export const AI_WORKFORCE_USE_CASES = [
  {
    id: 'revenue-ops',
    title: 'Revenue Operations at Scale',
    workers: 'AI SDR · AI Sales Executive',
    body: 'Automate prospecting, outreach, qualification, and deal progression.',
  },
  {
    id: 'customer-success',
    title: '24×7 Customer Success',
    workers: 'AI Support Executive',
    body: 'Resolve tickets around the clock with full customer context and low wait times.',
  },
  {
    id: 'hiring-pipelines',
    title: 'Compliant Hiring Pipelines',
    workers: 'AI Hiring Assistant',
    body: 'Accelerate screening and interview scheduling with auditable steps.',
  },
  {
    id: 'it-operations',
    title: 'Zero-Queue IT Operations',
    workers: 'AI IT Admin',
    body: 'Handle access requests, alerts, and routine maintenance 24×7.',
  },
  {
    id: 'financial-operations',
    title: 'Real-Time Financial Operations',
    workers: 'AI Finance Executive',
    body: 'Process invoices, reconcile accounts, and surface anomalies continuously.',
  },
  {
    id: 'marketing-execution',
    title: 'Always-On Marketing Execution',
    workers: 'AI Marketing Executive',
    body: 'Produce campaigns and creative briefs grounded in brand voice and data.',
  },
];

export const AI_WORKFORCE_FAQS = [
  {
    q: 'What is the AI Workforce?',
    a: 'AI Workforce is a suite of enterprise-grade AI workers across sales, support, operations, finance, IT, hiring, marketing, and executive assistance. Each worker operates within Ritvam governance guardrails, reads context from Sutra, and runs inference through MIRA.',
  },
  {
    q: 'How does model selection work?',
    a: 'Rather than configuring LLM providers yourself, you select the model or model family you want through MIRA, and the platform handles routing, complexity scoring, cost optimisation, and frontier escalation automatically. India-hosted open-weight models (Llama, Qwen, Mistral) are the default, while frontier models (Claude, GPT-4o) are used only when a task demands it — typically under 10% of traffic.',
  },
  {
    q: 'What is MIRA?',
    a: "MIRA (Model Inference & Routing API) is THQ.Digital's sovereign inference platform — an OpenAI-compatible engine serving open-weight LLMs across 5 parameter-based tiers on India-hosted GPU infrastructure with INR-native billing.",
  },
  {
    q: 'Are AI workers available now?',
    a: 'AI Workforce is provisioned on a request basis — each worker is configured and deployed specifically for your tenant rather than self-served. Join the waiting list and our team will scope and provision workers tailored to your workflows.',
  },
  {
    q: 'How are worker actions governed?',
    a: 'Every action an AI worker takes flows through Ritvam before execution. Execution rights, data access boundaries, and human escalation paths are enforced deterministically at the infrastructure level, with high-risk actions pausing for supervisor approval.',
  },
  {
    q: 'Can AI workers access our internal data and systems?',
    a: 'Yes. Workers read from Sutra — your unified enterprise context layer — connecting SOPs, CRM records, ticketing systems, calendars, and live operational data while respecting tenant isolation and role-based access rules.',
  },
  {
    q: 'Can AI workers run on our own infrastructure?',
    a: 'Yes. Deployments can be scoped for multi-tenant SaaS, dedicated Private VPC, or air-gapped on-premises environments depending on your compliance, data residency, and security requirements.',
  },
];

export const OPEN_SOURCE_AGENTS = [
  {
    id: 'pitchcraft',
    title: 'PitchCraft',
    body: 'AI-powered pitch decks and proposals',
    source: 'Open Source',
  },
  {
    id: 'smartrfp',
    title: 'SmartRFP',
    body: 'Intelligent RFP response automation',
    source: 'Open Source',
  },
  {
    id: 'contentstudio',
    title: 'ContentStudio',
    body: 'Multi-channel content generation',
    source: 'Open Source',
  },
  {
    id: 'verifyagent',
    title: 'VerifyAgent',
    body: 'Domain intelligence and verification',
    source: 'Open Source',
  },
];
export interface OrgTeamMember {
  id: string;
  email: string;
  role: 'Member' | 'Admin (Owner)' | 'Admin';
  isOwner?: boolean;
  appAccess: string;
  status: 'ACTIVE' | 'SUSPENDED';
}

export interface OrgInvitation {
  id: string;
  email: string;
  role: 'Member' | 'Admin';
  status: 'ACCEPTED' | 'DECLINED' | 'PENDING';
  sent: string;
  type: 'CROSS-ORG INVITE' | 'NEW USER';
}

export const INITIAL_ORG_TEAM: OrgTeamMember[] = [
  {
    id: 'ot1',
    email: 'nagendra@technology-hq.com',
    role: 'Member',
    appAccess: 'RITVAM (PREMIUM)',
    status: 'ACTIVE',
  },
  {
    id: 'ot2',
    email: 'kashvi@technology-hq.com',
    role: 'Admin (Owner)',
    isOwner: true,
    appAccess: 'All apps',
    status: 'ACTIVE',
  },
];

export const INITIAL_ORG_INVITATIONS: OrgInvitation[] = [
  {
    id: 'oi1',
    email: 'nagendra@technology-hq.com',
    role: 'Member',
    status: 'ACCEPTED',
    sent: 'Aug 27, 2026',
    type: 'CROSS-ORG INVITE',
  },
  {
    id: 'oi2',
    email: 'brosoizanoisau-1270@yopmail.com',
    role: 'Member',
    status: 'ACCEPTED',
    sent: 'Jul 31, 2026',
    type: 'NEW USER',
  },
  {
    id: 'oi3',
    email: 'nagendra@technology-hq.com',
    role: 'Member',
    status: 'DECLINED',
    sent: 'Jul 31, 2026',
    type: 'CROSS-ORG INVITE',
  },
  {
    id: 'oi4',
    email: 'vi.nayak4780@gmail.com',
    role: 'Member',
    status: 'ACCEPTED',
    sent: 'Jul 22, 2026',
    type: 'NEW USER',
  },
  {
    id: 'oi5',
    email: 'kashvisinha1@gmail.com',
    role: 'Member',
    status: 'ACCEPTED',
    sent: 'Jul 22, 2026',
    type: 'CROSS-ORG INVITE',
  },
];
