import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  MODEL_CATALOG_ITEMS,
  MODEL_CATEGORIES,
  type CatalogModelItem,
  type ModelCategory,
} from '../../content/models';
import type { CodeTabExample } from '../../content/developers';
import { CodeTabs } from '../../components/ui/code-tabs/code-tabs';
import { ClosingCta } from '../../components/sections/closing-cta/closing-cta';

type SortMode = 'elo' | 'latency' | 'throughput' | 'savings';

@Component({
  imports: [RouterLink, CodeTabs, ClosingCta],
  selector: 'app-models-page',
  templateUrl: './models-page.html',
  styleUrl: './models-page.css',
})
export class ModelsPage {
  protected readonly categories = MODEL_CATEGORIES;
  protected readonly query = signal('');
  protected readonly category = signal<'all' | ModelCategory>('all');
  protected readonly sortBy = signal<SortMode>('elo');
  protected readonly selectedModelId = signal<string | null>(null);

  constructor() {
    const initialModel = inject(ActivatedRoute).snapshot.queryParamMap.get('model');
    if (initialModel && MODEL_CATALOG_ITEMS.some((m) => m.id === initialModel)) {
      this.selectedModelId.set(initialModel);
    }
  }

  protected readonly filteredModels = computed(() => {
    const q = this.query().trim().toLowerCase();
    const cat = this.category();
    const sort = this.sortBy();

    const list = MODEL_CATALOG_ITEMS.filter((item) => {
      if (cat !== 'all' && !item.categories.includes(cat)) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.provider.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.capabilities.some((c) => c.toLowerCase().includes(q))
      );
    });

    return [...list].sort((a, b) => {
      if (sort === 'latency') return a.ttftMs - b.ttftMs;
      if (sort === 'throughput') return b.throughputTps - a.throughputTps;
      if (sort === 'savings') return b.tokenSavingsPct - a.tokenSavingsPct;
      return (b.arenaElo ?? 0) - (a.arenaElo ?? 0);
    });
  });

  protected readonly activeModel = computed<CatalogModelItem>(
    () =>
      MODEL_CATALOG_ITEMS.find((m) => m.id === this.selectedModelId()) ??
      this.filteredModels()[0] ??
      MODEL_CATALOG_ITEMS[0],
  );

  protected readonly activeModelTabs = computed<CodeTabExample[]>(() => {
    const m = this.activeModel();
    const providerKey = m.provider.toLowerCase().includes('azure')
      ? 'azure'
      : m.provider.toLowerCase().includes('anthropic')
        ? 'anthropic'
        : m.provider.toLowerCase().includes('google')
          ? 'google'
          : 'openai';
    return [
      {
        id: 'curl',
        label: 'cURL',
        language: 'bash',
        code: `curl -N https://api.datacoffee.ai/api/v1/llm/stream \\
  -H "Content-Type: application/json" \\
  -H "X-API-Key: $DATACOFFEE_API_KEY" \\
  -d '{
    "provider": "${providerKey}",
    "model": "${m.id}",
    "messages": [{ "role": "user", "content": "Analyze our workspace Q4 metrics." }]
  }'`,
      },
      {
        id: 'ts',
        label: 'TypeScript',
        language: 'ts',
        code: `const res = await fetch('https://api.datacoffee.ai/api/v1/llm/stream', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'X-API-Key': apiKey },
  body: JSON.stringify({
    provider: '${providerKey}',
    model: '${m.id}',
    messages: [{ role: 'user', content: 'Analyze our workspace Q4 metrics.' }],
  }),
});`,
      },
    ];
  });

  protected onSearch(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  protected onSort(event: Event): void {
    this.sortBy.set((event.target as HTMLSelectElement).value as SortMode);
  }

  protected selectModel(id: string): void {
    this.selectedModelId.set(id);
  }
}
