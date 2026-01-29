import { Routes } from '@angular/router';

import { ReactAppComponent } from './components/react-app/react-app.component';

import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ReactHostComponent } from './components/react-host/react-host.component';

export const routes: Routes = [
	{ path: 'dashboard', component: DashboardComponent },
	{ path: 'react-app', component: ReactAppComponent },
	{ path: 'react-host', component: ReactHostComponent },
];
