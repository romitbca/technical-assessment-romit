import { Routes } from '@angular/router';

export const routes: Routes = [
	{
		path: '',
		loadComponent: () =>
			import('./pages/rewards/rewards.page').then((m) => m.RewardsPage),
	},
	{
		path: '**',
		redirectTo: '',
		pathMatch: 'full',
	},
];

