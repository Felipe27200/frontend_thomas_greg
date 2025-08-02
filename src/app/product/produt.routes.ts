import { Routes } from '@angular/router';

import { authGuard } from 'app/guards/auth.guard';
import { ProductCenterComponent } from './product-center/product-center.component';
import { ProductCreateComponent } from './product-create/product-create.component';
import { ProductListComponent } from './product-list/product-list.component';

export const PRODUCT_ROUTES: Routes = [
  {
    path: '',
    component: ProductCenterComponent,
    canActivate: [authGuard],
    children: [{
      path: '',
      canActivateChild: [authGuard],
      children: [
          { path: 'create', component: ProductCreateComponent },
          { path: '', component: ProductListComponent },
      ]
    }]
  }
];
