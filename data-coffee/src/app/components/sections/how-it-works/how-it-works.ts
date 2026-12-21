import { Component, DestroyRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

type FlowId = 'question' | 'document';

interface MapNode { id: string; label: string; note: string; }
interface Lane { title: string; nodes: MapNode[]; }
interface FlowStep { node: string; feature: string; text: string; win: string; }

/**
 * Public, plain-language version of the DataCoffee system architecture diagram.
 * Lanes mirror the real system (web app, workspace, smart layer, Azure data, model providers);
 * the two flows mirror its "Chat turn" and "Document upload" routes.
 */
@Component({
  selector: 'app-how-it-works',
  imports: [RouterLink],
  styleUrl: './how-it-works.css',
  templateUrl: './how-it-works.html',
})
export class HowItWorks {
  protected readonly lanes: Lane[] = [
    { title: 'You', nodes: [{ id: 'app', label: 'Web app', note: 'Sign in with Microsoft or Google' }] },
    {
      title: 'Your workspace',
      nodes: [
        { id: 'chat', label: 'Chat', note: 'Every model, one conversation' },
        { id: 'docs', label: 'Documents', note: 'Upload and search your files' },
        { id: 'arena', label: 'Model Arena', note: 'Compare answers side by side' },
        { id: 'plugins', label: 'Plugins & search', note: 'Web, academic, and connected tools' },
      ],
    },
    {
      title: 'Smart layer',
      nodes: [
        { id: 'memory', label: 'Memory', note: 'Recalls what matters' },
        { id: 'retrieval', label: 'Smart retrieval', note: 'Finds and ranks the best passages' },
        { id: 'redact', label: 'Redaction', note: 'Removes personal data and secrets' },
        { id: 'cache', label: 'Cache & budgets', note: 'Skips repeat work, guards spend' },
        { id: 'routing', label: 'Model routing', note: 'Picks a model, with a backup ready' },
        { id: 'ocr', label: 'Document reading', note: 'Turns scans into text' },
      ],
    },
    {
      title: 'Kept safe in Azure',
      nodes: [
        { id: 'history', label: 'Chats & history', note: 'Conversations, usage, settings' },
        { id: 'index', label: 'Search index', note: 'Your documents, ready to search' },
        { id: 'files', label: 'File storage', note: 'Your original uploads' },
        { id: 'vault', label: 'Secrets vault', note: 'Keys never live in code' },
      ],
    },
    {
      title: 'AI models',
      nodes: [
        { id: 'openai', label: 'OpenAI', note: 'GPT models' },
        { id: 'anthropic', label: 'Anthropic', note: 'Claude models' },
        { id: 'google', label: 'Google', note: 'Gemini models' },
        { id: 'foundry', label: 'Azure AI Foundry', note: 'Your own deployments' },
      ],
    },
  ];

  protected readonly flows: Record<FlowId, { label: string; steps: FlowStep[] }> = {
    question: {
      label: 'Ask a question',
      steps: [
        { node: 'app', feature: 'Single sign-on', text: 'Sign in with Microsoft or Google and ask your question.', win: 'No new passwords. Your team is in within seconds.' },
        { node: 'chat', feature: 'Every model, one chat', text: 'Pick GPT, Claude, or Gemini, and switch any time in the same conversation.', win: 'No juggling tabs or separate AI subscriptions.' },
        { node: 'memory', feature: 'Memory', text: 'DataCoffee recalls what matters from your earlier conversations.', win: 'You never have to repeat yourself.' },
        { node: 'retrieval', feature: 'Smart retrieval', text: 'It searches your documents and ranks the passages that answer the question.', win: 'Only relevant passages are sent, so answers are sharper and cost less.' },
        { node: 'index', feature: 'Source citations', text: 'The best-matching passages come from your search index, and the answer links back to them.', win: 'You can check where every claim came from.' },
        { node: 'redact', feature: 'Redaction', text: 'Personal data and secrets are removed before anything leaves.', win: 'Safe to use with real work documents.' },
        { node: 'cache', feature: 'Cache & budgets', text: 'A repeat question is answered from cache. A new one is checked against your budget.', win: 'No paying twice for the same answer, and no surprise bills.' },
        { node: 'routing', feature: 'Automatic fallback', text: 'If the chosen model is busy or down, an approved backup takes over.', win: 'Your work keeps going through provider outages.' },
        { node: 'anthropic', feature: 'Streaming answers', text: 'The answer streams back as it is written, labelled with the model that wrote it.', win: 'You start reading in seconds, not after the whole answer is done.' },
        { node: 'history', feature: 'Usage tracking', text: 'The answer, its sources, and the token usage are saved to your history.', win: 'See cost by person and by model in your dashboard.' },
      ],
    },
    document: {
      label: 'Add a document',
      steps: [
        { node: 'app', feature: 'Drag-and-drop upload', text: 'Drop a file straight into your workspace.', win: 'Ready to use without any setup.' },
        { node: 'docs', feature: 'Document status', text: 'Each file shows its progress while it is processed.', win: 'You know exactly when it is ready to ask about.' },
        { node: 'ocr', feature: 'Document reading', text: 'Scanned pages and images are turned into searchable text.', win: 'Even paper scans become answerable.' },
        { node: 'files', feature: 'Secure storage', text: 'The original file is stored safely in Azure.', win: 'Your originals stay intact and private.' },
        { node: 'retrieval', feature: 'Smart chunking', text: 'The text is split into passages and prepared for search.', win: 'Later answers pull only the passages they need.' },
        { node: 'index', feature: 'Safe go-live', text: 'The new version goes live only once it is fully indexed.', win: 'Answers never use a half-processed file.' },
      ],
    },
  };

  protected readonly flowIds: FlowId[] = ['question', 'document'];
  protected readonly flow = signal<FlowId>('question');
  protected readonly current = signal(0);
  /** Auto-advance stops while the visitor reads or interacts. */
  protected readonly paused = signal(false);
  protected readonly steps = computed(() => this.flows[this.flow()].steps);
  /** node id -> 1-based position in the active flow */
  protected readonly order = computed(() => new Map(this.steps().map((s, i) => [s.node, i + 1])));
  protected readonly currentStep = computed(() => this.steps()[this.current()]);
  protected readonly currentNode = computed(() => this.currentStep()?.node);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const timer = setInterval(() => {
        if (!this.paused()) this.current.update((i) => (i + 1) % this.steps().length);
      }, 3200);
      destroyRef.onDestroy(() => clearInterval(timer));
    });
  }

  protected selectFlow(id: FlowId): void {
    this.flow.set(id);
    this.current.set(0);
  }

  protected selectStep(index: number): void {
    this.current.set(index);
  }
}
