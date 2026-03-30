import { Routes } from '@angular/router';
import { DashboardLayout } from '@layout/dashboard-layout/dashboard-layout';

export const dashboardRoutes: Routes = [
  {
    path: '',
    component: DashboardLayout,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./dashboard-page/dashboard-page').then(m => m.DashboardPage),
      },
    ],
  },
];
