import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  MODEL_CATALOG_ITEMS,
  MODEL_CATEGORIES,
  type ModelCategory,
} from '../../../content/models';
import { SectionHeader } from '../../ui/section-header/section-header';

@Component({
  imports: [RouterLink, SectionHeader],
  selector: 'app-model-catalog-preview',
  templateUrl: './model-catalog-preview.html',
  styleUrl: './model-catalog-preview.css',
})
export class ModelCatalogPreview {
  protected readonly categories = MODEL_CATEGORIES;
  protected readonly selectedCategory = signal<'all' | ModelCategory>('all');

  protected readonly visibleModels = computed(() => {
    const cat = this.selectedCategory();
    const list =
      cat === 'all'
        ? MODEL_CATALOG_ITEMS.filter((m) => m.featured)
        : MODEL_CATALOG_ITEMS.filter((m) => m.categories.includes(cat));
    return list.slice(0, 6);
  });

  protected selectCategory(cat: 'all' | ModelCategory): void {
    this.selectedCategory.set(cat);
  }

  protected speedLabel(ttftMs: number): string {
    if (ttftMs <= 130) return 'Instant';
    if (ttftMs <= 180) return 'Very Fast';
    return 'Deep Think';
  }
}
