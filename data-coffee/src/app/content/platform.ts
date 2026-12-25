export interface StatMetric {
  id: string;
  value: number;
  prefix?: string;
  suffix: string;
  decimals?: number;
  label: string;
  detail: string;
}

export const HERO_STATS: StatMetric[] = [
  {
    id: 'models',
    value: 50,
    suffix: '+',
    label: 'Frontier & dedicated models',
    detail: 'OpenAI, Anthropic, Google, xAI & Azure Foundry',
  },
  {
    id: 'cache-hit',
    value: 68,
    suffix: '%',
    label: 'Semantic cache hit rate',
    detail: 'Permission-scoped per workspace & role',
  },
  {
    id: 'latency',
    value: 42,
    suffix: 'ms',
    label: 'Cached response latency',
    detail: 'Sub-180ms TTFT on routed live inference',
  },
  {
    id: 'token-savings',
    value: 62,
    suffix: '%',
    label: 'Lower token consumption',
    detail: 'Adaptive RAG, compaction & prompt caching',
  },
  {
    id: 'uptime',
    value: 99.99,
    suffix: '%',
    decimals: 2,
    label: 'Effective gateway uptime',
    detail: 'Automatic 429/5xx multi-provider failover',
  },
];

export type GatewayScenarioId = 'cache-hit' | 'optimized-route' | 'provider-outage';

export interface GatewayHop {
  id: string;
  stage: string;
  label: string;
  detail: string;
  status: 'active' | 'hit' | 'failed' | 'fallback' | 'skipped';
  latencyMs: number;
}

export interface GatewayScenario {
  id: GatewayScenarioId;
  label: string;
  badge: string;
  headline: string;
  summary: string;
  telemetry: {
    ttft: string;
    tokensSent: string;
    tokenReduction: string;
    providerUsed: string;
    cacheStatus: string;
    traceId: string;
  };
  hops: GatewayHop[];
}

export const GATEWAY_SCENARIOS: GatewayScenario[] = [
  {
    id: 'cache-hit',
    label: 'Semantic Cache Hit',
    badge: '42ms · $0.00 upstream',
    headline: 'Repeat questions resolve before a provider is ever billed.',
    summary:
      'DataCoffee embeds the incoming query, verifies workspace RBAC permissions, and returns a validated semantic cache match in 42ms, eliminating upstream token spend.',
    telemetry: {
      ttft: '42 ms',
      tokensSent: '0 upstream',
      tokenReduction: '-100% billable tokens',
      providerUsed: 'Workspace Semantic Cache',
      cacheStatus: 'HIT (0.96 similarity)',
      traceId: '00-7f9a3e41b2c8910d-42a1c9e0-01',
    },
    hops: [
      { id: 'auth', stage: '01 Edge', label: 'Auth & Rate Limit', detail: 'Entra / API key + sliding-window quota', status: 'active', latencyMs: 6 },
      { id: 'redact', stage: '02 Guardrails', label: 'Presidio Redaction', detail: 'PII & secret scan passed cleanly', status: 'active', latencyMs: 9 },
      { id: 'cache', stage: '03 Optimization', label: 'Semantic Cache Lookup', detail: 'Scoped match found (0.96 cosine)', status: 'hit', latencyMs: 21 },
      { id: 'router', stage: '04 Inference', label: 'Model Router', detail: 'Bypassed: zero upstream tokens burned', status: 'skipped', latencyMs: 0 },
      { id: 'trace', stage: '05 Observe', label: 'Stream & OTel Trace', detail: 'Efficiency ledger + audit span recorded', status: 'active', latencyMs: 6 },
    ],
  },
  {
    id: 'optimized-route',
    label: 'Optimized Inference',
    badge: '165ms TTFT · -64% tokens',
    headline: 'Compact context, ranked passages, and low-latency routing on every turn.',
    summary:
      'On a cache miss, DataCoffee retrieves only the top-ranked passages, compacts conversation history, strips sensitive entities, and routes to the fastest approved model.',
    telemetry: {
      ttft: '165 ms',
      tokensSent: '1,420 (vs 3,950 raw)',
      tokenReduction: '-64% prompt tokens',
      providerUsed: 'Claude Sonnet 4.6 · Streaming',
      cacheStatus: 'MISS -> Stored',
      traceId: '00-3c8d901a4e5b772f-91b0a3d4-01',
    },
    hops: [
      { id: 'auth', stage: '01 Edge', label: 'Auth & Budget Check', detail: 'Workspace quota & rate limit verified', status: 'active', latencyMs: 7 },
      { id: 'rag', stage: '02 Grounding', label: 'Hybrid RAG + Rerank', detail: 'Top 4 passages selected, 64% trimmed', status: 'hit', latencyMs: 38 },
      { id: 'redact', stage: '03 Guardrails', label: 'Redaction & Policy', detail: '2 emails & 1 secret masked pre-egress', status: 'active', latencyMs: 11 },
      { id: 'router', stage: '04 Inference', label: 'Smart Router -> Primary', detail: 'Dispatched with prompt caching enabled', status: 'active', latencyMs: 98 },
      { id: 'trace', stage: '05 Observe', label: 'Cited Stream + Trace', detail: 'Tokens, latency & source citations logged', status: 'active', latencyMs: 11 },
    ],
  },
  {
    id: 'provider-outage',
    label: 'Provider Outage (429 Fallback)',
    badge: 'Zero downtime · Auto-recovered',
    headline: 'When an upstream provider hits 429 or 5xx, traffic fails over in milliseconds.',
    summary:
      'Instead of failing the user or stalling an agent pipeline, the gateway detects upstream throttling, re-routes to the next approved deployment, and badges the answering model.',
    telemetry: {
      ttft: '228 ms',
      tokensSent: '1,510 optimized',
      tokenReduction: '0 failed requests',
      providerUsed: 'Azure Foundry GPT-4o (Fallback)',
      cacheStatus: 'Fallback Active',
      traceId: '00-9a1f62d0c4e8123b-66e7f2a9-01',
    },
    hops: [
      { id: 'auth', stage: '01 Edge', label: 'Auth & Guardrails', detail: 'Policy, redaction & budget cleared', status: 'active', latencyMs: 16 },
      { id: 'primary', stage: '02 Primary', label: 'Primary Provider', detail: 'HTTP 429 Too Many Requests detected', status: 'failed', latencyMs: 62 },
      { id: 'failover', stage: '03 Recovery', label: 'Auto-Fallback Policy', detail: 'Instant switch to approved backup', status: 'fallback', latencyMs: 18 },
      { id: 'secondary', stage: '04 Backup', label: 'Azure AI Foundry', detail: 'Dedicated deployment answered 200 OK', status: 'hit', latencyMs: 121 },
      { id: 'trace', stage: '05 Observe', label: 'Transparent Attribution', detail: 'Model badge + failover span emitted', status: 'active', latencyMs: 11 },
    ],
  },
];

export interface BentoFeature {
  id: string;
  tag: string;
  title: string;
  description: string;
  metric: string;
  span?: 'wide' | 'normal';
  highlights: string[];
}

export const PRODUCTION_BENTO: BentoFeature[] = [
  {
    id: 'routing-fallback',
    tag: 'Routing & Resilience',
    title: 'Multi-provider routing with automatic 429/5xx failover',
    description:
      'Route across OpenAI, Anthropic, Google, xAI, and Azure AI Foundry through a unified gateway. When an upstream stalls or rate-limits, traffic shifts to an approved backup automatically and always discloses which model answered.',
    metric: '99.99% effective availability',
    span: 'wide',
    highlights: ['Zero silent switches', 'Model registry pinning', 'Latency-aware selection'],
  },
  {
    id: 'semantic-cache',
    tag: 'Token Optimization',
    title: 'Permission-scoped semantic cache',
    description:
      'Answer semantically equivalent questions directly from a workspace-isolated cache with atomic invalidation whenever documents update.',
    metric: 'Up to 68% fewer upstream calls',
    highlights: ['RBAC-scoped keys', 'Atomic invalidation', 'Live hit-rate telemetry'],
  },
  {
    id: 'deployments-autoscale',
    tag: 'Dedicated Compute',
    title: 'Dedicated deployments & autoscaling cloud infra',
    description:
      'Run private Azure AI Foundry deployments alongside serverless Cosmos DB, HA Azure AI Search replicas, and autoscaling Databricks GPU agent pools provisioned via Bicep.',
    metric: 'Zero-duplicate Bicep IaC',
    highlights: ['Dedicated Foundry endpoints', 'Autoscaling worker pools', 'HA search replicas'],
  },
  {
    id: 'observability',
    tag: 'Full-Stack Observability',
    title: 'W3C traces, OpenTelemetry & efficiency ledger',
    description:
      'Every turn emits correlated W3C traceparent spans, TTFT, throughput, cache hits, fallback events, and atomic cost attribution per user, team, and model.',
    metric: '100% request traceability',
    span: 'wide',
    highlights: ['OpenTelemetry native', 'System health dashboard', 'Per-token spend ledger'],
  },
  {
    id: 'guardrails-redaction',
    tag: 'Runtime Security',
    title: 'Presidio PII redaction & RAG gating',
    description:
      'Automatically detect and scrub personal data, credentials, and restricted snippets before prompts ever cross a provider boundary.',
    metric: 'Pre-egress protection',
    highlights: ['Presidio entity stripping', 'Document classification', 'Audit trail'],
  },
  {
    id: 'mcp-agent-ops',
    tag: 'Tools & Orchestration',
    title: 'Remote MCP servers (OAuth 2.1) & agent ops',
    description:
      'Connect native and remote MCP tool servers with OAuth 2.1 + DCR + PKCE, and manage background jobs, triggers, and human handoffs.',
    metric: 'OAuth 2.1 + PKCE native',
    highlights: ['Dynamic tool discovery', 'Jobs & triggers', 'Human-in-the-loop handoffs'],
  },
  {
    id: 'rate-limits-byok',
    tag: 'Control & Customization',
    title: 'BYOK, sliding-window rate limits & budgets',
    description:
      'Bring your own provider keys stored in Azure Key Vault or use pooled workspace credits with distributed rate limiting and hard spend guards.',
    metric: 'Zero keys in code',
    highlights: ['Azure Key Vault RBAC', 'Distributed rate limits', 'Atomic credit ledger'],
  },
  {
    id: 'rag-ocr',
    tag: 'Document Intelligence',
    title: 'Hybrid RAG, semantic reranking & Azure OCR',
    description:
      'Extract scans, PDFs, Office files, and images via Document Intelligence, index with dense + BM25 vectors, and send only top-ranked passages.',
    metric: 'Up to 64% smaller prompts',
    highlights: ['Scanned PDF & image OCR', 'Atomic index go-live', 'Source-level citations'],
  },
];

export interface UseCaseItem {
  id: string;
  tab: string;
  eyebrow: string;
  headline: string;
  description: string;
  pipeline: string[];
  metrics: { value: string; label: string }[];
  capabilities: string[];
}

export const USE_CASES: UseCaseItem[] = [
  {
    id: 'high-throughput-gateway',
    tab: 'High-Throughput AI Apps',
    eyebrow: 'Infrastructure & Optimization',
    headline: 'Cut inference bills and eliminate provider outages in production apps.',
    description:
      'Place DataCoffee in front of every LLM call to absorb traffic spikes, resolve repeat prompts from semantic cache in 42ms, compact bloated histories, and fail over automatically on upstream 429s.',
    pipeline: ['App Request', 'Sliding Rate Limit', 'Semantic Cache', 'Smart Failover', 'OTel Trace'],
    metrics: [
      { value: '-62%', label: 'Token spend' },
      { value: '42ms', label: 'Cache hit latency' },
      { value: '99.99%', label: 'Routed uptime' },
    ],
    capabilities: [
      'Unified multi-provider streaming & non-streaming gateway',
      'Prompt caching + permission-scoped semantic cache',
      'Distributed sliding-window rate limits & budget caps',
    ],
  },
  {
    id: 'enterprise-rag',
    tab: 'Enterprise Knowledge & RAG',
    eyebrow: 'Precision Grounding',
    headline: 'Turn millions of PDFs, scans, and emails into cited, low-token answers.',
    description:
      'Ingest native docs and scanned files with Azure Document Intelligence OCR, index into hybrid BM25 + vector search, and send only the highest-ranked passages so models answer accurately at a fraction of the token cost.',
    pipeline: ['OCR & Chunk', 'Hybrid Vector + BM25', 'Semantic Rerank', 'Presidio Redact', 'Cited Answer'],
    metrics: [
      { value: '-64%', label: 'Context tokens sent' },
      { value: '3.2x', label: 'Higher citation precision' },
      { value: '0', label: 'Half-indexed reads' },
    ],
    capabilities: [
      'Automatic text-layer vs. Azure Document Intelligence OCR routing',
      'Atomic index manifest swaps so updates never serve partial files',
      'Gmail, SharePoint & enterprise connector grounding with RBAC',
    ],
  },
  {
    id: 'agent-workflows',
    tab: 'Agents & MCP Workflows',
    eyebrow: 'Extensible Automation',
    headline: 'Run tool-calling agents with OAuth 2.1 MCP servers, jobs, and human handoffs.',
    description:
      'Equip agents with discovered MCP tools, autonomous deep research, scheduled triggers, and Databricks GPU/ETL pipelines, all monitored in one operational trace dashboard.',
    pipeline: ['Trigger / Event', 'MCP Tool Discovery', 'Multi-Model Execution', 'Guardrail Check', 'Handoff / Audit'],
    metrics: [
      { value: 'OAuth 2.1', label: 'PKCE + DCR MCP auth' },
      { value: 'Full', label: 'W3C span tracing' },
      { value: 'Real-time', label: 'Human escalation' },
    ],
    capabilities: [
      'Native & remote MCP servers with per-user OAuth grants',
      'Background job orchestration, event triggers & approvals',
      'Structured tool calling with per-step cost & latency logging',
    ],
  },
  {
    id: 'org-workspace',
    tab: 'Governed Team Workspace',
    eyebrow: 'The DataCoffee Difference',
    headline: 'Give 1,000+ employees every frontier model in one governed workspace.',
    description:
      'Unlike developer-only routers or GPU hosts, DataCoffee pairs its optimization gateway with a complete team workspace: shared project spaces, side-by-side Model Arena with ELO benchmarks, voice input, and transparent spend visibility.',
    pipeline: ['Entra / Google SSO', 'Shared Workspace', 'Model Arena ELO', 'Pooled Credits', 'Usage Dashboard'],
    metrics: [
      { value: '1', label: 'Unified workspace & bill' },
      { value: '50+', label: 'Models side by side' },
      { value: '100%', label: 'Spend & audit clarity' },
    ],
    capabilities: [
      'Default & custom project workspaces with role-based sharing',
      'Side-by-side Model Arena measuring latency, tok/s & global ELO',
      'Live voice dictation, deep research & personal context memory',
    ],
  },
];

export interface ComparisonRow {
  capability: string;
  datacoffee: string;
  gatewayOnly: string;
  inferenceOnly: string;
  chatAppOnly: string;
  highlight?: boolean;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    capability: 'Reduced Token Consumption (Semantic Cache + Compaction + Adaptive RAG)',
    datacoffee: 'Built-in, three layers',
    gatewayOnly: 'Pass-through only',
    inferenceOnly: 'Manual setup',
    chatAppOnly: 'None',
    highlight: true,
  },
  {
    capability: 'Higher-Efficiency Output (Hybrid Reranking + Model Arena ELO)',
    datacoffee: 'Built-in + live ELO telemetry',
    gatewayOnly: 'Basic rankings',
    inferenceOnly: 'No grounding layer',
    chatAppOnly: 'Single vendor',
    highlight: true,
  },
  {
    capability: 'Multi-Provider Routing & Automatic 429/5xx Failover',
    datacoffee: 'Built-in + transparent badge',
    gatewayOnly: 'Built-in',
    inferenceOnly: 'Single host',
    chatAppOnly: 'Locked to 1 provider',
  },
  {
    capability: 'Dedicated Deployments & Autoscaling Cloud / GPU Pipelines',
    datacoffee: 'Azure Foundry + Bicep + GPU jobs',
    gatewayOnly: 'Hosted proxy only',
    inferenceOnly: 'Built-in',
    chatAppOnly: 'None',
  },
  {
    capability: 'Full Observability (W3C Traces, OpenTelemetry, Efficiency Ledger)',
    datacoffee: 'End-to-end app -> model spans',
    gatewayOnly: 'Request logs only',
    inferenceOnly: 'Infra metrics only',
    chatAppOnly: 'Basic seat counts',
  },
  {
    capability: 'Runtime Guardrails & Automatic PII / Secret Redaction',
    datacoffee: 'Presidio redaction + RAG gating',
    gatewayOnly: 'Limited / external',
    inferenceOnly: 'DIY',
    chatAppOnly: 'Vendor default',
  },
  {
    capability: 'Native MCP Servers (OAuth 2.1 + PKCE), Jobs & Human Handoffs',
    datacoffee: 'Built-in platform',
    gatewayOnly: 'None',
    inferenceOnly: 'Code-only pipelines',
    chatAppOnly: 'Limited plugins',
  },
  {
    capability: 'BYOK, Key Vault RBAC & Distributed Sliding-Window Rate Limits',
    datacoffee: 'Full BYOK + pooled credits',
    gatewayOnly: 'BYOK supported',
    inferenceOnly: 'Dedicated billing',
    chatAppOnly: 'Per-seat only',
  },
  {
    capability: 'Complete Team Workspace (Chat, Docs, OCR, Voice, Model Arena)',
    datacoffee: 'Included out of the box',
    gatewayOnly: 'API only',
    inferenceOnly: 'API only',
    chatAppOnly: 'Single-model chat',
    highlight: true,
  },
];

export interface PlatformPillar {
  eyebrow: string;
  title: string;
  summary: string;
  bullets: string[];
  metricLabel: string;
  metricValue: string;
}

export const BUSINESS_PILLARS: PlatformPillar[] = [
  {
    eyebrow: 'Stay online',
    title: 'Work continues when a model is down',
    summary: 'Your team uses the leading AI models in one place. If one is busy or down, an approved backup answers.',
    bullets: [
      'You always see which model answered',
      'You choose which models each team can use',
      'Pay through us or use your own provider accounts',
    ],
    metricLabel: 'If a model fails',
    metricValue: 'Auto-switch',
  },
  {
    eyebrow: 'Spend less',
    title: 'Stop paying twice for the same answer',
    summary: 'Repeat questions and oversized files waste AI budget. DataCoffee trims both before a model is called.',
    bullets: [
      'Repeat answers are reused inside your team',
      'Only the pages that matter are sent',
      'Long chats are shortened automatically',
    ],
    metricLabel: 'Ways to cut waste',
    metricValue: '3',
  },
  {
    eyebrow: 'Protect your data',
    title: 'Run it inside your own cloud',
    summary: 'Use hosted models, or keep everything in your own Azure environment. The workspace stays the same for your team.',
    bullets: [
      'Private models in your Azure account',
      'Names and keys hidden before a request leaves',
      'Ready-made setup files for your IT team',
    ],
    metricLabel: 'Where it can run',
    metricValue: 'Your Azure',
  },
  {
    eyebrow: 'Stay in control',
    title: 'Know what AI costs and who uses it',
    summary: 'Each request records its cost, the model that answered, and the sources behind the answer.',
    bullets: [
      'Spend by team and by model',
      'Budget limits for each workspace',
      'One dashboard for usage and system health',
    ],
    metricLabel: 'Every request',
    metricValue: 'Recorded',
  },
];

export const PLATFORM_PILLARS: PlatformPillar[] = [
  {
    eyebrow: '01 · Intelligent Gateway',
    title: 'Multi-model routing, pinning & automatic fallback',
    summary:
      'Normalize OpenAI, Anthropic, Google, xAI, and private Azure AI Foundry models behind one contract. Enforce model-registry pinning so teams never experience silent quality drift, while failing over seamlessly on 429s or regional outages.',
    bullets: [
      'Automatic provider failover on upstream 429/5xx with explicit answering-model headers (X-AI-Provider, X-AI-Model)',
      'Per-workspace allowlists so admins govern which models and deployment regions each team can invoke',
      'Supports both pooled platform billing and Bring Your Own Key (BYOK) per provider or custom Azure endpoint',
    ],
    metricLabel: 'If a provider fails',
    metricValue: 'Auto-switch',
  },
  {
    eyebrow: '02 · Token & Latency Optimization',
    title: 'Three-layer optimization that cuts token waste',
    summary:
      'Raw LLM pipelines waste budget re-sending long transcripts, duplicate queries, and irrelevant document chunks. DataCoffee optimizes every request before it leaves your boundary.',
    bullets: [
      'Permission-scoped semantic cache resolves repeat team queries with atomic workspace invalidation',
      'Adaptive RAG + Azure AI Search semantic reranking dispatches only the highest-signal passages',
      'Conversation memory extraction + history compaction + provider prompt caching eliminate bloated context windows',
    ],
    metricLabel: 'Optimization layers',
    metricValue: '3',
  },
  {
    eyebrow: '03 · Deployments & Autoscaling',
    title: 'Dedicated Azure AI Foundry endpoints & autoscaling pipelines',
    summary:
      'Move seamlessly from frontier hosted APIs to private dedicated deployments inside your own cloud perimeter without rewriting application code.',
    bullets: [
      'One-command Bicep templates (main.bicep, adopt-dev.bicep, azure-openai-deployments.bicep) with zero duplicate resources',
      'Serverless Cosmos DB, HA Azure AI Search replicas (>=2 in prod), and Container Apps / App Service autoscaling',
      'Databricks autoscaling ETL & GPU cluster job orchestration for heavy batch and custom model workloads',
    ],
    metricLabel: 'Deployment model',
    metricValue: 'All-Azure + Hybrid',
  },
  {
    eyebrow: '04 · Deep Observability & Customization',
    title: 'End-to-end W3C traces, efficiency ledger & policy controls',
    summary:
      'See exactly what every request cost, how fast it streamed, which passages grounded it, and how much the optimization layer saved.',
    bullets: [
      'Structured JSON logging correlated with W3C traceparent IDs and native OpenTelemetry spans',
      'Live operations dashboard for system health, token efficiency, cache hit rate, and atomic transaction logs',
      'Custom system policies, Presidio PII redaction, sliding-window rate limits, and workspace budget guards',
    ],
    metricLabel: 'Trace correlation',
    metricValue: 'W3C + OTel',
  },
];
