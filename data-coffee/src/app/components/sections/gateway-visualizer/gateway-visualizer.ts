import { Component, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GATEWAY_SCENARIOS, type GatewayScenarioId } from '../../../content/platform';
import { SectionHeader } from '../../ui/section-header/section-header';

interface FlowStepItem {
  num: string;
  label: string;
  sub: string;
  state: 'normal' | 'good' | 'warn' | 'skipped';
}

interface SimpleScenario {
  id: GatewayScenarioId;
  tab: string;
  techTab: string;
  headline: string;
  takeaway: string;
  chips: string[];
  steps: FlowStepItem[];
  techSteps: FlowStepItem[];
}

const SIMPLE_SCENARIOS: SimpleScenario[] = [
  {
    id: 'cache-hit',
    tab: 'Repeat Question',
    techTab: 'Semantic Cache Hit',
    headline: 'Already answered for your team — returned instantly at $0 extra cost.',
    takeaway: 'DataCoffee recognizes repeat questions inside your private workspace and answers immediately without calling a model again.',
    chips: ['0.04s response', '$0 extra AI cost', 'Private to your team'],
    steps: [
      { num: '01', label: 'Employee Asks', sub: 'Everyday question', state: 'normal' },
      { num: '02', label: 'Team Memory', sub: 'Match found ✓', state: 'good' },
      { num: '03', label: 'AI Model', sub: 'Skipped ($0 billed)', state: 'skipped' },
      { num: '04', label: 'Instant Answer', sub: 'Delivered in 0.04s', state: 'good' },
    ],
    techSteps: [
      { num: '01', label: 'Gateway Edge', sub: 'Auth + rate limit', state: 'normal' },
      { num: '02', label: 'Semantic Cache', sub: '0.96 cosine HIT ✓', state: 'good' },
      { num: '03', label: 'Upstream LLM', sub: 'Bypassed (0 tokens)', state: 'skipped' },
      { num: '04', label: 'SSE + Trace', sub: '42ms · W3C span', state: 'good' },
    ],
  },
  {
    id: 'optimized-route',
    tab: 'Private Document',
    techTab: 'Adaptive RAG & Redaction',
    headline: 'Reads only the exact matching pages — and hides private details first.',
    takeaway: 'Instead of paying to send a 100-page PDF, DataCoffee extracts only the key passages, strips sensitive names and keys, and cites every source.',
    chips: ['64% lower cost', 'Private data masked', 'Clickable source proof'],
    steps: [
      { num: '01', label: '100-Page File', sub: 'PDF, Word, or scan', state: 'normal' },
      { num: '02', label: 'Smart Focus', sub: 'Picks 2 key pages', state: 'good' },
      { num: '03', label: 'Privacy Shield', sub: 'Names & keys hidden', state: 'good' },
      { num: '04', label: 'Cited Answer', sub: 'Links back to pages', state: 'good' },
    ],
    techSteps: [
      { num: '01', label: 'Ingest / OCR', sub: 'Doc Intelligence', state: 'normal' },
      { num: '02', label: 'Hybrid Rerank', sub: '-64% prompt tokens', state: 'good' },
      { num: '03', label: 'Presidio Gate', sub: 'Pre-egress redaction', state: 'good' },
      { num: '04', label: 'Cited Stream', sub: '165ms TTFT · OTel', state: 'good' },
    ],
  },
  {
    id: 'provider-outage',
    tab: 'Model Busy / Down',
    techTab: '429 / 5xx Auto-Fallback',
    headline: 'Primary model slows down — DataCoffee switches seamlessly to a backup.',
    takeaway: 'Your team never sees an error screen or loses work. DataCoffee detects the slowdown automatically, routes to an approved backup, and labels which model answered.',
    chips: ['Switched in <80ms', 'Zero failed turns', '99.99% uptime'],
    steps: [
      { num: '01', label: 'Employee Asks', sub: 'Peak traffic hour', state: 'normal' },
      { num: '02', label: 'Primary Model', sub: 'Busy / slow ✕', state: 'warn' },
      { num: '03', label: 'Backup Model', sub: 'Auto-switched ✓', state: 'good' },
      { num: '04', label: 'Smooth Answer', sub: 'Zero interruption', state: 'good' },
    ],
    techSteps: [
      { num: '01', label: 'Gateway Edge', sub: 'Policy verified', state: 'normal' },
      { num: '02', label: 'Primary Upstream', sub: 'HTTP 429 detected ✕', state: 'warn' },
      { num: '03', label: 'Azure Foundry', sub: 'Failover 200 OK ✓', state: 'good' },
      { num: '04', label: 'Badged Stream', sub: 'X-AI-Model logged', state: 'good' },
    ],
  },
];

@Component({
  imports: [RouterLink, SectionHeader],
  selector: 'app-gateway-visualizer',
  templateUrl: './gateway-visualizer.html',
  styleUrl: './gateway-visualizer.css',
})
export class GatewayVisualizer {
  readonly mode = input<'business' | 'technical'>('business');
  readonly embedded = input<boolean>(false);
  protected readonly activeId = signal<GatewayScenarioId>('cache-hit');

  protected readonly scenarios = SIMPLE_SCENARIOS;
  protected readonly techData = GATEWAY_SCENARIOS;

  protected readonly isBusiness = computed(() => this.mode() === 'business');
  protected readonly current = computed(
    () => this.scenarios.find((s) => s.id === this.activeId()) ?? this.scenarios[0],
  );
  protected readonly currentTech = computed(
    () => this.techData.find((s) => s.id === this.activeId()) ?? this.techData[0],
  );

  protected select(id: GatewayScenarioId): void {
    this.activeId.set(id);
  }
}
