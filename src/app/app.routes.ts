import { Routes } from '@angular/router';

import { LoginComponent } from './login/login.component';
import { UserCreateComponent } from './user/user-create/user-create.component';

export const routes: Routes = [
  { path: 'signup', component: UserCreateComponent },
  { 
    path: 'products', 
    loadChildren: () => import('./routes/produt.routes').then(m => m.PRODUCT_ROUTES)
  },
  { 
    path: 'user-config', 
    loadChildren: () => import('./routes/user.routes').then(m => m.USER_ROUTES)
  },
  {
    path: 'admin',
    loadChildren: () => import('./routes/admin.route').then(m => m.ADMIN_ROUTES)
  },
  { path: 'login', component: LoginComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];
