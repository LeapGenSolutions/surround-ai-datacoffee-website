import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-trusted-logos',
  styleUrl: './trusted-logos.css',
  templateUrl: './trusted-logos.html',
})
export class TrustedLogos {
  protected readonly logoPlaceholders = [
    'YOUR LOGO', 'COMPANY', 'YOUR LOGO', 'COMPANY', 'YOUR LOGO', 'COMPANY',
    'YOUR LOGO', 'COMPANY', 'YOUR LOGO', 'COMPANY', 'YOUR LOGO', 'COMPANY',
  ];
}
