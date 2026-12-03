import { Component } from '@angular/core';
import { FeaturesSection } from '../../components/sections/features-section/features-section';
import { HowItWorks } from '../../components/sections/how-it-works/how-it-works';
import { HeroSection } from '../../components/sections/hero-section/hero-section';
import { NewsSection } from '../../components/sections/news-section/news-section';
import { ProductFaq } from '../../components/sections/product-faq/product-faq';
import { TestimonialsSection } from '../../components/sections/testimonials-section/testimonials-section';
import { TrustedLogos } from '../../components/sections/trusted-logos/trusted-logos';
import { UsageDashboard } from '../../components/sections/usage-dashboard/usage-dashboard';
import { WhyDataCoffee } from '../../components/sections/why-datacoffee/why-datacoffee';

@Component({
  imports: [HeroSection, TrustedLogos, WhyDataCoffee, HowItWorks, TestimonialsSection, FeaturesSection, UsageDashboard, NewsSection, ProductFaq],
  selector: 'app-home-page',
  templateUrl: './home-page.html',
})
export class HomePage {}