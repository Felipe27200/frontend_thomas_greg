import { Routes } from '@angular/router';

import { authGuard } from 'app/guards/auth.guard';

import { ChangePasswordComponent } from '../user/change-password/change-password.component';
import { UserCenterComponent } from '../user/user-center/user-center.component';
import { UserCreateComponent } from '../user/user-create/user-create.component';
import { UserUpdateComponent } from '../user/user-update/user-update.component';

export const USER_ROUTES: Routes = [
  { 
    path: "",
    component: UserCenterComponent,
    canActivate: [ authGuard ],
    children: [{
      path: "",
      canActivateChild: [authGuard],
      children: [
        { path: 'change-password', component: ChangePasswordComponent },
        { path: '', component: UserUpdateComponent },
      ]
    }]
  }
];


    