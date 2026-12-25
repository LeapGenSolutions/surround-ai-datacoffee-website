import { Component, ElementRef, signal, viewChildren } from '@angular/core';
import { RouterLink } from '@angular/router';

interface TourStop {
  id: string;
  tab: string;
  headline: string;
  text: string;
  points: string[];
  alt: string;
}

const TOUR_STOPS: TourStop[] = [
  {
    id: 'chat',
    tab: 'Ask your files',
    headline: 'Ask a question. See exactly where the answer came from.',
    text: 'Attach contracts, reports, or policies and ask in plain language.',
    points: ['Sources linked in the answer', 'Switch models in the same chat', 'Cost shown before you send'],
    alt: 'DataCoffee chat answering a question about contract renewals with a table and links to the source files',
  },
  {
    id: 'arena',
    tab: 'Compare models',
    headline: 'One prompt, two models. Keep the better answer.',
    text: 'Model Arena hides the names, so your team picks on quality and not on brand.',
    points: ['Side-by-side answers', 'Blind voting', 'A leaderboard from your own votes'],
    alt: 'DataCoffee Model Arena showing two answers to the same prompt side by side with voting buttons',
  },
  {
    id: 'team',
    tab: 'Work as a team',
    headline: 'Shared chats and shared files, in one place.',
    text: 'Give each project a workspace, so nobody starts from an empty chat.',
    points: ['Team chats everyone can follow', 'One set of project documents', 'Roles for each member'],
    alt: 'DataCoffee team workspace with shared chats on the left and team documents on the right',
  },
  {
    id: 'usage',
    tab: 'Track spend',
    headline: 'See what AI costs, model by model.',
    text: 'Every request is recorded, so the bill is never a surprise.',
    points: ['Credits used each day', 'Usage split by model', 'Export to CSV'],
    alt: 'DataCoffee usage page showing credits, daily consumption, usage by model, and activity history',
  },
];

@Component({
  imports: [RouterLink],
  selector: 'app-product-tour',
  styleUrl: './product-tour.css',
  templateUrl: './product-tour.html',
})
export class ProductTour {
  protected readonly stops = TOUR_STOPS;
  protected readonly active = signal(0);
  private readonly tabs = viewChildren<ElementRef<HTMLButtonElement>>('tab');

  protected onKeydown(event: KeyboardEvent): void {
    const last = this.stops.length - 1;
    const current = this.active();
    const next = {
      ArrowRight: current === last ? 0 : current + 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    this.active.set(next);
    this.tabs()[next].nativeElement.focus();
  }
}
