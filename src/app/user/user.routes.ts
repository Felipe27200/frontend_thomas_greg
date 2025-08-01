import { Routes } from '@angular/router';

import { authGuard } from 'app/guards/auth.guard';

import { ChangePasswordComponent } from './change-password/change-password.component';
import { UserCenterComponent } from './user-center/user-center.component';
import { UserCreateComponent } from './user-create/user-create.component';
import { UserUpdateComponent } from './user-update/user-update.component';

export const routes: Routes = [
  { path: "signup", component: UserCreateComponent },
  { 
    path: "user-config",
    component: UserCenterComponent,
    canActivate: [ authGuard ],
    children: [{
      path: "",
      canActivateChild: [authGuard],
      children: [
        { path: '', component: UserUpdateComponent },
        { path: 'change-password', component: ChangePasswordComponent }
      ]
    }]
  }
];


    