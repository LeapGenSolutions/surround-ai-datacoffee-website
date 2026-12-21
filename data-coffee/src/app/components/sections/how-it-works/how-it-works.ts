import { Component, DestroyRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

type FlowId = 'question' | 'document';

interface MapNode { id: string; label: string; note: string; }
interface Lane { title: string; nodes: MapNode[]; }
interface FlowStep { node: string; text: string; }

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
        { node: 'app', text: 'You sign in and ask a question.' },
        { node: 'chat', text: 'It lands in your chat, with the model you picked.' },
        { node: 'memory', text: 'DataCoffee recalls what matters from earlier conversations.' },
        { node: 'retrieval', text: 'It searches your documents and ranks the passages that answer the question.' },
        { node: 'index', text: 'Only the best-matching passages are pulled from your search index.' },
        { node: 'redact', text: 'Personal data and secrets are removed before anything leaves.' },
        { node: 'cache', text: 'A repeat question is answered from cache; otherwise your budget is checked.' },
        { node: 'routing', text: 'The approved model is called, with a backup ready if it is busy.' },
        { node: 'anthropic', text: 'The model writes the answer and it streams back to you.' },
        { node: 'history', text: 'The answer, its sources, and the usage are saved to your history.' },
      ],
    },
    document: {
      label: 'Add a document',
      steps: [
        { node: 'app', text: 'You drop a file into your workspace.' },
        { node: 'docs', text: 'It shows up in Documents with its status.' },
        { node: 'ocr', text: 'Scanned pages and images are turned into text.' },
        { node: 'files', text: 'The original file is stored safely.' },
        { node: 'retrieval', text: 'The text is split into passages and prepared for search.' },
        { node: 'index', text: 'The new version goes live only once it is fully indexed.' },
      ],
    },
  };

  protected readonly flowIds: FlowId[] = ['question', 'document'];
  protected readonly flow = signal<FlowId>('question');
  protected readonly current = signal(0);
  protected readonly steps = computed(() => this.flows[this.flow()].steps);
  /** node id -> 1-based position in the active flow */
  protected readonly order = computed(() => new Map(this.steps().map((s, i) => [s.node, i + 1])));
  protected readonly currentNode = computed(() => this.steps()[this.current()]?.node);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const timer = setInterval(() => this.current.update((i) => (i + 1) % this.steps().length), 1600);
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
