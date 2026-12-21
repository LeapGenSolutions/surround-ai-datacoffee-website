import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  template: `
    <section class="not-found">
      <div class="wrap">
        <p class="eyebrow">Error 404</p>
        <h1 class="section-heading">This page doesn't exist.</h1>
        <p class="section-intro">The link may be old, or the address may have a typo.</p>
        <div class="not-found-actions">
          <a class="button" routerLink="/">Go to the homepage</a>
          <a class="text-link" routerLink="/demo">Get a demo <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .not-found { padding: 120px 0 140px; }
    .not-found-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 20px; margin-top: 28px; }
  `,
})
export class NotFoundPage {}
