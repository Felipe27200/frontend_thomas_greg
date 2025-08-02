import { Routes } from '@angular/router';
import { AdminCenterComponent } from 'app/admin/admin-center/admin-center.component';
import { AdminListComponent } from 'app/admin/admin-list/admin-list.component';
import { AdminUpdateComponent } from 'app/admin/admin-update/admin-update.component';
import { ChangePasswordComponent } from 'app/admin/change-password/change-password.component';

import { authGuard } from 'app/guards/auth.guard';
import { adminRoleGuard } from 'app/guards/admin-role.guard';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: AdminCenterComponent,
    canActivate: [ authGuard, adminRoleGuard ],
    children: [{ 
      path: '',
      canActivateChild: [authGuard, adminRoleGuard],
      children:[
        { path: 'change-password/:id', component: ChangePasswordComponent },
        { path: ':id', component: AdminUpdateComponent },
        { path: '', component: AdminListComponent }
      ]
    }]
  }
];
