import { Routes } from '@angular/router';
import { MainLayout } from '@mainlayout/main-layout/main-layout';

export const routes: Routes = [
    {
        path: '',
        component: MainLayout,
        children: [
            {
                path: '',
                loadComponent: () => import('@pages/homepage/homepage').then(m => m.Homepage)
            },
            {
                path: 'product',
                loadComponent: () => import('@pages/product-page/product-page').then(m => m.ProductPage)
            },
            //     {
            //         path: 'mark',
            //         loadComponent: () => import('@components/mark/mark').then(m => m.Mark)
            //     }
        ]
    }
];
