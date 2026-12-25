import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SectionHeader } from '../../ui/section-header/section-header';

@Component({
  imports: [RouterLink, SectionHeader],
  selector: 'app-cost-performance',
  templateUrl: './cost-performance.html',
  styleUrl: './cost-performance.css',
})
export class CostPerformance {
  readonly mode = input<'business' | 'technical'>('business');

  protected readonly businessSavings = [
    {
      cut: '-35%',
      title: 'Instant Answer Reuse',
      result: 'Repeat team questions are answered immediately at $0 extra cost.',
    },
    {
      cut: '-20%',
      title: 'Smart File Focus',
      result: 'Reads only the exact matching pages, so it never pays to resend 100-page PDFs.',
    },
    {
      cut: '-7%',
      title: 'Right-Sized AI Choice',
      result: 'Routine work uses fast, efficient models while complex work uses top models.',
    },
  ];

  protected readonly technicalSavings = [
    {
      cut: '-35%',
      title: 'Permission-Scoped Semantic & Prompt Cache',
      result: 'Workspace-isolated 42ms cosine cache hits + provider prefix caching.',
    },
    {
      cut: '-20%',
      title: 'Adaptive Hybrid RAG & Compaction',
      result: 'BM25 + dense vector retrieval + semantic reranking + conversation trimming.',
    },
    {
      cut: '-7%',
      title: 'Cost-Aware Routing & Token Budgets',
      result: 'Registry tiering, dynamic max-token sizing, and sliding-window rate limits.',
    },
  ];
}
