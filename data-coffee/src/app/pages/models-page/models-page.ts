import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  MODEL_CATALOG_ITEMS,
  MODEL_CATEGORIES,
  type CatalogModelItem,
  type ModelCategory,
} from '../../content/models';
import { ClosingCta } from '../../components/sections/closing-cta/closing-cta';

@Component({
  imports: [RouterLink, ClosingCta],
  selector: 'app-models-page',
  templateUrl: './models-page.html',
  styleUrl: './models-page.css',
})
export class ModelsPage {
  protected readonly categories = MODEL_CATEGORIES;
  protected readonly query = signal('');
  protected readonly category = signal<'all' | ModelCategory>('all');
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

    return MODEL_CATALOG_ITEMS.filter((item) => {
      if (cat !== 'all' && !item.categories.includes(cat)) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.provider.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.capabilities.some((c) => c.toLowerCase().includes(q))
      );
    });
  });

  protected readonly activeModel = computed<CatalogModelItem>(
    () =>
      MODEL_CATALOG_ITEMS.find((m) => m.id === this.selectedModelId()) ??
      this.filteredModels()[0] ??
      MODEL_CATALOG_ITEMS[0],
  );

  protected onSearch(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  protected selectModel(id: string): void {
    this.selectedModelId.set(id);
  }
}
