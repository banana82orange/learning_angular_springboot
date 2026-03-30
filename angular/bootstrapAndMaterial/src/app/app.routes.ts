import { Routes } from '@angular/router';
import { MainLayout } from '../layouts/main.layout/main.layout';
import { MainPage } from '../pages/main.page/main.page';
import { SimpolePage } from '../pages/simpole.page/simpole.page';

export const routes: Routes = [
    {
        path: "",
        component: MainLayout,
        children: [
            {
                path: "",
                component: MainPage
            },
            {
                path: "simpole",
                component: SimpolePage
            }
        ]


    }


];
