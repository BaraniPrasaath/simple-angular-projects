import { Routes } from '@angular/router';
import { Products } from './Crud/products/products';
import { Main } from './main/main';
import { AddProductForm } from './Crud/add-product-form/add-product-form';

export const routes: Routes = [
  { path: '', component: Main },
  { path: 'products', component: Products },
  { path: 'products/add', component: AddProductForm },
];
