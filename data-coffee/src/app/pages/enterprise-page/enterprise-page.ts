import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ENTERPRISE_ARCHITECTURE, ENTERPRISE_CONTROLS } from '../../content/enterprise';
import { SectionHeader } from '../../components/ui/section-header/section-header';
import { ComparisonTable } from '../../components/sections/comparison-table/comparison-table';
import { ClosingCta } from '../../components/sections/closing-cta/closing-cta';

@Component({
  imports: [RouterLink, SectionHeader, ComparisonTable, ClosingCta],
  selector: 'app-enterprise-page',
  templateUrl: './enterprise-page.html',
  styleUrl: './enterprise-page.css',
})
export class EnterprisePage {
  protected readonly layers = ENTERPRISE_ARCHITECTURE;
  protected readonly controls = ENTERPRISE_CONTROLS;
}
