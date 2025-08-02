import { Component, inject } from '@angular/core';
import { ProductFormComponent } from "../product-form/product-form.component";

import CreateProduct from 'app/interface/create-product';

import { ProductService } from '@services/product.service';
import { CommonResponseService } from '@services/common-response.service';

import { Toast } from 'primeng/toast';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-product-create',
  imports: [ProductFormComponent, Toast],
  templateUrl: './product-create.component.html',
  styleUrl: './product-create.component.css',
  providers: [MessageService]
})
export class ProductCreateComponent {
  private productService: ProductService = inject(ProductService);
  private messageService: MessageService = inject(MessageService);
  private commonResponseService: CommonResponseService = inject(CommonResponseService);

  onSubmit(createProduct: CreateProduct) 
  {
    this.productService.createProduct(createProduct)
      .subscribe({
        next: (response) => {
          console.log(response);
        },
        error: (error) => {
          this.messageService.addAll(this.commonResponseService.setToastErrorMessage(error));
        }
      });
  }
}
