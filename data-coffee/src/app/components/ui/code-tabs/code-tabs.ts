import { Component, computed, input, signal } from '@angular/core';
import type { CodeTabExample } from '../../../content/developers';

@Component({
  selector: 'app-code-tabs',
  templateUrl: './code-tabs.html',
  styleUrl: './code-tabs.css',
})
export class CodeTabs {
  readonly tabs = input.required<CodeTabExample[]>();
  readonly title = input<string>('');
  protected readonly activeIndex = signal(0);
  protected readonly copied = signal(false);

  protected readonly currentTab = computed(() => {
    const list = this.tabs();
    return list[this.activeIndex()] ?? list[0];
  });

  protected selectTab(index: number): void {
    this.activeIndex.set(index);
    this.copied.set(false);
  }

  protected async copyCode(): Promise<void> {
    const code = this.currentTab()?.code;
    if (!code || typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(code);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 1800);
    } catch {
      this.copied.set(false);
    }
  }
}
