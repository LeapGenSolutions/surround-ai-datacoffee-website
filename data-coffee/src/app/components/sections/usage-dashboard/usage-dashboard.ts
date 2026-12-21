import { Component, DestroyRef, ElementRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-usage-dashboard',
  styleUrl: './usage-dashboard.css',
  templateUrl: './usage-dashboard.html',
})
export class UsageDashboard {
  /** 0..1 progress of the count-up. Starts finished so reduced-motion users see final numbers. */
  private readonly progress = signal(1);
  protected readonly tokens = computed(() => `${(8.42 * this.progress()).toFixed(2)}M`);
  protected readonly spend = computed(() => `$${(284.6 * this.progress()).toFixed(2)}`);
  protected readonly credits = computed(() => `${Math.round(72 * this.progress())}%`);

  constructor() {
    const host: HTMLElement = inject(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      this.progress.set(0);
      let frame = 0;
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 1400);
          this.progress.set(1 - Math.pow(1 - t, 3));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      }, { threshold: 0.3 });
      observer.observe(host);
      destroyRef.onDestroy(() => {
        observer.disconnect();
        cancelAnimationFrame(frame);
      });
    });
  }
}
