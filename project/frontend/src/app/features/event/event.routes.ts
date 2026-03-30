import { Routes } from '@angular/router';
import { MainLayout } from '../../layout/main-layout/main-layout';

export const eventRoutes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: ':id',
        loadComponent: () =>
          import('./event-detail-page/event-detail-page').then(m => m.EventDetailPage),
      },
      { path: '', redirectTo: '/home', pathMatch: 'full' },
    ],
  },
];
