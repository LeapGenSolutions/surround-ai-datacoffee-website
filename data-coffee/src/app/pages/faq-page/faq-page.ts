import { Component } from '@angular/core';
import { ProductFaq } from '../../components/sections/product-faq/product-faq';

@Component({
  selector: 'app-faq-page',
  imports: [ProductFaq],
  template: '<app-product-faq />',
})
export class FaqPage {}