import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'login',
    title: 'Sign in · Mini SIEM',
    loadComponent: () =>
      import('./pages/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'dashboard',
    title: 'Dashboard · Mini SIEM',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/dashboard/dashboard.component').then((m) => m.DashboardComponent),
  },
  {
    path: 'alerts',
    title: 'Alerts · Mini SIEM',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/alerts/alerts.component').then((m) => m.AlertsComponent),
  },
  {
    path: 'alerts/new',
    title: 'New alert · Mini SIEM',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/alert-form/alert-form.component').then((m) => m.AlertFormComponent),
  },
  {
    path: 'alerts/:id/edit',
    title: 'Edit alert · Mini SIEM',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/alert-form/alert-form.component').then((m) => m.AlertFormComponent),
  },
  {
    path: 'alerts/:id',
    title: 'Alert details · Mini SIEM',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/alert-detail/alert-detail.component').then((m) => m.AlertDetailComponent),
  },
  {
    path: 'logs',
    title: 'Event stream · Mini SIEM',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/logs/logs.component').then((m) => m.LogsComponent),
  },
  {
    path: 'analyzer',
    title: 'Analyzer · Mini SIEM',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/analyzer/analyzer.component').then((m) => m.AnalyzerComponent),
  },
  {
    path: 'admin/users',
    title: 'Users · Mini SIEM',
    canActivate: [authGuard, roleGuard('admin')],
    loadComponent: () =>
      import('./pages/users/users.component').then((m) => m.UsersComponent),
  },
  {
    path: '**',
    title: 'Page not found · Mini SIEM',
    loadComponent: () =>
      import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent),
  },
];
