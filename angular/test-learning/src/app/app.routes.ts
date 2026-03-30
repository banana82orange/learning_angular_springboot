import { Routes } from '@angular/router';
import { authGuard } from '../utils/Guard/auth-guard';
import { userAuthGuard } from '../utils/Guard/user-auth-guard';
import { matchGuardGuard } from '../utils/Guard/match-guard-guard';
import { exitGuardGuard } from '../utils/Guard/exit-guard-guard';


import { Mainlayout } from '../layout/mainlayout/mainlayout';
import { HomePage } from '../page/home-page/home-page';
import { SecondPage } from '../page/second-page/second-page';
import { ThridPage } from '../page/thrid-page/thrid-page';
import { Thrid2Page } from '../page/thrid2-page/thrid2-page';
export const routes: Routes = [
    {
        path: '',
        component: Mainlayout,
        canActivateChild: [authGuard],
        children: [
            {
                path: '', component: HomePage
                , canActivate: [authGuard],
            },
            {
                path: 'test', component: HomePage
                , canDeactivate: [exitGuardGuard]
            },
            {
                path: 'second', component: SecondPage,
                canActivate: [userAuthGuard]
            },
            {
                path: 'third', component: ThridPage,
                canMatch: [matchGuardGuard]
            },
            {
                path: 'third', component: Thrid2Page,
            }
        ]
    }
];
