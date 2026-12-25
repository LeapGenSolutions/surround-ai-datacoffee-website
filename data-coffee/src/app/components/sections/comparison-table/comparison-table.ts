import { Component, computed, input } from '@angular/core';
import { BUSINESS_COMPARISON_ROWS } from '../../../content/business';
import { COMPARISON_ROWS } from '../../../content/platform';
import { SectionHeader } from '../../ui/section-header/section-header';

@Component({
  imports: [SectionHeader],
  selector: 'app-comparison-table',
  templateUrl: './comparison-table.html',
  styleUrl: './comparison-table.css',
})
export class ComparisonTable {
  readonly mode = input<'business' | 'technical'>('business');
  protected readonly isBusiness = computed(() => this.mode() === 'business');
  protected readonly rows = computed(() =>
    this.isBusiness() ? BUSINESS_COMPARISON_ROWS : COMPARISON_ROWS,
  );
}
