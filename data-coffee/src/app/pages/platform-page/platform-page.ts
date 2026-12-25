import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BUSINESS_PILLARS, PLATFORM_PILLARS } from '../../content/platform';
import { GatewayVisualizer } from '../../components/sections/gateway-visualizer/gateway-visualizer';
import { ClosingCta } from '../../components/sections/closing-cta/closing-cta';

@Component({
  imports: [RouterLink, GatewayVisualizer, ClosingCta],
  selector: 'app-platform-page',
  templateUrl: './platform-page.html',
  styleUrl: './platform-page.css',
})
export class PlatformPage {
  protected readonly technical = signal(false);
  protected readonly pillars = computed(() => (this.technical() ? PLATFORM_PILLARS : BUSINESS_PILLARS));
}
