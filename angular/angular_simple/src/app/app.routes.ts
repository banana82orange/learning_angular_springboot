import { Routes } from '@angular/router';
import { SimplePage } from '../pages/simple-page/simple-page';
import { Second } from '../pages/second/second';
import { MainLayout } from '../layouts/main-layout/main-layout';
import { FormValidator } from '../pages/form-validator/form-validator';
import { ProductSearchComponent } from '../pages/product-search-component/product-search-component';
import { Pipes } from '../pages/pipes/pipes';
import { TextInperPolcationAndBinding } from '../pages/text-inper-polcation-and-binding/text-inper-polcation-and-binding';
import { MvAndBootstrap } from '../pages/mv-and-bootstrap/mv-and-bootstrap';
import { Login } from '../features/login/login';
export const routes: Routes = [
    {
        path: '', component: MainLayout,
        children: [
            { path: '', component: SimplePage },
            { path: 'second', component: Second },
            { path: 'form-validator', component: FormValidator },
            { path: 'product-search-component', component: ProductSearchComponent },
            { path: 'pipes', component: Pipes },
            { path: 'text-inper-polcation-and-binding', component: TextInperPolcationAndBinding },
            { path: 'mv-and-bootstrap', component: MvAndBootstrap },
        ],
    },
    {
        path: 'login', component: Login
    }
];