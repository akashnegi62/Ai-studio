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
  { id: 'nc', name: 'Noah Castell', tint: '#f4c9b4', role: 'Platform Governance Lead' },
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
    body: 'Enforcement sits at a chokepoint an agent cannot bypass. An agent that simply doesn\'t call Ritvam is still governed.',
  },
  {
    id: 'failsafe',
    title: 'Critical controls fail safe',
    body: 'A control disabled when the governance server is unreachable is not a real control. Severity decides fail-open vs fail-closed — not availability.',
  },
  {
    id: 'artifacts',
    title: 'Compliance artifacts persist',
    body: 'The audit trail, retention, and approval records are the evidence a security questionnaire asks for. Table stakes, not polish.',
  },
  {
    id: 'layered',
    title: 'Guardrails are layered',
    body: 'Deterministic rules are the cheap fast pass. A semantic/classifier layer backs them for the categories that matter most — injection, exfiltration, impersonation.',
  },
];

export const RITVAM_CONTROLS = [
  {
    id: 'model-access',
    category: 'Access',
    title: 'Model Access Control',
    body: 'Control which teams and agents can use which LLMs. Enforce model selection per role, sensitivity level, and cost policy across every workflow.',
  },
  {
    id: 'prompt-policies',
    category: 'Guardrails',
    title: 'Prompt Policies',
    body: 'Standardize and secure prompt templates at the platform level. Block prompt injection, jailbreak attempts, and policy-violating inputs before they reach a model.',
  },
  {
    id: 'data-access',
    category: 'Access',
    title: 'Data Access Policies',
    body: 'Control which agents may read which sources for which tenants. Disconnecting an integration immediately stops its adapter within one poll cycle.',
  },
  {
    id: 'execution-rights',
    category: 'Execution',
    title: 'Agent Execution Rights',
    body: 'Define what each agent may do — not just which model it may use. Block bulk actions, sensitive operations, or cross-tenant requests at the enforcement layer.',
  },
  {
    id: 'approval-workflows',
    category: 'Approvals',
    title: 'Approval Workflows',
    body: 'High-risk and bulk actions pause and request human sign-off before executing. Admins approve or reject from the dashboard; every decision is logged.',
  },
  {
    id: 'human-escalations',
    category: 'Approvals',
    title: 'Human Escalations',
    body: 'Route edge cases, anomalies, and policy violations to human supervisors. Agents surface uncertainty; humans make the final call on sensitive decisions.',
  },
  {
    id: 'audit-trails',
    category: 'Compliance',
    title: 'Audit Trails',
    body: 'Every governance event — policy change, block, approval decision, access denial — writes a durable row. Immutable logs support compliance questionnaires and security reviews.',
  },
  {
    id: 'compliance-controls',
    category: 'Compliance',
    title: 'Compliance Controls',
    body: 'Enforce regulatory and internal policies across all AI activity. Built for BFSI, legal, and regulated enterprise buyers who need evidence-grade governance artifacts.',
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
    body: 'The enterprise\'s explicit knowledge: documents, SOPs, structured records, and indexed copies of selected external data. Responsible for ingestion, chunking, embedding, and retrieval.',
  },
  {
    id: 'memory',
    title: 'Memory Plane',
    body: 'The learned, evolving model of the enterprise and its users: the entity graph, interaction history (episodic memory), and derived preferences and patterns (semantic memory).',
  },
  {
    id: 'telemetry',
    title: 'Telemetry Plane',
    body: 'Events, behavioural signals, dashboards, and governance feeds. This plane is a consumer of the same store and a producer of analytics and risk signals for Ritvam.',
  },
];

export const SUTRA_DATA_FLOWS = [
  {
    id: 'apps-to-sutra',
    title: 'Ritvam.ai Apps → Sutra',
    body: 'SmartRFP, PitchCraft, ContentStudio, and other first-party products emit their events and artifacts through an internal ingestion API with a versioned event schema.',
  },
  {
    id: 'ext-to-context',
    title: 'External Systems → Context',
    body: 'CRM, ERP, ITSM, and similar systems connect through MCP as federated live query — not bulk ingestion. Data stays in the source system.',
  },
  {
    id: 'agents-to-sutra',
    title: 'Agents & Ritvam → Sutra',
    body: 'Sutra exposes itself as an MCP server alongside a native context API. Every agent and AI worker becomes an MCP client of the context layer.',
  },
];

export const SUTRA_BENEFITS = [
  {
    id: 'silos',
    title: 'Eliminate Knowledge Silos',
    body: 'Connect all enterprise data sources — documents, CRM, SOPs, past proposals — into a unified searchable substrate.',
  },
  {
    id: 'workflows',
    title: 'Accelerate Cross-Team Workflows',
    body: 'Context shared across departments means fewer duplicate requests and faster handoffs between sales and delivery.',
  },
  {
    id: 'grounding',
    title: 'Ground AI in Real Business Context',
    body: 'Every AI agent reads from live organisational data instead of hallucinating from training data.',
  },
  {
    id: 'governance',
    title: 'Compliance-Ready Data Governance',
    body: 'Track every context read, enforce access policies per role and sensitivity, and generate SOC 2 / GDPR audit trails.',
  },
  {
    id: 'research',
    title: 'Reduce Research Overhead',
    body: 'Past answers, proposals, verifications, and decisions are instantly retrievable across teams.',
  },
  {
    id: 'intelligence',
    title: 'Continuous Organisational Intelligence',
    body: 'Behavioural signals from every agent interaction feed back into Sutra, making workers increasingly accurate.',
  },
];

export const SUTRA_INTEGRATIONS = [
  {
    id: 'webhooks',
    title: 'Webhooks',
    pico: 'api' as const,
    body: 'Send real-time event notifications to your own endpoints when agents take actions, credits are consumed, or governance policies trigger.',
  },
  {
    id: 'crm',
    title: 'CRM Connectors',
    pico: 'flow' as const,
    body: 'Connect Salesforce, HubSpot, or Zoho CRM so AI workers can read and update records as part of their execution flow.',
  },
  {
    id: 'workflow',
    title: 'Workflow Automation',
    pico: 'dash' as const,
    body: 'Trigger Ritvam.ai agents from Zapier, Make, or n8n workflows — or push agent outputs into your existing automation pipelines.',
  },
  {
    id: 'notifications',
    title: 'Notification Channels',
    pico: 'speed' as const,
    body: 'Route alerts, escalations, and agent summaries to Slack, Microsoft Teams, or email distribution lists.',
  },
  {
    id: 'sso',
    title: 'SSO & Directory Sync',
    pico: 'qa' as const,
    body: 'Connect your IdP (Okta, Azure AD, Google Workspace) for single sign-on and automatic user provisioning.',
  },
  {
    id: 'datasources',
    title: 'Data Sources',
    pico: 'new' as const,
    body: 'Connect SharePoint, Confluence, Notion, or custom knowledge bases to Sutra for grounded agent responses.',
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
    body: 'Every request is scored for complexity and routed to the smallest model capable of handling it. Simple tasks go to Tier 1–2 models. Complex reasoning escalates to Tier 4–5 automatically based on score.',
  },
  {
    id: 'openai-compatible',
    title: 'OpenAI-Compatible API',
    body: 'Drop-in replacement for the OpenAI API. Change one environment variable — base URL to mira.thq.digital/v1 — and your existing OpenAI SDK code works without modification. No application rewrite required.',
  },
  {
    id: 'india-residency',
    title: 'India Data Residency',
    body: 'All inference traffic processed on India-hosted sovereign GPU infrastructure. Customer prompt data stays in India by default. Full DPDP Act alignment for enterprise compliance.',
  },
  {
    id: 'inr-billing',
    title: 'INR-Native Billing',
    body: 'All inference consumption is priced and invoiced in Indian Rupees — no FX exposure, no USD conversion. GST-compliant invoicing built in. Credits are shared with the unified THQ credit wallet.',
  },
  {
    id: 'per-request-metering',
    title: 'Per-Request Metering',
    body: 'Every inference call is logged with model used, tier served, input tokens, and output tokens. Full usage breakdown by model and tier available in Usage History.',
  },
  {
    id: 'embedding-support',
    title: 'Embedding Support',
    body: 'MIRA serves embedding models (nomic-embed-text, BGE-M3) alongside chat completions via an OpenAI-compatible /v1/embeddings endpoint. RAG pipelines and semantic search work without a separate embedding provider.',
  },
];

export const MIRA_LIFECYCLE_STEPS = [
  {
    step: '01',
    title: 'Request arrives at mira.thq.digital/v1',
    body: 'Gateway validates your THQ JWT or MIRA API key. Rate limit checked. OpenAI-compatible request normalised.',
  },
  {
    step: '02',
    title: 'Complexity classifier scores the request',
    body: 'Lightweight rule-based scorer analyses token count, presence of code, reasoning depth, and domain specificity. Produces a 0.0–1.0 composite score.',
  },
  {
    step: '03',
    title: 'Router assigns the optimal model tier',
    body: 'Score maps to Tier 1–5. Customer-set constraints (no_escalation flag, max_tier cap, pinned model) are applied before dispatch.',
  },
  {
    step: '04',
    title: 'Quality validation on the response',
    body: 'MIRA checks for empty responses, refusals, invalid JSON, and truncation. If quality fails, the request escalates to the next tier and retries once.',
  },
  {
    step: '05',
    title: 'Response returned + usage logged',
    body: 'Response headers include X-Mira-Tier and X-Mira-Model for transparency. Usage event written to billing ledger. Credits debited asynchronously.',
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
    body: 'Outbound prospecting at scale. Identifies, qualifies, and engages target accounts with personalised outreach — freeing your sales team for closing conversations.',
  },
  {
    id: 'ai-sales-executive',
    title: 'AI Sales Executive',
    functionArea: 'Sales',
    body: 'Runs the full sales motion from first touch to close. Handles discovery, proposal generation, objection handling, and deal progression autonomously.',
  },
  {
    id: 'ai-support-executive',
    title: 'AI Support Executive',
    functionArea: 'Support',
    body: 'Resolves customer issues end-to-end. Handles tickets, escalates edge cases, and maintains context across the entire customer history.',
  },
  {
    id: 'ai-executive-assistant',
    title: 'AI Executive Assistant',
    functionArea: 'Leadership',
    body: 'Manages calendars, prepares briefs, coordinates meetings, and handles administrative tasks with awareness of business priorities and stakeholder context.',
  },
  {
    id: 'ai-hiring-assistant',
    title: 'AI Hiring Assistant',
    functionArea: 'People Ops',
    body: 'Screens resumes, schedules interviews, communicates with candidates, and tracks pipeline stages without manual coordination overhead.',
  },
  {
    id: 'ai-it-admin',
    title: 'AI IT Admin',
    functionArea: 'IT Operations',
    body: 'Handles access requests, monitors alerts, runs routine maintenance, and logs incidents against defined policy boundaries — 24×7.',
  },
  {
    id: 'ai-finance-executive',
    title: 'AI Finance Executive',
    functionArea: 'Finance',
    body: 'Processes invoices, reconciles accounts, generates reports, and flags anomalies for human review — keeping financial operations moving continuously.',
  },
  {
    id: 'ai-marketing-executive',
    title: 'AI Marketing Executive',
    functionArea: 'Marketing',
    body: 'Creates content, schedules campaigns, tracks performance, and generates creative briefs grounded in brand voice and past performance data.',
  },
];

export const AI_WORKFORCE_PRINCIPLES = [
  {
    id: 'governance-first',
    title: 'Governance-first execution',
    body: "Every action an AI worker takes flows through Ritvam before it executes. Execution rights, data access boundaries, and escalation paths are enforced at the infrastructure level — not by the agent's own judgment.",
  },
  {
    id: 'context-aware',
    title: 'Context-aware by design',
    body: "Workers read from Sutra — the organisation's unified context layer — so responses and actions are grounded in real business knowledge: SOPs, CRM records, past interactions, and live operational data.",
  },
  {
    id: 'mira-powered',
    title: 'MIRA-powered inference',
    body: "Model selection is handled by MIRA, THQ's inference engine. Workers route every request to the right model for the task — no LLM configuration required. MIRA handles complexity scoring, cost routing, and frontier escalation automatically.",
  },
  {
    id: 'human-supervised',
    title: 'Human-supervised autonomy',
    body: 'Edge cases, anomalies, and high-risk actions pause and escalate to human supervisors with full context attached. Workers surface uncertainty rather than guessing — judgment calls stay with humans.',
  },
];

export const AI_WORKFORCE_USE_CASES = [
  {
    id: 'revenue-ops',
    title: 'Revenue Operations at Scale',
    workers: 'AI SDR · AI Sales Executive',
    body: 'AI SDR and Sales Executive handle prospecting, outreach, qualification, and deal progression autonomously — freeing your sales team to focus on closing and relationship-building.',
  },
  {
    id: 'customer-success',
    title: '24×7 Customer Success',
    workers: 'AI Support Executive',
    body: 'AI Support Executive resolves tickets end-to-end with full customer history, reducing wait times and handling volume spikes without additional headcount.',
  },
  {
    id: 'hiring-pipelines',
    title: 'Compliant Hiring Pipelines',
    workers: 'AI Hiring Assistant',
    body: 'AI Hiring Assistant screens candidates, schedules interviews, and tracks pipeline stages — reducing time-to-hire while keeping every step auditable and policy-compliant.',
  },
  {
    id: 'it-operations',
    title: 'Zero-Queue IT Operations',
    workers: 'AI IT Admin',
    body: 'AI IT Admin handles access requests, monitors alerts, runs routine maintenance, and logs incidents against defined policy boundaries around the clock.',
  },
  {
    id: 'financial-operations',
    title: 'Real-Time Financial Operations',
    workers: 'AI Finance Executive',
    body: 'AI Finance Executive processes invoices, reconciles accounts, generates reports, and flags anomalies for human review — keeping financial operations moving continuously.',
  },
  {
    id: 'marketing-execution',
    title: 'Always-On Marketing Execution',
    workers: 'AI Marketing Executive',
    body: 'AI Marketing Executive creates content, schedules campaigns, tracks performance, and generates creative briefs grounded in brand voice and past performance data.',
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



