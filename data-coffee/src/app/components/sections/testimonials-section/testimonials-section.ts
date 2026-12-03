import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Testimonial {
  company: string;
  mark: string;
  quote: string;
  name: string;
  role: string;
  tone: string;
}

@Component({
  imports: [RouterLink],
  selector: 'app-testimonials-section',
  styleUrl: './testimonials-section.css',
  templateUrl: './testimonials-section.html',
})
export class TestimonialsSection {
  protected readonly testimonials: Testimonial[] = [
    { company: 'Company name', mark: 'C', tone: 'mint', quote: 'Customer quote placeholder. Replace with an approved customer story about bringing AI work together.', name: 'Customer name', role: 'Title, Company' },
    { company: 'Company name', mark: 'C', tone: 'coral', quote: 'Customer quote placeholder. Replace with an approved customer story about finding answers in team documents.', name: 'Customer name', role: 'Title, Company' },
    { company: 'Company name', mark: 'C', tone: 'lime', quote: 'Customer quote placeholder. Replace with an approved customer story about comparing models with confidence.', name: 'Customer name', role: 'Title, Company' },
  ];
}
