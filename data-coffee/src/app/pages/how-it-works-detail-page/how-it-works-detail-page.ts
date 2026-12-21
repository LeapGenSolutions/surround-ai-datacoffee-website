import { Component } from '@angular/core';
import { AgentsWorkflows } from '../../components/sections/agents-workflows/agents-workflows';
import { ChatJourney } from '../../components/sections/chat-journey/chat-journey';

@Component({
  selector: 'app-how-it-works-page',
  imports: [ChatJourney, AgentsWorkflows],
  template: '<app-chat-journey /><app-agents-workflows />',
})
export class HowItWorksDetailPage {}
