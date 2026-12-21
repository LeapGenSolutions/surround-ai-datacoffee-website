import { Component, DestroyRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

type FlowId = 'question' | 'document';

interface MapNode { id: string; label: string; note: string; }
interface Lane { title: string; nodes: MapNode[]; }
interface FlowStep { node: string; feature: string; win: string; }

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
        { node: 'app', feature: 'Single sign-on', win: 'No new passwords. Your team is in within seconds.' },
        { node: 'chat', feature: 'Every model, one chat', win: 'No juggling tabs or separate AI subscriptions.' },
        { node: 'memory', feature: 'Memory', win: 'You never have to repeat yourself.' },
        { node: 'retrieval', feature: 'Smart retrieval', win: 'Only relevant passages are sent, so answers are sharper and cost less.' },
        { node: 'index', feature: 'Source citations', win: 'You can check where every claim came from.' },
        { node: 'redact', feature: 'Redaction', win: 'Safe to use with real work documents.' },
        { node: 'cache', feature: 'Cache & budgets', win: 'No paying twice for the same answer, and no surprise bills.' },
        { node: 'routing', feature: 'Automatic fallback', win: 'Your work keeps going through provider outages.' },
        { node: 'anthropic', feature: 'Streaming answers', win: 'You start reading in seconds, not after the whole answer is done.' },
        { node: 'history', feature: 'Usage tracking', win: 'See cost by person and by model in your dashboard.' },
      ],
    },
    document: {
      label: 'Add a document',
      steps: [
        { node: 'app', feature: 'Drag-and-drop upload', win: 'Ready to use without any setup.' },
        { node: 'docs', feature: 'Document status', win: 'You know exactly when it is ready to ask about.' },
        { node: 'ocr', feature: 'Document reading', win: 'Even paper scans become answerable.' },
        { node: 'files', feature: 'Secure storage', win: 'Your originals stay intact and private.' },
        { node: 'retrieval', feature: 'Smart chunking', win: 'Later answers pull only the passages they need.' },
        { node: 'index', feature: 'Safe go-live', win: 'Answers never use a half-processed file.' },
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
  protected readonly currentNode = computed(() => this.steps()[this.current()]?.node);
  /** node id -> its step in the active flow, for the feature callout */
  protected readonly stepFor = computed(() => new Map(this.steps().map((s) => [s.node, s])));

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

  /** The active step, as a one-item list, when it sits in this lane (re-keys the callout per step). */
  protected laneStep(lane: Lane): FlowStep[] {
    const step = this.steps()[this.current()];
    return step && lane.nodes.some((n) => n.id === step.node) ? [step] : [];
  }

  protected selectNode(id: string): void {
    const index = this.steps().findIndex((s) => s.node === id);
    if (index >= 0) this.current.set(index);
  }
}
