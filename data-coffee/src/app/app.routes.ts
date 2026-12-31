import { Routes } from '@angular/router';
import { PRODUCT_SIGN_IN_URL, PRODUCT_SIGN_UP_URL, redirectTo } from './product-app';

export const routes: Routes = [
	{
		path: '',
		title: 'DataCoffee | One AI hub for your whole company',
		loadComponent: () => import('./pages/home-page/home-page').then((page) => page.HomePage),
	},
	{
		path: 'platform',
		title: 'Platform | Lower AI cost, private data, backup models | DataCoffee',
		loadComponent: () => import('./pages/platform-page/platform-page').then((page) => page.PlatformPage),
	},
	{
		path: 'models',
		title: 'Model catalog | DataCoffee',
		loadComponent: () => import('./pages/models-page/models-page').then((page) => page.ModelsPage),
	},
	{
		path: 'developers',
		title: 'Developers & Gateway API | DataCoffee',
		loadComponent: () => import('./pages/developers-page/developers-page').then((page) => page.DevelopersPage),
	},
	{
		path: 'enterprise',
		title: 'Enterprise Infrastructure & Governance | DataCoffee',
		loadComponent: () => import('./pages/enterprise-page/enterprise-page').then((page) => page.EnterprisePage),
	},
	{
		path: 'how-it-works-detail',
		title: 'How it works | DataCoffee',
		loadComponent: () => import('./pages/how-it-works-detail-page/how-it-works-detail-page').then((page) => page.HowItWorksDetailPage),
	},
	{
		path: 'why',
		redirectTo: '',
		pathMatch: 'full',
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
		loadComponent: () => import('./pages/sign-up-page/sign-up-page').then((page) => page.SignUpPage),
	},
	{
		path: 'signin',
		title: 'Sign In | DataCoffee',
		canActivate: [redirectTo(PRODUCT_SIGN_IN_URL)],
		children: [],
	},
	{
		path: '**',
		title: 'Page not found | DataCoffee',
		loadComponent: () => import('./pages/not-found-page/not-found-page').then((page) => page.NotFoundPage),
	},
];
