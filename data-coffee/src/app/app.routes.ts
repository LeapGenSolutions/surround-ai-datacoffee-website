import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		loadComponent: () => import('./pages/home-page/home-page').then((page) => page.HomePage),
	},
	{
		path: 'how-it-works-detail',
		loadComponent: () => import('./pages/how-it-works-detail-page/how-it-works-detail-page').then((page) => page.HowItWorksDetailPage),
	},
	{
		path: 'why',
		loadComponent: () => import('./pages/why-page/why-page').then((page) => page.WhyPage),
	},
	{
		path: 'faq',
		loadComponent: () => import('./pages/faq-page/faq-page').then((page) => page.FaqPage),
	},
	{
		path: 'demo',
		loadComponent: () => import('./components/sections/demo-form/demo-form').then((page) => page.DemoForm),
	},
	{
		path: 'signin',
		loadComponent: () => import('./pages/sign-in-page/sign-in-page').then((page) => page.SignInPage),
	},
	{
		path: 'signup',
		loadComponent: () => import('./pages/sign-up-page/sign-up-page').then((page) => page.SignUpPage),
	},
	{ path: '**', redirectTo: '' },
];
