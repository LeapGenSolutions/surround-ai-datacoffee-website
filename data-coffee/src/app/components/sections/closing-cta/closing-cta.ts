import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRODUCT_SIGN_UP_URL } from '../../../product-app';

@Component({
  imports: [RouterLink],
  selector: 'app-closing-cta',
  styleUrl: './closing-cta.css',
  templateUrl: './closing-cta.html',
})
export class ClosingCta {
  protected readonly signUpUrl = PRODUCT_SIGN_UP_URL;
}
