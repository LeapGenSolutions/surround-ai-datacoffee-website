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
      id: 'multi-model', kind: 'multi-model', title: 'All models, one workspace',
      description: 'Pick a model, bring your context, and compare results — without switching tools.',
      details: ['Every model available to your workspace in one place.', 'Your documents and sources stay with the workspace.', 'Compare options before you commit to an answer.'],
    },
    {
      id: 'plugins', kind: 'plugins', title: 'Plugins & public search',
      description: 'Extend the workspace with plugins and connect public search to find what you need.',
      details: ['Browse and install plugins from a curated catalog.', 'Connect public search APIs to bring in outside results.', 'Add custom tools when a workflow needs something specific.'],
    },
    {
      id: 'personal-context', kind: 'context', title: 'Personal context & Gmail',
      description: 'Keep your knowledge and email connected so answers reflect your work.',
      details: ['A personal context library for your notes and preferences.', 'Connect Gmail for email-aware conversations.', 'Your context follows you across the workspace.'],
    },
    {
      id: 'voice-research', kind: 'voice', title: 'Voice, research & retrieval',
      description: 'Speak your request, go deeper with research, and ground answers in your own sources.',
      details: ['Dictate, upload audio, or run live voice sessions.', 'Autonomous research that plans, searches, and synthesizes.', 'Answers grounded with retrieval and source references.'],
    },
    {
      id: 'enterprise-ops', kind: 'enterprise', title: 'Enterprise & efficiency',
      description: 'Scale with the enterprise controls, and get more out of every token.',
      details: ['Copilot builder, connectors, knowledge graph, data studio, and AI ops.', 'Prompt caching, compaction, and an efficiency view of token cost.', 'Governed access with operational monitoring.'],
    },
    {
      id: 'security', kind: 'security', title: 'Security & compliance',
      description: 'Keep data protected and answers compliant by default.',
      details: ['RAG gating, redaction, and runtime protection.', 'SOC 2, GDPR, and HIPAA aligned controls.', 'Audit logging and compliance monitoring.'],
    },
  ];
}
