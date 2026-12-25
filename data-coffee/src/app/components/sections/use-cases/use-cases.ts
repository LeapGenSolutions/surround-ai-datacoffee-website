import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { USE_CASES } from '../../../content/platform';
import { SectionHeader } from '../../ui/section-header/section-header';

@Component({
  imports: [RouterLink, SectionHeader],
  selector: 'app-use-cases',
  templateUrl: './use-cases.html',
  styleUrl: './use-cases.css',
})
export class UseCases {
  protected readonly cases = USE_CASES;
  protected readonly activeId = signal(USE_CASES[0].id);

  protected readonly current = computed(
    () => this.cases.find((c) => c.id === this.activeId()) ?? this.cases[0],
  );

  protected select(id: string): void {
    this.activeId.set(id);
  }
}
