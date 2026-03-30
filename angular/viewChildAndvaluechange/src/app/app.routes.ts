import { Routes } from '@angular/router';
import { Mainlayout } from '../layout/mainlayout/mainlayout';
import { Mainpage } from '../pages/mainpage/mainpage';
import { ViewChil } from '../pages/view-chil/view-chil';
import { deactiveTestGuard } from './guard/deactive-test-guard';
import { activeChildTestGuard } from './guard/active-child-test-guard';
import { ContractComponent } from 'pages/contract-component/contract-component';
import { testResolveResolver } from './resolve/test-resolve-resolver';
import { ProductListComponent } from 'pages/product-list-component/product-list-component';
import { ProductDetailComponent } from 'pages/product-detail-component/product-detail-component';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'home',
        component: Mainlayout,
        canActivateChild: [activeChildTestGuard],
        children: [
            {
                path: '',
                loadComponent: () => import('../pages/mainpage/mainpage').then(m => m.Mainpage),
                canDeactivate: [deactiveTestGuard],
                resolve: { userData: testResolveResolver }
            },
            {
                path: 'viewChildren',
                loadComponent: () => import('../pages/view-chil/view-chil').then(m => m.ViewChil)
            }
        ]
    }
    ,
    {
        path: 'contract',
        component: Mainlayout,
        children: [
            {
                path: '',
                loadComponent: () => import('../pages/contract-component/contract-component').then(m => m.ContractComponent)
            }
        ]
    },
    {
        path: "products", component: Mainlayout,
        children: [
            {
                path: "", component: ProductListComponent,
                data: { title: 'รายการสินค้าทั้งหมด' } // ส่ง Static Data
            },
            {
                path: ":id", component: ProductDetailComponent
            }
        ]
    },

];
