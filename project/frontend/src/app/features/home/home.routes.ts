import { Routes } from '@angular/router';
import { MainLayout } from '../../layout/main-layout/main-layout';

export const homeRoutes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./home-page/home-page').then(m => m.HomePage),
      },
    ],
  },
];
