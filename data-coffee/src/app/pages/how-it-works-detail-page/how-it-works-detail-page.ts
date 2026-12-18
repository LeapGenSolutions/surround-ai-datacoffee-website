import { Component } from '@angular/core';
import { AgentsWorkflows } from '../../components/sections/agents-workflows/agents-workflows';

@Component({
  selector: 'app-how-it-works-page',
  imports: [AgentsWorkflows],
  template: '<app-agents-workflows />',
})
export class HowItWorksDetailPage {}