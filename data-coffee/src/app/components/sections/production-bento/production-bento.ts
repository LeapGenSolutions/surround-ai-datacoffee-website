import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BUSINESS_BENTO } from '../../../content/business';
import { PRODUCTION_BENTO } from '../../../content/platform';
import { SectionHeader } from '../../ui/section-header/section-header';

@Component({
  imports: [RouterLink, SectionHeader],
  selector: 'app-production-bento',
  templateUrl: './production-bento.html',
  styleUrl: './production-bento.css',
})
export class ProductionBento {
  readonly mode = input<'business' | 'technical'>('business');
  protected readonly isBusiness = computed(() => this.mode() === 'business');
  protected readonly items = computed(() =>
    this.isBusiness() ? BUSINESS_BENTO : PRODUCTION_BENTO,
  );
}
