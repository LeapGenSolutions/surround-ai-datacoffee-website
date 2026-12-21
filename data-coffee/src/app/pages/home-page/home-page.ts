import { Component } from '@angular/core';
import { ClosingCta } from '../../components/sections/closing-cta/closing-cta';
import { FeaturesSection } from '../../components/sections/features-section/features-section';
import { HowItWorks } from '../../components/sections/how-it-works/how-it-works';
import { HeroSection } from '../../components/sections/hero-section/hero-section';
import { ModelValue } from '../../components/sections/model-value/model-value';
import { UsageDashboard } from '../../components/sections/usage-dashboard/usage-dashboard';
import { WorkspaceModel } from '../../components/sections/workspace-model/workspace-model';

@Component({
  imports: [HeroSection, WorkspaceModel, HowItWorks, FeaturesSection, ModelValue, UsageDashboard, ClosingCta],
  selector: 'app-home-page',
  templateUrl: './home-page.html',
})
export class HomePage {}