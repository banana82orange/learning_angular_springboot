import { Routes } from '@angular/router';
import { Mainlayout } from '../layoutes/mainlayout/mainlayout';
import { SimplePage } from '../pages/simple-page/simple-page';

export const routes: Routes = [
    {
        path: "",
        component: Mainlayout,
        children: [{
            path: "",
            loadComponent: () => import('../pages/simple-page/simple-page').then(m => m.SimplePage),

        }]
    },
    {
        path: "module",
        // loadComponent: () =>
        //     import('../module/simple-module/simple-module-module').then(m => m.SimpleModuleModule),
        // loadChildren: () =>
        //     import('../module/simple-module/simple-module-module').then(m => m.SimpleModuleModule)
        loadChildren: () => import('./simple.routes').then(m => m.SIMPLE_ROUTES),

    }
];
