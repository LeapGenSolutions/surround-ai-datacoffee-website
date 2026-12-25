export interface EnterpriseControl {
  category: string;
  title: string;
  summary: string;
  items: string[];
}

export const ENTERPRISE_ARCHITECTURE = [
  {
    layer: 'Identity & Access',
    stack: 'Microsoft Entra ID · Google SSO · PKCE · RBAC',
    detail: 'Tenant allowlists, HttpOnly SameSite encrypted sessions, DataCoffee.Admin / Member role gates, and per-workspace access checks.',
  },
  {
    layer: 'Secrets & Key Custody',
    stack: 'Azure Key Vault RBAC · User-Assigned Managed Identity',
    detail: 'Zero credentials in source code. Keyless cognitive identity where supported, soft delete, optional purge protection, and BYOK support.',
  },
  {
    layer: 'Data, Search & Storage',
    stack: 'Cosmos DB Serverless · Azure AI Search HA · Blob Storage',
    detail: '19 partitioned Cosmos containers with Continuous PITR & Zone Redundancy in prod, private Blob storage with SHA-256 deduplication, and >=2 HA search replicas.',
  },
  {
    layer: 'Model Execution & Compute',
    stack: 'Azure AI Foundry · Multi-Provider Gateway · Databricks GPU Jobs',
    detail: 'Run private Azure OpenAI deployments inside your tenant boundary alongside frontier providers, with automatic 429/5xx failover and autoscaling compute.',
  },
  {
    layer: 'Observability & Audit',
    stack: 'OpenTelemetry · W3C traceparent · Log Analytics · App Insights',
    detail: 'Structured JSON logs, correlated request & trace IDs, efficiency ledger, atomic billing history, and operational health checks.',
  },
];

export const ENTERPRISE_CONTROLS: EnterpriseControl[] = [
  {
    category: 'Data Protection',
    title: 'Pre-egress redaction & RAG classification gating',
    summary: 'Sensitive entities are detected and masked before prompts reach any external provider, and retrieval strictly enforces workspace boundaries.',
    items: [
      'Presidio-backed PII and secret stripping on every request path',
      'Workspace-isolated semantic cache with zero cross-tenant leakage',
      'Atomic document index manifest swaps so partial uploads are never queried',
      'Temporary chats keep attachments local to the browser session',
    ],
  },
  {
    category: 'Cloud Deployment',
    title: '100% Azure-native IaC with zero-duplicate adoption',
    summary: 'Deploy greenfield environments or adopt existing Azure resource groups in place using audited Bicep templates.',
    items: [
      'main.bicep for greenfield dev, staging & production stacks',
      'adopt-dev.bicep binds existing Storage, Cosmos, Search & Key Vault cleanly',
      'azure-openai-deployments.bicep provisions dedicated model & embedding endpoints',
      'Container Apps & App Service workflows with Azure OIDC authentication',
    ],
  },
  {
    category: 'Cost & Spend Governance',
    title: 'Pooled credits, BYOK & hard budget enforcement',
    summary: 'Eliminate shadow AI subscriptions and unpredictable token bills with granular visibility and proactive guardrails.',
    items: [
      'Distributed sliding-window rate limits per workspace and tenant',
      'Atomic billing ledger tracking tokens, estimated cost & cache savings',
      'Mix pooled workspace credits with department-owned BYOK keys',
      'Real-time Model Arena benchmarks to right-size models by task',
    ],
  },
  {
    category: 'Customization & Operations',
    title: 'Tailor routing, policies, connectors & agent ops',
    summary: 'Configure every workspace around your organization’s compliance posture, tools, and operational runbooks.',
    items: [
      'Workspace-level model allowlists & fallback priority rules',
      'OAuth 2.1 + PKCE MCP tool servers, Gmail & SharePoint Sites.Selected',
      'Operational jobs, triggers, proactive monitoring & human handoffs',
      'Roadmap: custom fine-tuning pipelines & org-wide policy inheritance',
    ],
  },
];
