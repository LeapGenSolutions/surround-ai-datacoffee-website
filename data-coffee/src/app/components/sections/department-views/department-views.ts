import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { SectionHeader } from '../../ui/section-header/section-header';

interface TeamSlide {
  id: string;
  name: string;
  heroStat: string;
  heroStatLabel: string;
  headline: string;
  before: string;
  after: string;
  highlights: string[];
}

const TEAM_SLIDES: TeamSlide[] = [
  {
    id: 'leadership-finance',
    name: 'Leadership & Finance',
    heroStat: '62%',
    heroStatLabel: 'Lower company AI spend',
    headline: 'One predictable AI bill instead of five overlapping vendor subscriptions.',
    before: 'Paying per seat across scattered AI tools with zero department cost visibility.',
    after: 'One pooled platform with automatic spend cuts, hard budgets, and clear ROI by team.',
    highlights: ['Replaces 4–6 AI subscriptions', 'Live spend by department', 'Payback under 30 days'],
  },
  {
    id: 'sales-marketing',
    name: 'Sales & Marketing',
    heroStat: '3.5×',
    heroStatLabel: 'Faster customer proposals',
    headline: 'Turn past winning decks into customer-ready proposals in seconds.',
    before: 'Copy-pasting deal notes into one consumer AI tool with client data at risk.',
    after: 'Shared team spaces ground every draft in your real playbooks and hide private deal info.',
    highlights: ['Grounded in winning decks', 'Compare top models side by side', 'Client details shielded'],
  },
  {
    id: 'legal-hr',
    name: 'Legal, HR & Compliance',
    heroStat: 'Zero',
    heroStatLabel: 'Raw private data leaked',
    headline: 'Search contracts and policies safely with automatic privacy protection.',
    before: 'Employees paste names, salaries, and contract terms into external chat apps.',
    after: 'Sensitive details are masked automatically before leaving, and every answer cites the file.',
    highlights: ['Automatic redaction shield', 'Clickable contract citations', 'Complete audit trail'],
  },
  {
    id: 'ops-support',
    name: 'Operations & Support',
    heroStat: '4×',
    heroStatLabel: 'Faster issue resolution',
    headline: 'Instant answers from SOPs, manuals, and scanned PDFs — even at peak load.',
    before: 'Teams dig through folders for 15 minutes or stall whenever an AI vendor goes down.',
    after: 'Even scanned PDFs are searchable, repeat answers return instantly, and backup AI prevents outages.',
    highlights: ['Reads scanned PDFs & images', 'Instant repeat-answer reuse', '99.99% always-on uptime'],
  },
  {
    id: 'it-engineering',
    name: 'IT & Engineering',
    heroStat: '1',
    heroStatLabel: 'Governed stack for all AI',
    headline: 'Eliminate shadow AI with private Azure deployment and full oversight.',
    before: 'Every team manages separate keys, vendor bills, and unmonitored integrations.',
    after: 'One controlled gateway in your Azure cloud with SSO, approved models, and end-to-end traces.',
    highlights: ['Zero API keys in code', 'Private Azure cloud ready', 'Unified APIs & tool controls'],
  },
];

@Component({
  imports: [RouterLink, SectionHeader],
  selector: 'app-department-views',
  templateUrl: './department-views.html',
  styleUrl: './department-views.css',
})
export class DepartmentViews {
  protected readonly slides = TEAM_SLIDES;
  protected readonly activeIndex = signal(0);
  /** Continuous 0..1 progress across the entire scroll runway (for live scroll-linked underline). */
  protected readonly scrollProgress = signal(0);
  private readonly sectionRef = viewChild<ElementRef<HTMLElement>>('sectionRef');

  protected readonly active = computed(
    () => this.slides[this.activeIndex()] ?? this.slides[0],
  );

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (typeof window === 'undefined') return;
      const reducedMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) return;

      let rafId = 0;

      const syncFromScroll = () => {
        rafId = 0;
        if (window.innerWidth <= 900) return;
        const el = this.sectionRef()?.nativeElement;
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const headerOffset = 80;
        const runway = el.offsetHeight - window.innerHeight + headerOffset;
        if (runway <= 40) return;

        const traveled = headerOffset - rect.top;
        const progress = Math.max(0, Math.min(1, traveled / runway));
        this.scrollProgress.set(progress);

        const nextIdx = Math.min(
          this.slides.length - 1,
          Math.floor(progress * this.slides.length),
        );
        if (nextIdx !== this.activeIndex()) {
          this.activeIndex.set(nextIdx);
        }
      };

      const onScroll = () => {
        if (!rafId) rafId = requestAnimationFrame(syncFromScroll);
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      syncFromScroll();

      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        if (rafId) cancelAnimationFrame(rafId);
      });
    });
  }

  /** Fraction 0..1 filled within a specific tab's scroll segment. */
  protected tabFill(index: number): number {
    const seg = 1 / this.slides.length;
    const start = index * seg;
    const p = this.scrollProgress();
    if (p <= start) return index === this.activeIndex() ? 0.12 : 0;
    if (p >= start + seg) return 1;
    return Math.max(0.12, (p - start) / seg);
  }

  protected select(index: number): void {
    const clamped = Math.max(0, Math.min(this.slides.length - 1, index));
    this.activeIndex.set(clamped);

    if (typeof window === 'undefined' || window.innerWidth <= 900) {
      this.scrollProgress.set((clamped + 0.5) / this.slides.length);
      return;
    }

    const el = this.sectionRef()?.nativeElement;
    if (!el) return;
    const headerOffset = 80;
    const runway = el.offsetHeight - window.innerHeight + headerOffset;
    if (runway <= 40) return;

    const sectionTopDoc = window.scrollY + el.getBoundingClientRect().top;
    const targetProgress = (clamped + 0.18) / this.slides.length;
    const targetY = sectionTopDoc - headerOffset + targetProgress * runway;

    window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
  }

  protected step(delta: number): void {
    this.select(this.activeIndex() + delta);
  }
}
