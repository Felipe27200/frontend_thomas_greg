import { Routes } from '@angular/router';

import { authGuard } from 'app/guards/auth.guard';
import { ProductCenterComponent } from '../product/product-center/product-center.component';
import { ProductCreateComponent } from '../product/product-create/product-create.component';
import { ProductListComponent } from '../product/product-list/product-list.component';
import { ProductUpdateComponent } from '../product/product-update/product-update.component';
import { adminRoleGuard } from 'app/guards/admin-role.guard';

export const PRODUCT_ROUTES: Routes = [
  {
    path: '',
    component: ProductCenterComponent,
    canActivate: [authGuard],
    children: [{
      path: '',
      canActivateChild: [authGuard, adminRoleGuard],
      children: [
          { path: 'create', component: ProductCreateComponent },
          { path: ':id', component: ProductUpdateComponent },
          { path: '', component: ProductListComponent },
      ]
    }]
  }
];
