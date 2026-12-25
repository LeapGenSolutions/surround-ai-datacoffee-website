import type { BentoFeature, ComparisonRow, StatMetric } from './platform';

export const BUSINESS_STATS: StatMetric[] = [
  {
    id: 'models',
    value: 50,
    suffix: '+',
    label: 'Top AI models included',
    detail: 'ChatGPT, Claude, Gemini & private company cloud',
  },
  {
    id: 'cache-hit',
    value: 68,
    suffix: '%',
    label: 'Repeat answers reused',
    detail: 'Stop paying twice when teammates ask similar things',
  },
  {
    id: 'speed',
    value: 4,
    suffix: '×',
    label: 'Faster team answers',
    detail: 'Instant reuse plus fast lookup across your files',
  },
  {
    id: 'cost-savings',
    value: 62,
    suffix: '%',
    label: 'Lower company AI spend',
    detail: 'Replaces separate AI seats and cuts token waste',
  },
  {
    id: 'uptime',
    value: 99.99,
    suffix: '%',
    decimals: 2,
    label: 'Always-on reliability',
    detail: 'Automatically switches if one AI vendor slows down',
  },
];

export interface CostFunnelStep {
  id: string;
  businessLabel: string;
  technicalLabel: string;
  businessNote: string;
  technicalNote: string;
  dropLabel: string;
  remainingPct: number;
  tone: 'start' | 'cut' | 'final';
}

export const COST_FUNNEL_STEPS: CostFunnelStep[] = [
  {
    id: 'raw',
    businessLabel: 'What companies pay today',
    technicalLabel: '100% Raw Direct API Volume',
    businessNote: 'Full documents resent every chat, duplicate team questions, and multiple AI seat bills',
    technicalNote: 'Unoptimized prompts, full-file stuffing, zero caching, single-provider list pricing',
    dropLabel: '100% baseline',
    remainingPct: 100,
    tone: 'start',
  },
  {
    id: 'reuse',
    businessLabel: 'Smart Team Reuse',
    technicalLabel: 'Permission-Scoped Semantic & Prompt Cache',
    businessNote: 'When teammates ask similar questions, DataCoffee reuses the verified answer at $0 extra AI cost',
    technicalNote: 'Workspace-isolated cosine lookup (42ms) + provider prefix caching eliminates repeat inference',
    dropLabel: '-35% saved',
    remainingPct: 65,
    tone: 'cut',
  },
  {
    id: 'search',
    businessLabel: 'Smart File Reading',
    technicalLabel: 'Adaptive Hybrid RAG + Semantic Reranking',
    businessNote: 'Instead of sending an entire 100-page PDF, only the 2 matching paragraphs go to the AI',
    technicalNote: 'BM25 + dense vector retrieval + semantic reranker + conversation compaction',
    dropLabel: '-20% saved',
    remainingPct: 45,
    tone: 'cut',
  },
  {
    id: 'routing',
    businessLabel: 'Right-Sized AI Choice',
    technicalLabel: 'Cost-Aware Model Selection & Budgets',
    businessNote: 'Everyday tasks use fast, low-cost models while complex strategy uses flagship AI',
    technicalNote: 'Model registry tiering, max-token sizing, and workspace budget caps',
    dropLabel: '-7% saved',
    remainingPct: 38,
    tone: 'cut',
  },
  {
    id: 'final',
    businessLabel: 'What you pay with DataCoffee',
    technicalLabel: 'Effective Billed Inference Footprint',
    businessNote: 'Same or better answer quality — with 62% of wasted AI spend eliminated automatically',
    technicalNote: '62% lower token footprint with higher citation accuracy and full W3C cost attribution',
    dropLabel: 'Only 38% billed',
    remainingPct: 38,
    tone: 'final',
  },
];

export interface DepartmentView {
  id: string;
  tab: string;
  role: string;
  headline: string;
  beforeTitle: string;
  beforePoints: string[];
  afterTitle: string;
  afterPoints: string[];
  examplePrompt: string;
  exampleOutcome: string;
  kpis: { value: string; label: string }[];
}

export const DEPARTMENT_VIEWS: DepartmentView[] = [
  {
    id: 'leadership-finance',
    tab: 'Leadership & Finance',
    role: 'CEO · CFO · COO',
    headline: 'Replace 5 separate AI vendor bills with one predictable, governed platform.',
    beforeTitle: 'Without DataCoffee',
    beforePoints: [
      'Paying $20–$30/seat across ChatGPT, Claude, and Gemini for overlapping employees',
      'Zero visibility into which teams use AI or whether it delivers ROI',
      'No spending guardrails — surprise bills when usage spikes',
    ],
    afterTitle: 'With DataCoffee',
    afterPoints: [
      'One pooled platform for every model — pay for real work, not idle seats',
      'Live executive dashboard showing spend, savings, and adoption by department',
      'Automatic 60%+ reduction in wasted AI cost with hard monthly budgets',
    ],
    examplePrompt: 'Show our quarterly AI spend by department and top cost-saving workflows.',
    exampleOutcome: 'Instant executive summary with pooled spend breakdown and budget forecast.',
    kpis: [
      { value: '62%', label: 'Lower total AI spend' },
      { value: '1 Bill', label: 'Instead of 4–6 vendors' },
      { value: '< 30d', label: 'Typical payback time' },
    ],
  },
  {
    id: 'sales-marketing',
    tab: 'Sales & Marketing',
    role: 'Revenue · Account Execs · Growth',
    headline: 'Write sharper proposals from past winning deals — using the best AI for each task.',
    beforeTitle: 'Without DataCoffee',
    beforePoints: [
      'Copy-pasting customer decks into consumer chat apps manually',
      'Stuck with one AI model even when another writes much better copy',
      'Risk of accidentally sharing confidential client pricing externally',
    ],
    afterTitle: 'With DataCoffee',
    afterPoints: [
      'Shared team spaces keep playbooks, past RFPs, and case studies ready to ask',
      'Compare two top AI models side by side and pick the strongest draft in seconds',
      'Automatic privacy shield strips client contacts and sensitive deal terms first',
    ],
    examplePrompt: 'Draft a 1-page renewal proposal using our Q3 Healthcare Case Study and pricing rules.',
    exampleOutcome: 'Side-by-side drafts from Claude and GPT, grounded in your real decks with links.',
    kpis: [
      { value: '3.5×', label: 'Faster proposal drafts' },
      { value: '2-Way', label: 'Side-by-side AI compare' },
      { value: '100%', label: 'On-brand source grounding' },
    ],
  },
  {
    id: 'legal-hr',
    tab: 'Legal, HR & Compliance',
    role: 'General Counsel · People Ops · Risk',
    headline: 'Search policies and contracts safely — with automatic privacy redaction built in.',
    beforeTitle: 'Without DataCoffee',
    beforePoints: [
      'Employees paste employee names, SSNs, or contract clauses into public AI tools',
      'No audit trail showing who asked what or which document an answer came from',
      'Long legal PDFs and scanned agreements are painful to review manually',
    ],
    afterTitle: 'With DataCoffee',
    afterPoints: [
      'Personal details, emails, and secrets are automatically masked before leaving your workspace',
      'Every answer links straight back to the exact contract or handbook file',
      'Private Azure cloud option keeps sensitive company records inside your own boundary',
    ],
    examplePrompt: 'Compare indemnification clauses across our 2025 enterprise vendor agreements.',
    exampleOutcome: 'Clause-by-clause summary with clickable source citations and zero raw PII egress.',
    kpis: [
      { value: 'Auto', label: 'Privacy redaction shield' },
      { value: '100%', label: 'Cited document proof' },
      { value: 'Full', label: 'Compliance audit trail' },
    ],
  },
  {
    id: 'ops-support',
    tab: 'Operations & Support',
    role: 'Customer Ops · Supply Chain · IT Desk',
    headline: 'Turn thousands of SOPs, PDFs, and scanned manuals into instant answers.',
    beforeTitle: 'Without DataCoffee',
    beforePoints: [
      'Agents waste 15+ minutes digging through SharePoint folders, emails, and PDFs',
      'When an AI vendor has an outage, team workflows grind to a halt',
      'Scanned forms and image attachments cannot be searched at all',
    ],
    afterTitle: 'With DataCoffee',
    afterPoints: [
      'Even scanned PDFs, slides, and images become instantly searchable',
      'If one AI vendor is busy, DataCoffee switches to a backup automatically in milliseconds',
      'Common team questions return from Smart Reuse instantaneously at $0 extra cost',
    ],
    examplePrompt: 'What is the escalation checklist for a Tier-2 regional warehouse outage?',
    exampleOutcome: 'Instant answer pulled from the latest SOP — verified and ready in under a second.',
    kpis: [
      { value: '4×', label: 'Faster ticket answers' },
      { value: '99.99%', label: 'Always-on availability' },
      { value: 'Scans', label: 'PDF & image reading built in' },
    ],
  },
  {
    id: 'it-engineering',
    tab: 'IT & Engineering',
    role: 'CTO · Platform · Security',
    headline: 'Eliminate shadow AI with one governed gateway, private Azure stack, and open APIs.',
    beforeTitle: 'Without DataCoffee',
    beforePoints: [
      'Every team integrates different AI SDKs, keys, and billing accounts separately',
      'Hard to enforce rate limits, PII policies, or unified tracing across apps',
      'No easy way to combine frontier APIs with private Azure deployments',
    ],
    afterTitle: 'With DataCoffee',
    afterPoints: [
      'Single API gateway with automatic 429/5xx failover, BYOK, and Key Vault custody',
      'Bicep templates deploy privately into your Azure subscription with Entra ID SSO',
      'Native OAuth 2.1 MCP tool servers, semantic caching, and OpenTelemetry traces',
    ],
    examplePrompt: 'Route production traffic to Azure Foundry GPT-4o with Claude Sonnet automatic failover.',
    exampleOutcome: 'Zero-downtime inference with W3C traces, budget caps, and full auditability.',
    kpis: [
      { value: '0', label: 'API keys in app code' },
      { value: '1 API', label: 'Every model & private cloud' },
      { value: 'W3C', label: 'End-to-end trace visibility' },
    ],
  },
];

export interface BridgeLayer {
  tier: string;
  businessTitle: string;
  technicalTitle: string;
  businessSubtitle: string;
  technicalSubtitle: string;
  businessNodes: { label: string; note: string }[];
  technicalNodes: { label: string; note: string }[];
  accent: 'top' | 'core' | 'bottom';
}

export const PLATFORM_BRIDGE_LAYERS: BridgeLayer[] = [
  {
    tier: 'Layer 01 · For Every Employee',
    businessTitle: 'The Everyday Team Workspace',
    technicalTitle: 'Workspace UI, Model Arena & Voice',
    businessSubtitle: 'What routers and cloud hosts don’t give you: an intuitive home your entire company can use on day one.',
    technicalSubtitle: 'Shared project spaces, side-by-side ELO benchmarking, document ingestion, deep research, and live audio.',
    accent: 'top',
    businessNodes: [
      { label: 'One AI Chat', note: 'Switch models in 1 click' },
      { label: 'Company Files', note: 'PDFs, Word, scans & Gmail' },
      { label: 'Compare AI', note: 'See 2 models side by side' },
      { label: 'Voice & Research', note: 'Speak or run deep briefs' },
    ],
    technicalNodes: [
      { label: 'Multi-Model Chat', note: 'Streaming SSE + model badges' },
      { label: 'Document RAG + OCR', note: 'Azure Doc Intelligence layout' },
      { label: 'Model Arena', note: 'TTFT, tok/s & global ELO' },
      { label: 'Voice & Deep Research', note: 'Autonomous multi-step plans' },
    ],
  },
  {
    tier: 'Layer 02 · DataCoffee Smart Core',
    businessTitle: 'Automatic Cost Saver, Privacy Shield & Backup Engine',
    technicalTitle: 'Optimization, Guardrails & Failover Gateway',
    businessSubtitle: 'Works silently behind every question to save 60%+ on AI bills, hide sensitive data, and prevent downtime.',
    technicalSubtitle: 'Runs in-path on every turn before upstream dispatch to cut tokens, scrub PII, and guarantee resilience.',
    accent: 'core',
    businessNodes: [
      { label: 'Smart Reuse', note: 'Instant repeat answers ($0)' },
      { label: 'Privacy Shield', note: 'Auto-masks sensitive info' },
      { label: 'Auto-Backup', note: 'Never stops when AI is busy' },
      { label: 'Spend Controls', note: 'Budgets & team visibility' },
    ],
    technicalNodes: [
      { label: 'Semantic + Prompt Cache', note: 'RBAC-scoped + atomic purge' },
      { label: 'Presidio + RAG Gating', note: 'Pre-egress PII redaction' },
      { label: '429/5xx Auto-Fallback', note: '<80ms failover + pinning' },
      { label: 'Rate Limits & OTel', note: 'Sliding window + W3C spans' },
    ],
  },
  {
    tier: 'Layer 03 · For IT & Cloud',
    businessTitle: 'Every AI Provider, Your Private Cloud & Connected Tools',
    technicalTitle: 'Multi-Provider Inference, Azure Bicep & MCP Ecosystem',
    businessSubtitle: 'Connect the world’s best AI models, keep sensitive work inside your private Azure cloud, and plug in company apps.',
    technicalSubtitle: 'Unified FastAPI gateway over frontier APIs, dedicated Foundry deployments, Databricks GPU jobs, and OAuth 2.1 MCP.',
    accent: 'bottom',
    businessNodes: [
      { label: 'All Top AI Models', note: '50+ leading models in 1 hub' },
      { label: 'Private Azure Cloud', note: 'Your files stay in your cloud' },
      { label: 'Connected Apps', note: 'Email, Docs, Tickets & CRM' },
      { label: 'Full Audit Trail', note: 'Know who asked what & cost' },
    ],
    technicalNodes: [
      { label: 'Unified LLM Gateway', note: 'BYOK + Key Vault RBAC' },
      { label: 'Azure AI Foundry + Bicep', note: 'HA Search + Cosmos PITR' },
      { label: 'OAuth 2.1 MCP Servers', note: 'DCR + PKCE tool calling' },
      { label: 'Databricks GPU & Ops', note: 'Autoscale jobs & handoffs' },
    ],
  },
];

export const BUSINESS_BENTO: BentoFeature[] = [
  {
    id: 'routing-fallback',
    tag: 'Always-On Reliability',
    title: 'Never lose work when an AI vendor slows down or goes offline',
    description:
      'Use OpenAI, Claude, Gemini, xAI, and your private cloud from one place. If one provider hits traffic limits or has an outage, DataCoffee smoothly switches to another approved AI — and clearly tells you which one answered.',
    metric: '99.99% always-on uptime',
    span: 'wide',
    highlights: ['Zero broken workflows', 'Clear model labels', 'No vendor lock-in'],
  },
  {
    id: 'semantic-cache',
    tag: 'Automatic Cost Savings',
    title: 'Don’t pay twice for the same question',
    description:
      'When teammates ask similar questions, DataCoffee recognizes the match within your team’s private space and answers instantly at $0 extra AI cost.',
    metric: 'Up to 68% fewer AI charges',
    highlights: ['Private to each team', 'Updates when files change', 'Live savings tracker'],
  },
  {
    id: 'deployments-autoscale',
    tag: 'Private Company Cloud',
    title: 'Run securely inside your own Azure cloud at any scale',
    description:
      'Keep your most sensitive files and AI models inside your own private Azure environment — scaling automatically as your company grows.',
    metric: '100% Azure cloud ready',
    highlights: ['Private company models', 'Scales with team demand', 'Zero duplicate setup'],
  },
  {
    id: 'observability',
    tag: 'Executive Clarity',
    title: 'See exact AI spend, savings, and adoption across every department',
    description:
      'Stop guessing where your AI budget goes. One clear dashboard shows which teams use AI most, which models deliver the best value, and how much DataCoffee saved you this month.',
    metric: '100% spend transparency',
    span: 'wide',
    highlights: ['Cost by team & model', 'Real-time savings ledger', 'Full activity audit trail'],
  },
  {
    id: 'guardrails-redaction',
    tag: 'Built-In Privacy Shield',
    title: 'Hide customer names, emails, and secrets automatically',
    description:
      'Before any question reaches an external AI model, DataCoffee automatically strips personal details and sensitive keys so nothing leaks by mistake.',
    metric: 'Automatic on every chat',
    highlights: ['No manual redaction needed', 'Document access rules', 'Compliance-ready logs'],
  },
  {
    id: 'mcp-agent-ops',
    tag: 'Connected Tools & Workflows',
    title: 'Connect Gmail, SharePoint, Jira, and company workflows safely',
    description:
      'Give teams secure access to the tools they already work in — with employee-level permissions, scheduled tasks, and human approvals.',
    metric: 'Works with your apps',
    highlights: ['Per-employee permissions', 'Automated follow-ups', 'Human approval steps'],
  },
  {
    id: 'rate-limits-byok',
    tag: 'Flexible Billing & Control',
    title: 'Bring your own AI accounts or use one pooled company budget',
    description:
      'Use your existing vendor keys safely stored in Azure Key Vault, or put the whole company on one shared budget with automatic spending caps.',
    metric: 'No surprise AI bills',
    highlights: ['Use existing vendor keys', 'Department spend caps', 'Replace 5 subscriptions'],
  },
  {
    id: 'rag-ocr',
    tag: 'Instant File Intelligence',
    title: 'Ask questions across PDFs, slides, spreadsheets, and paper scans',
    description:
      'Upload documents or scans and get sharp, trustworthy answers that link directly back to the source files — without reading hundreds of pages.',
    metric: 'Up to 64% less noise',
    highlights: ['Reads scanned images', 'Clickable source links', 'Never guesses unreadable files'],
  },
];

export const BUSINESS_COMPARISON_ROWS: ComparisonRow[] = [
  {
    capability: 'Cuts Company AI Bill Automatically (Smart Reuse + Smart File Reading)',
    datacoffee: 'Built-in (Saves ~62%)',
    gatewayOnly: 'Pays full price',
    inferenceOnly: 'Manual engineering',
    chatAppOnly: 'Fixed per-seat fees',
    highlight: true,
  },
  {
    capability: 'Sharper Answers Grounded in Your Company Files & Scans',
    datacoffee: 'Built-in + clickable proof',
    gatewayOnly: 'Not included',
    inferenceOnly: 'Not included',
    chatAppOnly: 'Basic file uploads',
    highlight: true,
  },
  {
    capability: 'Never Stops Working When an AI Vendor Slows Down',
    datacoffee: 'Auto-switches cleanly',
    gatewayOnly: 'Built-in',
    inferenceOnly: 'Single host risk',
    chatAppOnly: 'Stuck on 1 vendor',
  },
  {
    capability: 'Usable by Every Employee (Sales, Legal, Finance, Ops) — Not Just Coders',
    datacoffee: 'Complete team workspace',
    gatewayOnly: 'Developers only',
    inferenceOnly: 'Developers only',
    chatAppOnly: 'Single-model chat only',
    highlight: true,
  },
  {
    capability: 'Automatic Privacy Shield (Hides Customer Names, Emails & Secrets)',
    datacoffee: 'Built-in on every turn',
    gatewayOnly: 'Limited / extra tool',
    inferenceOnly: 'Build it yourself',
    chatAppOnly: 'Vendor default only',
  },
  {
    capability: 'Private Company Cloud Option (Dedicated Azure Deployment)',
    datacoffee: 'Ready out of the box',
    gatewayOnly: 'Shared proxy only',
    inferenceOnly: 'Built-in',
    chatAppOnly: 'Vendor cloud only',
  },
  {
    capability: 'Executive Spend, Savings & Adoption Visibility by Department',
    datacoffee: 'Full ROI & audit dashboard',
    gatewayOnly: 'Technical logs only',
    inferenceOnly: 'Server metrics only',
    chatAppOnly: 'Basic seat counts',
  },
  {
    capability: 'Connected Company Apps (Gmail, SharePoint, Jira, CRM) & Workflows',
    datacoffee: 'Built-in with permissions',
    gatewayOnly: 'Not included',
    inferenceOnly: 'Code-only',
    chatAppOnly: 'Limited connectors',
  },
];
