import { Routes } from '@angular/router';

import { ReactAppComponent } from './components/react-app/react-app.component';

import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ReactHostComponent } from './components/react-host/react-host.component';
import { ReactWebComponent } from './components/react-web-component/react-web.component';

export const routes: Routes = [
	{ path: 'dashboard', component: DashboardComponent },
	{ path: 'react-app', component: ReactAppComponent },
	{ path: 'react-host', component: ReactHostComponent },
	{ path: 'react-web-component', component: ReactWebComponent },
];
