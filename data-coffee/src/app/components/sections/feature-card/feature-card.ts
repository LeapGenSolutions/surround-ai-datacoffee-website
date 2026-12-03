import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export type FeatureKind = 'multi-model' | 'documents' | 'arena' | 'workspaces';

export interface FeatureCardData {
  id: string;
  kind: FeatureKind;
  title: string;
  description: string;
}

@Component({
  imports: [RouterLink],
  selector: 'app-feature-card',
  styleUrl: './feature-card.css',
  templateUrl: './feature-card.html',
})
export class FeatureCard {
  readonly feature = input.required<FeatureCardData>();
}
