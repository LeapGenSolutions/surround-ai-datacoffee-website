import { Component } from '@angular/core';
import { FeaturesSection } from '../../components/sections/features-section/features-section';
import { AgentsWorkflows } from '../../components/sections/agents-workflows/agents-workflows';
import { HowItWorks } from '../../components/sections/how-it-works/how-it-works';
import { HeroSection } from '../../components/sections/hero-section/hero-section';
import { LocalInstall } from '../../components/sections/local-install/local-install';
import { ProductFaq } from '../../components/sections/product-faq/product-faq';
import { UsageDashboard } from '../../components/sections/usage-dashboard/usage-dashboard';
import { WhyDataCoffee } from '../../components/sections/why-datacoffee/why-datacoffee';
import { WorkspaceModel } from '../../components/sections/workspace-model/workspace-model';

@Component({
  imports: [HeroSection, WorkspaceModel, WhyDataCoffee, HowItWorks, FeaturesSection, AgentsWorkflows, LocalInstall, UsageDashboard, ProductFaq],
  selector: 'app-home-page',
  templateUrl: './home-page.html',
})
export class HomePage {}