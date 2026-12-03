import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		loadComponent: () => import('./pages/home-page/home-page').then((page) => page.HomePage),
	},
	{
		path: 'demo',
		loadComponent: () => import('./components/sections/demo-form/demo-form').then((page) => page.DemoForm),
	},
	{ path: '**', redirectTo: '' },
];
