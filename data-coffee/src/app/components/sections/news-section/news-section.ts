import { Component } from '@angular/core';
import { NewsArticle, NewsCard } from '../news-card/news-card';

@Component({
  imports: [NewsCard],
  selector: 'app-news-section',
  styleUrl: './news-section.css',
  templateUrl: './news-section.html',
})
export class NewsSection {
  protected readonly articles: NewsArticle[] = [
    { category: 'From the blog', title: 'Better AI answers begin with better context', image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=82', alt: 'Notebook and pen on a desk' },
    { category: 'Teamwork', title: 'From individual prompts to shared team knowledge', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=82', alt: 'Team collaborating around a table' },
    { category: 'Product notes', title: 'Making model usage easier to understand', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=82', alt: 'Analytics dashboard on a laptop screen' },
  ];
}
