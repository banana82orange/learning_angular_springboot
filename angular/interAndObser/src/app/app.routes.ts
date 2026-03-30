import { Routes } from '@angular/router';
import { MainPage } from '../pages/main.page/main.page';
import { SecondPage } from '../pages/second-page/second-page';
import { NotfoundPage } from '../pages/notfound-page/notfound-page';
import { MainLayout } from '../layout/main.layout/main.layout';

export const routes: Routes = [
    {
        path: "",
        component: MainLayout,
        children: [
            {
                path: "",
                loadComponent: () => import('../pages/main.page/main.page').then(m => m.MainPage)

            },
            {
                path: "second",
                loadComponent: () => import('../pages/second-page/second-page').then(m => m.SecondPage)

            },
            {
                path: "**",
                loadComponent: () => import('../pages/notfound-page/notfound-page').then(m => m.NotfoundPage)

            }
        ]



    },


];
