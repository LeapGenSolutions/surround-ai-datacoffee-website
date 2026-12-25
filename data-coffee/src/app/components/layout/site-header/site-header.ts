import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRODUCT_SIGN_IN_URL, PRODUCT_SIGN_UP_URL } from '../../../product-app';

@Component({
  imports: [RouterLink],
  selector: 'app-site-header',
  styleUrl: './site-header.css',
  templateUrl: './site-header.html',
  host: {
    '(document:keydown.escape)': 'closeMenu()',
  },
})
export class SiteHeader {
  protected readonly signInUrl = PRODUCT_SIGN_IN_URL;
  protected readonly signUpUrl = PRODUCT_SIGN_UP_URL;
  protected readonly menuOpen = signal(false);
  private readonly productMenu = viewChild<ElementRef<HTMLDetailsElement>>('productMenu');

  protected toggleMenu(): void {
    this.menuOpen.update((isOpen) => !isOpen);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
    const details = this.productMenu()?.nativeElement;
    if (details) details.open = false;
  }
}
