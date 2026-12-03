import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AnnouncementBar } from './components/layout/announcement-bar/announcement-bar';
import { SiteFooter } from './components/layout/site-footer/site-footer';
import { SiteHeader } from './components/layout/site-header/site-header';

@Component({
  imports: [
    AnnouncementBar,
    SiteHeader,
    SiteFooter,
    RouterOutlet,
  ],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}
