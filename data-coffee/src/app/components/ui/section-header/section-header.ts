import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-header',
  templateUrl: './section-header.html',
  styleUrl: './section-header.css',
})
export class SectionHeader {
  readonly eyebrow = input<string>('');
  readonly heading = input.required<string>();
  readonly intro = input<string>('');
  readonly align = input<'left' | 'center'>('left');
  readonly tone = input<'light' | 'dark'>('light');
}
