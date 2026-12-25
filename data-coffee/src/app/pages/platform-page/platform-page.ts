import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PLATFORM_PILLARS } from '../../content/platform';
import { GatewayVisualizer } from '../../components/sections/gateway-visualizer/gateway-visualizer';
import { ClosingCta } from '../../components/sections/closing-cta/closing-cta';

@Component({
  imports: [RouterLink, GatewayVisualizer, ClosingCta],
  selector: 'app-platform-page',
  templateUrl: './platform-page.html',
  styleUrl: './platform-page.css',
})
export class PlatformPage {
  protected readonly pillars = PLATFORM_PILLARS;
}
