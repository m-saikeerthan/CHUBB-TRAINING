import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Products } from './products/products';
import { ProductsDetails } from './products-details/products-details';
import { Notfound } from './notfound/notfound';
import {About} from './about/about';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: Products },
  { path: 'product-details/:id/:name', component: ProductsDetails },
  { path: 'product-details/:id', component: ProductsDetails },
  { path: 'product-details', component: ProductsDetails },

  { path: '**', component: Notfound }
];