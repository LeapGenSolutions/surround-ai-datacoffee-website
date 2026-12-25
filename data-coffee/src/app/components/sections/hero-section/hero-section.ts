import { Component, DestroyRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

type NodeId = 'teams' | 'files' | 'm1' | 'm2' | 'm3' | 'cloud';

interface HubFeature {
  id: 'reuse' | 'privacy' | 'backup';
  name: string;
  benefit: string;
  caption: string;
  icon: string;
  flows: NodeId[];
  down: NodeId[];
  result: [string, string];
}

const HUB_FEATURES: HubFeature[] = [
  {
    id: 'reuse',
    name: 'Smart Reuse',
    benefit: 'Pay once per answer',
    caption: 'Asked before? Get the saved answer.',
    icon: 'M20 11a8 8 0 0 0-14.3-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14.3 4L20 15M20 20v-5h-5',
    flows: ['teams'],
    down: [],
    result: ['Lower', 'Spend'],
  },
  {
    id: 'privacy',
    name: 'Privacy Shield',
    benefit: 'Private details hidden',
    caption: 'Names are hidden before they leave.',
    icon: 'M12 3l7 3v5c0 4.6-3 8.2-7 10-4-1.8-7-5.4-7-10V6zM9 12l2.2 2.2L15.2 10',
    flows: ['teams', 'files', 'm1'],
    down: [],
    result: ['Private', '& Cited'],
  },
  {
    id: 'backup',
    name: 'Auto-Backup',
    benefit: 'Another model steps in',
    caption: 'Model 1 is down, so Model 2 answers.',
    icon: 'M13 3L5 13.5h6L10 21l9-11h-6.5z',
    flows: ['teams', 'files', 'm2'],
    down: ['m1'],
    result: ['Backup', 'Models'],
  },
];

const FEATURE_MS = 3600;

@Component({
  imports: [RouterLink],
  selector: 'app-hero-section',
  styleUrl: './hero-section.css',
  templateUrl: './hero-section.html',
})
export class HeroSection {
  protected readonly features = HUB_FEATURES;
  protected readonly models: { id: NodeId; name: string }[] = [
    { id: 'm1', name: 'Model 1' },
    { id: 'm2', name: 'Model 2' },
    { id: 'm3', name: 'Model 3' },
    { id: 'cloud', name: 'Private Cloud' },
  ];

  protected readonly wideWires: { id: NodeId; d: string }[] = [
    { id: 'teams', d: 'M150 92 C176 92 172 145 198 145' },
    { id: 'files', d: 'M150 198 C176 198 172 145 198 145' },
    { id: 'm1', d: 'M402 145 C440 145 424 31 462 31' },
    { id: 'm2', d: 'M402 145 C440 145 424 107 462 107' },
    { id: 'm3', d: 'M402 145 C440 145 424 183 462 183' },
    { id: 'cloud', d: 'M402 145 C440 145 424 259 462 259' },
  ];
  protected readonly narrowWires: { id: NodeId; d: string }[] = [
    { id: 'teams', d: 'M81 59 C81 74 170 68 170 84' },
    { id: 'files', d: 'M259 59 C259 74 170 68 170 84' },
    { id: 'm1', d: 'M170 306 C170 324 41 314 41 333' },
    { id: 'm2', d: 'M170 306 C170 322 127 316 127 333' },
    { id: 'm3', d: 'M170 306 C170 322 213 316 213 333' },
    { id: 'cloud', d: 'M170 306 C170 324 299 314 299 333' },
  ];

  protected readonly current = signal(0);
  protected readonly active = computed(() => this.features[this.current()]);
  /** Choosing a feature stops the automatic loop. */
  private readonly pinned = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
      const timer = setInterval(() => {
        if (!this.pinned()) this.current.update((i) => (i + 1) % this.features.length);
      }, FEATURE_MS);
      destroyRef.onDestroy(() => clearInterval(timer));
    });
  }

  protected show(index: number): void {
    this.pinned.set(true);
    this.current.set(index);
  }

  protected isFlowing(id: NodeId): boolean {
    return this.active().flows.includes(id);
  }

  protected isDown(id: NodeId): boolean {
    return this.active().down.includes(id);
  }
}
