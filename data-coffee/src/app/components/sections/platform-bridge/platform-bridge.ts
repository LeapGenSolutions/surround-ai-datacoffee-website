import { Component, computed, input } from '@angular/core';
import { PLATFORM_BRIDGE_LAYERS } from '../../../content/business';

@Component({
  selector: 'app-platform-bridge',
  templateUrl: './platform-bridge.html',
  styleUrl: './platform-bridge.css',
})
export class PlatformBridge {
  readonly mode = input<'business' | 'technical'>('business');
  readonly embedded = input<boolean>(false);
  protected readonly isBusiness = computed(() => this.mode() === 'business');
  protected readonly layers = PLATFORM_BRIDGE_LAYERS;
}
