import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { NavBarComponent } from 'app/common_components/nav-bar/nav-bar.component';

@Component({
  selector: 'app-user-center',
  imports: [
    RouterOutlet,
    NavBarComponent,
  ],
  templateUrl: './user-center.component.html',
  styleUrl: './user-center.component.css'
})
export class UserCenterComponent {

}
