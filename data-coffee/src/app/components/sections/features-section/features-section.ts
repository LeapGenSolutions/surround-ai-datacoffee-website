import { Component } from '@angular/core';
import { FeatureCard, FeatureCardData } from '../feature-card/feature-card';

@Component({
  imports: [FeatureCard],
  selector: 'app-features-section',
  styleUrl: './features-section.css',
  templateUrl: './features-section.html',
})
export class FeaturesSection {
  protected readonly features: FeatureCardData[] = [
    {
      id: 'multi-model', kind: 'multi-model', title: 'Multi-model chat',
      description: 'Choose among models configured for your workspace and keep a conversation\'s context together.',
      details: ['See the model and provider used for each response.', 'Responses stream as they arrive; interrupted generations are not marked complete.', 'Unavailable models return an error instead of silently switching providers.'],
    },
    {
      id: 'documents', kind: 'documents', title: 'Chat with your documents',
      description: 'Add files to a workspace, ask questions about successfully processed content, and inspect source references.',
      details: ['Text, code, DOCX, and text-layer PDFs have native extraction.', 'Scanned PDFs, images, XLSX, and PPTX need configured OCR.', 'Upload status reports extraction and indexing outcomes.'],
    },
    {
      id: 'arena', kind: 'arena', title: 'Model Arena',
      description: 'Send the same prompt to multiple configured models and compare their responses side by side.',
      details: ['Compare wording, reasoning, and usefulness against one prompt.', 'Use findings to decide which available model fits the task.', 'Arena conversations belong to the workspace you opened.'],
    },
    {
      id: 'plugins', kind: 'plugins', title: 'Plugins catalog & public search tools',
      description: 'Browse and install plugins from a curated catalog. Connect public search APIs and custom tools to extend model capabilities.',
      details: ['Plugin marketplace with categories and search.', 'Public web search, academic search, and API connectors.', 'Custom plugin development with sandboxed execution.'],
    },
    {
      id: 'personal-context', kind: 'context', title: 'Personal context & Gmail integration',
      description: 'Manage personal knowledge and connect Gmail for email-aware conversations and automated workflows.',
      details: ['Personal context library with notes, preferences, and history.', 'Gmail OAuth integration for reading, searching, and drafting emails.', 'Context-aware responses using your personal data.'],
    },
    {
      id: 'microsoft-auth', kind: 'auth', title: 'Microsoft sign-in & account management',
      description: 'Enterprise-grade authentication with Microsoft Entra ID (Azure AD) and full account lifecycle APIs.',
      details: ['OIDC/OAuth2 with Microsoft identity platform.', 'Conditional access, MFA, and SSO support.', 'Account provisioning, deprovisioning, and role management APIs.'],
    },
    {
      id: 'voice', kind: 'voice', title: 'Voice: Dictation, live audio & upload',
      description: 'Speak to the assistant, stream live audio, or upload recordings for transcription and processing.',
      details: ['Real-time dictation with streaming transcription.', 'Live conversation mode with voice activity detection.', 'Audio file upload with speaker diarization.'],
    },
    {
      id: 'deep-research', kind: 'research', title: 'Deep Research orchestration',
      description: 'Autonomous multi-step research with planning, search, synthesis, and citation tracking.',
      details: ['Iterative research plans with checkpoints.', 'Multi-source synthesis with inline citations.', 'Export to reports, briefings, or workspace documents.'],
    },
    {
      id: 'rag', kind: 'rag', title: 'RAG: Conversational query, adaptive top-k, min-score',
      description: 'Advanced retrieval with query rewriting, dynamic result sizing, and relevance thresholds.',
      details: ['Conversational query rewriting for follow-ups.', 'Adaptive top-k based on query complexity.', 'Minimum score filtering for precision control.'],
    },
    {
      id: 'efficiency', kind: 'efficiency', title: 'Prompt caching, compaction & efficiency widget',
      description: 'Semantic prompt caching, context compaction, and real-time token/cost efficiency monitoring.',
      details: ['Native semantic caching across conversations.', 'Automatic context compaction with summarization.', 'Efficiency widget showing tokens, cost, and cache hit rate.'],
    },
    {
      id: 'enterprise', kind: 'enterprise', title: 'Enterprise: Copilot, connectors, knowledge graph, data studio, AI ops',
      description: 'Full enterprise platform with copilot builder, 100+ connectors, knowledge graph, and operational tooling.',
      details: ['Visual copilot builder with skill chaining.', 'Pre-built connectors (Salesforce, Jira, Slack, Confluence, etc.).', 'Knowledge graph with entity resolution and lineage.', 'Data studio for dataset management and evaluation.', 'AI ops: monitoring, alerting, cost controls, audit logs.'],
    },
    {
      id: 'security', kind: 'security', title: 'Security hardening, RAG gating, redaction & compliance',
      description: 'Runtime protection, data loss prevention, and compliance controls for regulated environments.',
      details: ['RAG gating with classification-based access.', 'Automatic PII/secret redaction in prompts and responses.', 'SOC 2, GDPR, HIPAA aligned controls.', 'Runtime crash protection and graceful degradation.'],
    },
  ];
}
