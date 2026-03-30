import { Routes } from '@angular/router';
import { Mainlayout } from './layouts/mainlayout/mainlayout';
import { deactiveGuard } from 'core/guard/deactive-guard';
import { canActiveGuard } from 'core/guard/can-active-guard';
import { canMatchPageGuard } from 'core/guard/can-match-page-guard';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
    },
    {
        path: '',
        component: Mainlayout,
        children: [
            {
                path: 'home',
                loadComponent: () => import('./features/home/home').then(m => m.Home)
            },
            {
                path: 'text-interpolation',
                loadComponent: () => import('./features/text-interpolation/text-interpolation').then(m => m.TextInterpolation)
            },
            {
                path: 'cli-life-cycle',
                loadComponent: () => import('./features/cli-life-cycle/cli-life-cycle').then(m => m.CliLifeCycle)
            },
            {
                path: 'component-interaction',
                loadComponent: () => import('./features/component-interaction/component-interaction').then(m => m.ComponentInteraction)
            },
            {
                path: 'viewchild-parent',
                loadComponent: () => import('./features/viewchild-parent/viewchild-parent').then(m => m.ViewchildParent)
            },
            {
                path: 'form-value-change',
                loadComponent: () => import('./features/form-value-change/form-value-change').then(m => m.FormValueChange)
            },
            {
                path: 'pipes-and-services',
                loadComponent: () => import('./features/pipes-and-services/pipes-and-services').then(m => m.PipesAndServices)
            },
            {
                path: 'form-template',
                loadComponent: () => import('./features/form-template/form-template').then(m => m.FormTemplate)
            },
            {
                path: 'change-detection',
                loadComponent: () => import('./features/change-detection/change-detection').then(m => m.ChangeDetection)
            },
            {
                path: 'observable-rxjs',
                loadComponent: () => import('./features/observable-rxjs/observable-rxjs').then(m => m.ObservableRxjs)
            },
            {
                path: 'admin',
                loadComponent: () => import('./features/admin-page/admin-page').then(m => m.AdminPage),
                canActivate: [canActiveGuard],
                canDeactivate: [deactiveGuard],
            },
            {
                path: 'admin-page',
                loadComponent: () => import('./features/admin-page/admin-page').then(m => m.AdminPage),
                canMatch: [canMatchPageGuard],
            },
            {
                path: 'admin-page',
                loadComponent: () => import('./features/user-page/user-page').then(m => m.UserPage),
            }

        ]
    }
];
