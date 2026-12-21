import { Component, DestroyRef, ElementRef, afterNextRender, inject, signal, viewChildren } from '@angular/core';

interface JourneyStep {
  title: string;
  text: string;
  feature: string;
  efficiency: string;
}

/**
 * Customer-facing version of the chat-turn flow: what happens when you ask DataCoffee
 * something, in plain words, with the feature and the efficiency technique at each step.
 * Every technique listed here exists in the product's chat route.
 */
@Component({
  selector: 'app-chat-journey',
  styleUrl: './chat-journey.css',
  templateUrl: './chat-journey.html',
})
export class ChatJourney {
  protected readonly steps: JourneyStep[] = [
    {
      title: 'Sign in and pick a model',
      text: 'Use your Microsoft or Google account, then choose any model your team has approved: GPT, Claude, Gemini, and more.',
      feature: 'One login, every model',
      efficiency: 'No separate account for each AI tool.',
    },
    {
      title: 'Ask in your own words',
      text: "Type or speak. DataCoffee remembers what matters from earlier conversations, so you don't have to repeat yourself.",
      feature: 'Memory and voice',
      efficiency: 'Reuses what it already knows instead of asking again.',
    },
    {
      title: 'It finds the right sources',
      text: 'DataCoffee searches your documents, connected tools, and the web, then ranks the passages that actually answer your question.',
      feature: 'Answers grounded in your files',
      efficiency: 'Sends only the most relevant passages, not whole files: fewer tokens, sharper answers.',
    },
    {
      title: 'Sensitive data stays out',
      text: 'Before anything reaches a model, personal details and secrets are removed automatically.',
      feature: 'Automatic redaction',
      efficiency: 'Protection runs on every request. Nobody has to remember to do it.',
    },
    {
      title: 'Costs stay in check',
      text: 'Similar questions are answered from cache, long conversations are trimmed to what matters, replies are sized to the question, and every request checks your budget first.',
      feature: 'Smart caching and budgets',
      efficiency: 'Pay for new thinking, not repeated questions.',
    },
    {
      title: 'The answer streams in',
      text: 'Watch the answer appear as it is written. If a provider is busy or down, DataCoffee switches to another approved model and shows you which one answered.',
      feature: 'Live streaming with automatic fallback',
      efficiency: 'No dead ends when a provider has an outage.',
    },
    {
      title: 'You can check its work',
      text: 'Every answer links to the files it used, and every request shows up in your usage dashboard.',
      feature: 'Citations and usage tracking',
      efficiency: 'See which models and teams use the most, and why.',
    },
  ];

  protected readonly uploadSteps = [
    { title: 'Drop in any file', text: 'PDFs, Word documents, slides, spreadsheets, and images.' },
    { title: 'Scans are read too', text: 'Scanned pages and images become searchable text.' },
    { title: 'Live only when ready', text: 'A new version replaces the old one only after it is fully indexed, so search never returns half-finished results.' },
  ];

  protected readonly active = signal(0);
  private readonly stepElements = viewChildren<ElementRef<HTMLElement>>('step');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return;
      // The step crossing the middle of the viewport drives the preview.
      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) this.active.set(Number((entry.target as HTMLElement).dataset['index']));
        }
      }, { rootMargin: '-45% 0px -45% 0px' });
      this.stepElements().forEach((ref) => observer.observe(ref.nativeElement));
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
