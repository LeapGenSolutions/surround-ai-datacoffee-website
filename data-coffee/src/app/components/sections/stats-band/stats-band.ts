import { Component, DestroyRef, ElementRef, afterNextRender, inject, signal } from '@angular/core';
import { BUSINESS_STATS } from '../../../content/business';
import type { StatMetric } from '../../../content/platform';

@Component({
  selector: 'app-stats-band',
  templateUrl: './stats-band.html',
  styleUrl: './stats-band.css',
})
export class StatsBand {
  protected readonly stats = BUSINESS_STATS;
  private readonly progress = signal(1);

  constructor() {
    const host: HTMLElement = inject(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (
        typeof IntersectionObserver === 'undefined' ||
        (typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      ) {
        return;
      }
      this.progress.set(0);
      let frame = 0;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / 1200);
            this.progress.set(1 - Math.pow(1 - t, 3));
            if (t < 1) frame = requestAnimationFrame(tick);
          };
          frame = requestAnimationFrame(tick);
        },
        { threshold: 0.2 },
      );
      observer.observe(host);
      destroyRef.onDestroy(() => {
        observer.disconnect();
        cancelAnimationFrame(frame);
      });
    });
  }

  protected formatStat(stat: StatMetric): string {
    const current = stat.value * this.progress();
    const num = stat.decimals ? current.toFixed(stat.decimals) : Math.round(current).toString();
    return `${stat.prefix ?? ''}${num}${stat.suffix}`;
  }
}
