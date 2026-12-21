import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRODUCT_SIGN_IN_URL, PRODUCT_SIGN_UP_URL } from '../../../product-app';

@Component({
  imports: [RouterLink],
  selector: 'app-site-footer',
  styleUrl: './site-footer.css',
  templateUrl: './site-footer.html',
})
export class SiteFooter {
  protected readonly signInUrl = PRODUCT_SIGN_IN_URL;
  protected readonly signUpUrl = PRODUCT_SIGN_UP_URL;
}
