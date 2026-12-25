import { Component, DestroyRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

type NodeId = 'teams' | 'files' | 'm1' | 'm2' | 'm3' | 'cloud';

interface Scene {
  step: 'ask' | 'mask' | 'down' | 'backup' | 'reuse';
  caption: string;
  prompt: string;
  masked: boolean;
  flows: NodeId[];
  down: NodeId[];
  feature?: string;
  result?: 'spend' | 'private' | 'backup';
}

interface Wire {
  id: NodeId;
  d: string;
}

const SCENES: Scene[] = [
  {
    step: 'ask',
    caption: 'Your team asks, with company files behind the question.',
    prompt: 'Write a renewal email to Maya Shah',
    masked: false,
    flows: ['teams', 'files'],
    down: [],
  },
  {
    step: 'mask',
    caption: 'Private details are hidden before anything leaves.',
    prompt: 'Write a renewal email to',
    masked: true,
    flows: [],
    down: [],
    feature: 'Privacy Shield',
    result: 'private',
  },
  {
    step: 'down',
    caption: 'Model 1 is down. Your team never notices.',
    prompt: 'Write a renewal email to',
    masked: true,
    flows: [],
    down: ['m1'],
  },
  {
    step: 'backup',
    caption: 'A backup model answers instead.',
    prompt: 'Write a renewal email to',
    masked: true,
    flows: ['m2'],
    down: ['m1'],
    feature: 'Auto-Backup',
    result: 'backup',
  },
  {
    step: 'reuse',
    caption: 'Asked again? The answer is reused, not paid for twice.',
    prompt: 'Same question, asked again',
    masked: false,
    flows: ['teams'],
    down: [],
    feature: 'Smart Reuse',
    result: 'spend',
  },
];

const STEP_MS = 3200;

@Component({
  imports: [RouterLink],
  selector: 'app-hero-section',
  styleUrl: './hero-section.css',
  templateUrl: './hero-section.html',
})
export class HeroSection {
  protected readonly scenes = SCENES;
  protected readonly features = ['Smart Reuse', 'Privacy Shield', 'Auto-Backup'];
  protected readonly models: { id: NodeId; name: string }[] = [
    { id: 'm1', name: 'Model 1' },
    { id: 'm2', name: 'Model 2' },
    { id: 'm3', name: 'Model 3' },
    { id: 'cloud', name: 'Private Cloud' },
  ];

  protected readonly wideWires: Wire[] = [
    { id: 'teams', d: 'M139 82 C205 82 205 156 286 156' },
    { id: 'files', d: 'M139 236 C205 236 205 156 286 156' },
    { id: 'm1', d: 'M286 156 C390 156 360 30 433 30' },
    { id: 'm2', d: 'M286 156 C410 156 410 112 473 112' },
    { id: 'm3', d: 'M286 156 C410 156 410 200 473 200' },
    { id: 'cloud', d: 'M286 156 C390 156 360 282 433 282' },
  ];
  protected readonly narrowWires: Wire[] = [
    { id: 'teams', d: 'M84 60 C84 110 170 100 170 186' },
    { id: 'files', d: 'M256 60 C256 110 170 100 170 186' },
    { id: 'm1', d: 'M170 186 C170 320 41 270 41 362' },
    { id: 'm2', d: 'M170 186 C170 320 127 300 127 362' },
    { id: 'm3', d: 'M170 186 C170 320 213 300 213 362' },
    { id: 'cloud', d: 'M170 186 C170 320 299 270 299 362' },
  ];

  protected readonly current = signal(0);
  protected readonly paused = signal(false);
  protected readonly scene = computed(() => this.scenes[this.current()]);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
        this.paused.set(true);
      }
      const timer = setInterval(() => {
        if (!this.paused()) this.current.update((i) => (i + 1) % this.scenes.length);
      }, STEP_MS);
      destroyRef.onDestroy(() => clearInterval(timer));
    });
  }

  protected show(index: number): void {
    this.paused.set(true);
    this.current.set(index);
  }

  protected isFlowing(id: NodeId): boolean {
    return this.scene().flows.includes(id);
  }

  protected isDown(id: NodeId): boolean {
    return this.scene().down.includes(id);
  }
}
