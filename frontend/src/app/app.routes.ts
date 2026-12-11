import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./pages/dashboard/dashboard.component').then((m) => m.DashboardComponent),
  },
  {
    path: 'alerts',
    loadComponent: () =>
      import('./pages/alerts/alerts.component').then((m) => m.AlertsComponent),
  },
  {
    path: 'alerts/new',
    loadComponent: () =>
      import('./pages/alert-form/alert-form.component').then((m) => m.AlertFormComponent),
  },
  {
    path: 'alerts/:id/edit',
    loadComponent: () =>
      import('./pages/alert-form/alert-form.component').then((m) => m.AlertFormComponent),
  },
  {
    path: 'alerts/:id',
    loadComponent: () =>
      import('./pages/alert-detail/alert-detail.component').then((m) => m.AlertDetailComponent),
  },
  {
    path: 'logs',
    loadComponent: () => import('./pages/logs/logs.component').then((m) => m.LogsComponent),
  },
  {
    path: 'analyzer',
    loadComponent: () =>
      import('./pages/analyzer/analyzer.component').then((m) => m.AnalyzerComponent),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent),
  },
];
