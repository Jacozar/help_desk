import { ResolveEnd, Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Dashboard } from './components/dashboard/dashboard';
import { ListIncidents } from './components/list-incidents/list-incidents';
import { DetailIncidents } from './components/detail-incidents/detail-incidents';
import { AsingIncidents } from './components/asing-incidents/asing-incidents';
import { ResolveIncidents } from './components/resolve-incidents/resolve-incidents';
import { agentGuard, authGuard, dispatcherGuard, resolutorGuard } from './guards/auth-guard';
import { CreateIncident } from './components/create-incident/create-incident';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: Login },
    { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },
    { path: 'incidents', component: ListIncidents, canActivate: [authGuard] },
    { path: 'detail/:id', component: DetailIncidents, canActivate: [authGuard] },
    { path: 'asign/:id', component: AsingIncidents, canActivate: [authGuard,dispatcherGuard] },
    { path: 'resolve/:id', component: ResolveIncidents, canActivate: [authGuard, resolutorGuard]},
    { path: 'create', component: CreateIncident, canActivate: [authGuard, agentGuard]},
    { path: '**', redirectTo:'/login', pathMatch: 'full'}
];
