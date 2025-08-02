import { Routes } from '@angular/router';

import { LoginComponent } from './login/login.component';
import { UserCreateComponent } from './user/user-create/user-create.component';

export const routes: Routes = [
  { path: 'signup', component: UserCreateComponent },
  { 
    path: 'products', 
    loadChildren: () => import('./product/produt.routes').then(m => m.PRODUCT_ROUTES)
  },
  { path: 'login', component: LoginComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];
