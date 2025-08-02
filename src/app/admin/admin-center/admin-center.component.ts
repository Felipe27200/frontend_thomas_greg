import { Component } from '@angular/core';
import { NavBarComponent } from "app/common_components/nav-bar/nav-bar.component";

import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-admin-center',
  imports: [
    RouterOutlet,
    NavBarComponent
  ],
  templateUrl: './admin-center.component.html',
  styleUrl: './admin-center.component.css'
})
export class AdminCenterComponent {

}
