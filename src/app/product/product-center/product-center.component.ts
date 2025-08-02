import { Component } from '@angular/core';

import { NavBarComponent } from 'app/common_components/nav-bar/nav-bar.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-product-center',
  imports: [
    NavBarComponent,
    RouterOutlet
],
  templateUrl: './product-center.component.html',
  styleUrl: './product-center.component.css'
})
export class ProductCenterComponent {

}
