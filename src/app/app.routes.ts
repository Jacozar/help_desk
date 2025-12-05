import { ResolveEnd, Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Dashboard } from './components/dashboard/dashboard';
import { ListIncidents } from './components/list-incidents/list-incidents';
import { DetailIncidents } from './components/detail-incidents/detail-incidents';
import { AsingIncidents } from './components/asing-incidents/asing-incidents';
import { ResolveIncidents } from './components/resolve-incidents/resolve-incidents';
import { authGuard, dispatcherGuard, resolutorGuard } from './guards/auth-guard';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: Login },
    { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },
    { path: 'incidents', component: ListIncidents, canActivate: [authGuard] },
    { path: 'detailIncidents/:id', component: DetailIncidents, canActivate: [authGuard] },
    { path: 'asignIncidents/:id', component: AsingIncidents, canActivate: [dispatcherGuard] },
    { path: 'resolveIncidents/:id', component: ResolveIncidents, canActivate: [resolutorGuard]},
    { path: '**', redirectTo:'/login', pathMatch: 'full'}
];
