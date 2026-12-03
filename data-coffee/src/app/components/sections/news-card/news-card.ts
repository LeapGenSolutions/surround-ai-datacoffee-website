import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface NewsArticle {
  category: string;
  title: string;
  image: string;
  alt: string;
}

@Component({
  imports: [RouterLink],
  selector: 'app-news-card',
  styleUrl: './news-card.css',
  templateUrl: './news-card.html',
})
export class NewsCard {
  readonly article = input.required<NewsArticle>();
}
