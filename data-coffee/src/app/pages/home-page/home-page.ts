import { Component } from '@angular/core';
import { ClosingCta } from '../../components/sections/closing-cta/closing-cta';
import { ComparisonTable } from '../../components/sections/comparison-table/comparison-table';
import { DepartmentViews } from '../../components/sections/department-views/department-views';
import { GatewayVisualizer } from '../../components/sections/gateway-visualizer/gateway-visualizer';
import { HeroSection } from '../../components/sections/hero-section/hero-section';
import { HowItWorks } from '../../components/sections/how-it-works/how-it-works';
import { PlatformBridge } from '../../components/sections/platform-bridge/platform-bridge';
import { ProductionBento } from '../../components/sections/production-bento/production-bento';
import { StatsBand } from '../../components/sections/stats-band/stats-band';
import { UsageDashboard } from '../../components/sections/usage-dashboard/usage-dashboard';
import { WorkspaceModel } from '../../components/sections/workspace-model/workspace-model';

@Component({
  imports: [
    HeroSection,
    StatsBand,
    DepartmentViews,
    GatewayVisualizer,
    PlatformBridge,
    ProductionBento,
    HowItWorks,
    ComparisonTable,
    WorkspaceModel,
    UsageDashboard,
    ClosingCta,
  ],
  selector: 'app-home-page',
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {}
