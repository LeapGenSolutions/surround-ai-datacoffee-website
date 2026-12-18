import { Component } from '@angular/core';
import { WhyDataCoffee } from '../../components/sections/why-datacoffee/why-datacoffee';

@Component({
  selector: 'app-why-page',
  imports: [WhyDataCoffee],
  template: '<app-why-datacoffee />',
})
export class WhyPage {}