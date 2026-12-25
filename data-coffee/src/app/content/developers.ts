export interface CodeTabExample {
  id: string;
  label: string;
  language: string;
  code: string;
}

export interface DeveloperGuideBlock {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  endpoint: string;
  highlights: string[];
  tabs: CodeTabExample[];
}

export const DEVELOPER_GUIDES: DeveloperGuideBlock[] = [
  {
    id: 'unified-stream',
    eyebrow: '01 · Unified Multi-Model Gateway',
    title: 'Stream any approved provider with one contract & built-in fallback',
    description:
      'Invoke OpenAI, Anthropic, Google, or your private Azure AI Foundry deployments through a single streaming SSE endpoint. Supply an optional BYOK header or rely on Key Vault-managed credentials.',
    endpoint: 'POST /api/v1/llm/stream',
    highlights: [
      'Server-Sent Events (SSE) with X-AI-Provider & X-AI-Model attribution headers',
      'Automatic failover on upstream 429/5xx when alternate providers are enabled',
      'Optional per-request BYOK api_key and azure_endpoint overrides',
    ],
    tabs: [
      {
        id: 'curl',
        label: 'cURL',
        language: 'bash',
        code: `curl -N https://api.datacoffee.ai/api/v1/llm/stream \\
  -H "Content-Type: application/json" \\
  -H "X-API-Key: $DATACOFFEE_API_KEY" \\
  -H "traceparent: 00-7f9a3e41b2c8910d0000000000000001-42a1c9e000000001-01" \\
  -d '{
    "provider": "anthropic",
    "model": "claude-sonnet-4-6",
    "system_prompt": "Be concise and cite workspace sources.",
    "messages": [
      { "role": "user", "content": "Summarize Q4 latency wins across regions." }
    ],
    "max_tokens": 1024
  }'`,
      },
      {
        id: 'typescript',
        label: 'TypeScript',
        language: 'ts',
        code: `const res = await fetch('https://api.datacoffee.ai/api/v1/llm/stream', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-API-Key': process.env.DATACOFFEE_API_KEY!,
  },
  body: JSON.stringify({
    provider: 'azure', // Switch to 'openai' | 'anthropic' | 'google'
    model: 'gpt-4o',
    messages: [{ role: 'user', content: 'Compare latency across our deployments.' }],
    max_tokens: 1024,
  }),
});

console.log('Served by:', res.headers.get('X-AI-Provider'), res.headers.get('X-AI-Model'));
for await (const chunk of res.body!) {
  process.stdout.write(new TextDecoder().decode(chunk));
}`,
      },
      {
        id: 'python',
        label: 'Python',
        language: 'python',
        code: `import os, httpx

payload = {
    "provider": "google",
    "model": "gemini-2.5-flash",
    "messages": [{"role": "user", "content": "Draft an incident RCA from attached logs."}],
    "max_tokens": 2048,
}

with httpx.stream(
    "POST",
    "https://api.datacoffee.ai/api/v1/llm/stream",
    headers={"X-API-Key": os.environ["DATACOFFEE_API_KEY"]},
    json=payload,
    timeout=60,
) as response:
    print("Provider:", response.headers.get("X-AI-Provider"))
    for line in response.iter_lines():
        if line:
            print(line)`,
      },
    ],
  },
  {
    id: 'semantic-cache',
    eyebrow: '02 · Permission-Scoped Semantic Cache',
    title: 'Cut repeat LLM calls to 42ms with atomic workspace invalidation',
    description:
      'Check the semantic cache before invoking a model, store high-value responses with workspace/RBAC scopes, and invalidate atomically whenever underlying documents change.',
    endpoint: 'POST /api/v1/cache/lookup · /store · /invalidate',
    highlights: [
      'Workspace & permission-scoped vector lookup prevents cross-tenant leakage',
      'Distributed sliding-window rate limiter on /api/v1/cache/rate-limit',
      'Live hit-rate and backend mode metrics at GET /api/v1/cache/stats',
    ],
    tabs: [
      {
        id: 'curl',
        label: 'cURL',
        language: 'bash',
        code: `# 1. Look up permission-scoped semantic cache
curl -X POST https://api.datacoffee.ai/api/v1/cache/lookup \\
  -H "Content-Type: application/json" \\
  -H "X-API-Key: $DATACOFFEE_API_KEY" \\
  -d '{
    "workspace_id": "ws_enterprise_ops",
    "query": "What is our SOC 2 key rotation cadence?",
    "similarity_threshold": 0.92
  }'

# 2. Atomically invalidate cache when a workspace doc updates
curl -X POST https://api.datacoffee.ai/api/v1/cache/invalidate \\
  -H "Content-Type: application/json" \\
  -H "X-API-Key: $DATACOFFEE_API_KEY" \\
  -d '{ "workspace_id": "ws_enterprise_ops" }'`,
      },
      {
        id: 'typescript',
        label: 'TypeScript',
        language: 'ts',
        code: `const cached = await fetch('https://api.datacoffee.ai/api/v1/cache/lookup', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'X-API-Key': apiKey },
  body: JSON.stringify({
    workspace_id: 'ws_enterprise_ops',
    query: userPrompt,
    similarity_threshold: 0.92,
  }),
}).then((r) => r.json());

if (cached.hit) {
  return { answer: cached.response, latencyMs: cached.latency_ms, savedTokens: cached.tokens_saved };
}`,
      },
      {
        id: 'python',
        label: 'Python',
        language: 'python',
        code: `import httpx

client = httpx.Client(base_url="https://api.datacoffee.ai", headers={"X-API-Key": api_key})

# Check hit-rate telemetry across your deployment
stats = client.get("/api/v1/cache/stats").json()
print(f"Cache mode: {stats['mode']} | Hit rate: {stats['hit_rate']:.1%}")

# Enforce sliding-window rate limit per workspace
quota = client.post("/api/v1/cache/rate-limit", json={"key": "ws_enterprise_ops", "limit": 600}).json()`,
      },
    ],
  },
  {
    id: 'mcp-tools',
    eyebrow: '03 · MCP Servers & Tool Calling',
    title: 'Connect OAuth 2.1 MCP servers and invoke tools with full audit traces',
    description:
      'Register remote MCP servers, run OAuth 2.1 + Dynamic Client Registration (DCR) + PKCE single sign-on, discover tools dynamically, and execute governed tool calls.',
    endpoint: 'POST /api/v1/mcp/servers · /connect · /call',
    highlights: [
      'OAuth 2.1 + DCR + PKCE per-user grants encrypted at rest',
      'Dynamic tools/list discovery and refresh across remote MCP servers',
      'Works seamlessly with /api/v1/llm/complete tool_choice orchestration',
    ],
    tabs: [
      {
        id: 'curl',
        label: 'cURL',
        language: 'bash',
        code: `# Register a remote MCP server and invoke a discovered tool
curl -X POST https://api.datacoffee.ai/api/v1/mcp/servers/jira-prod/call \\
  -H "Content-Type: application/json" \\
  -H "X-API-Key: $DATACOFFEE_API_KEY" \\
  -d '{
    "tool_name": "search_issues",
    "arguments": {
      "jql": "project = INFRA AND priority = High ORDER BY updated DESC",
      "maxResults": 5
    }
  }'`,
      },
      {
        id: 'typescript',
        label: 'TypeScript',
        language: 'ts',
        code: `// Discover all native + official remote MCP servers and tools
const { servers } = await fetch('https://api.datacoffee.ai/api/v1/mcp/servers', {
  headers: { 'X-API-Key': apiKey },
}).then((r) => r.json());

// Execute a tool-capable LLM turn with discovered MCP schemas
const turn = await fetch('https://api.datacoffee.ai/api/v1/llm/complete', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'X-API-Key': apiKey },
  body: JSON.stringify({
    provider: 'openai',
    model: 'gpt-5',
    tools: servers.flatMap((s: { tools: unknown[] }) => s.tools),
    messages: [{ role: 'user', content: 'List open P0 infra incidents and assign triage.' }],
  }),
}).then((r) => r.json());`,
      },
      {
        id: 'python',
        label: 'Python',
        language: 'python',
        code: `# Emit an OpenTelemetry-correlated trace & record agent ops handoff
import httpx

client = httpx.Client(base_url="https://api.datacoffee.ai", headers={"X-API-Key": api_key})

tools = client.post("/api/v1/mcp/servers/confluence/refresh-tools").json()
result = client.post(
    "/api/v1/mcp/servers/confluence/call",
    json={"tool_name": "get_runbook", "arguments": {"slug": "failover-playbook"}},
).json()`,
      },
    ],
  },
];

export const DEVELOPER_ENDPOINTS = [
  { method: 'POST', path: '/api/v1/llm/stream', desc: 'Unified multi-provider SSE streaming with BYOK & attribution headers' },
  { method: 'POST', path: '/api/v1/llm/complete', desc: 'Non-streaming tool-calling completion across all enabled providers' },
  { method: 'GET', path: '/api/v1/llm/capabilities', desc: 'Live probe of configured providers and deployment availability' },
  { method: 'POST', path: '/api/v1/cache/lookup', desc: 'Permission-scoped semantic cache lookup & similarity match' },
  { method: 'POST', path: '/api/v1/cache/rate-limit', desc: 'Distributed sliding-window rate-limit evaluation' },
  { method: 'POST', path: '/api/v1/embeddings/embed', desc: 'Dense vector embeddings via Azure AI Foundry / provider API' },
  { method: 'POST', path: '/api/v1/ocr/extract', desc: 'Azure Document Intelligence layout OCR for scans, images & Office docs' },
  { method: 'POST', path: '/api/v1/mcp/servers/{id}/call', desc: 'Governed remote MCP tool invocation with OAuth 2.1 + PKCE' },
  { method: 'POST', path: '/api/v1/operations/traces', desc: 'W3C traceparent span ingestion & system-health telemetry' },
];
