import { Component, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import { DOCUMENT, ViewportScroller } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { SiteFooter } from './components/layout/site-footer/site-footer';
import { SiteHeader } from './components/layout/site-header/site-header';
import { startRevealOnScroll } from './reveal-on-scroll';

const SITE_URL = 'https://nice-bush-03e07f10f.4.azurestaticapps.net';

@Component({
  imports: [
    SiteHeader,
    SiteFooter,
    RouterOutlet,
  ],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  constructor() {
    const host: HTMLElement = inject(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    const scroller = inject(ViewportScroller);
    const document = inject(DOCUMENT);

    // One canonical URL per page (path only, no fragment or query).
    inject(Router).events.pipe(filter((e) => e instanceof NavigationEnd), takeUntilDestroyed()).subscribe((e) => {
      const path = new URL(e.urlAfterRedirects, SITE_URL).pathname;
      document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE_URL + path);
    });

    afterNextRender(() => {
      // Keep anchor targets clear of the sticky header.
      scroller.setOffset(() => [0, (host.querySelector<HTMLElement>('.site-header')?.offsetHeight ?? 0) + 12]);
      destroyRef.onDestroy(startRevealOnScroll(host));
    });
  }
}
