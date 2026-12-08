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
    {
      id: 'multi-model', kind: 'multi-model', title: 'Multi-model chat',
      description: 'Choose among models configured for your workspace and keep a conversation’s context together.',
      details: ['See the model and provider used for each response.', 'Responses stream as they arrive; interrupted generations are not marked complete.', 'Unavailable models return an error instead of silently switching providers.'],
    },
    {
      id: 'documents', kind: 'documents', title: 'Chat with your documents',
      description: 'Add files to a workspace, ask questions about successfully processed content, and inspect source references.',
      details: ['Text, code, DOCX, and text-layer PDFs have native extraction.', 'Scanned PDFs, images, XLSX, and PPTX need configured OCR.', 'Upload status reports extraction and indexing outcomes.'],
    },
    {
      id: 'arena', kind: 'arena', title: 'Model Arena',
      description: 'Send the same prompt to multiple configured models and compare their responses side by side.',
      details: ['Compare wording, reasoning, and usefulness against one prompt.', 'Use findings to decide which available model fits the task.', 'Arena conversations belong to the workspace you opened.'],
    },
  ];
}
