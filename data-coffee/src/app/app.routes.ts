import { Routes } from '@angular/router';
import { PRODUCT_SIGN_IN_URL, PRODUCT_SIGN_UP_URL, redirectTo } from './product-app';

export const routes: Routes = [
	{
		path: '',
		title: 'DataCoffee | Every model. One workspace.',
		loadComponent: () => import('./pages/home-page/home-page').then((page) => page.HomePage),
	},
	{
		path: 'how-it-works-detail',
		title: 'How it works | DataCoffee',
		loadComponent: () => import('./pages/how-it-works-detail-page/how-it-works-detail-page').then((page) => page.HowItWorksDetailPage),
	},
	{
		path: 'why',
		title: 'Why DataCoffee',
		loadComponent: () => import('./pages/why-page/why-page').then((page) => page.WhyPage),
	},
	{
		path: 'faq',
		title: 'FAQ | DataCoffee',
		loadComponent: () => import('./pages/faq-page/faq-page').then((page) => page.FaqPage),
	},
	{
		path: 'demo',
		title: 'Get a Demo | DataCoffee',
		loadComponent: () => import('./components/sections/demo-form/demo-form').then((page) => page.DemoForm),
	},
	{
		path: 'signin',
		title: 'Sign In | DataCoffee',
		canActivate: [redirectTo(PRODUCT_SIGN_IN_URL)],
		children: [],
	},
	{
		path: 'signup',
		title: 'Sign Up | DataCoffee',
		canActivate: [redirectTo(PRODUCT_SIGN_UP_URL)],
		children: [],
	},
	{
		path: '**',
		title: 'Page not found | DataCoffee',
		loadComponent: () => import('./pages/not-found-page/not-found-page').then((page) => page.NotFoundPage),
	},
];
