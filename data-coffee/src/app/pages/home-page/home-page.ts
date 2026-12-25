import { Component } from '@angular/core';
import { ClosingCta } from '../../components/sections/closing-cta/closing-cta';
import { DepartmentViews } from '../../components/sections/department-views/department-views';
import { HeroSection } from '../../components/sections/hero-section/hero-section';
import { HowItWorks } from '../../components/sections/how-it-works/how-it-works';
import { ProductionBento } from '../../components/sections/production-bento/production-bento';
import { ProductTour } from '../../components/sections/product-tour/product-tour';
import { WorkspaceModel } from '../../components/sections/workspace-model/workspace-model';

@Component({
  imports: [
    HeroSection,
    ProductTour,
    DepartmentViews,
    ProductionBento,
    HowItWorks,
    WorkspaceModel,
    ClosingCta,
  ],
  selector: 'app-home-page',
  templateUrl: './home-page.html',
})
export class HomePage {}
