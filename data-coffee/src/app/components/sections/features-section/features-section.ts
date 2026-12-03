import { Component } from '@angular/core';
import { FeatureCard, FeatureCardData } from '../feature-card/feature-card';

@Component({
  imports: [FeatureCard],
  selector: 'app-features-section',
  styleUrl: './features-section.css',
  templateUrl: './features-section.html',
})
export class FeaturesSection {
  protected readonly features: FeatureCardData[] = [
    { id: 'multi-model', kind: 'multi-model', title: 'Multi-model chat', description: 'Move between leading AI models in one conversation space. Keep the context, skip the tab shuffle.' },
    { id: 'documents', kind: 'documents', title: 'Chat with your documents', description: 'Ask questions across PDFs, Word, Excel, slides, images, code, and more. Get answers with sources attached.' },
    { id: 'arena', kind: 'arena', title: 'Model Arena', description: 'Put models side by side on the same prompt. Compare tone, reasoning, and results before you decide.' },
    { id: 'workspaces', kind: 'workspaces', title: 'Team workspaces', description: 'Share documents and chat history in dedicated spaces, so good thinking stays easy to find.' },
  ];
}
