import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/dashboard/dashboard.component').then((m) => m.DashboardComponent),
  },
  {
    path: 'alerts',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/alerts/alerts.component').then((m) => m.AlertsComponent),
  },
  {
    path: 'alerts/new',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/alert-form/alert-form.component').then((m) => m.AlertFormComponent),
  },
  {
    path: 'alerts/:id/edit',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/alert-form/alert-form.component').then((m) => m.AlertFormComponent),
  },
  {
    path: 'alerts/:id',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/alert-detail/alert-detail.component').then((m) => m.AlertDetailComponent),
  },
  {
    path: 'logs',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/logs/logs.component').then((m) => m.LogsComponent),
  },
  {
    path: 'analyzer',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/analyzer/analyzer.component').then((m) => m.AnalyzerComponent),
  },
  {
    path: 'admin/users',
    canActivate: [authGuard, roleGuard('admin')],
    loadComponent: () =>
      import('./pages/users/users.component').then((m) => m.UsersComponent),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent),
  },
];
