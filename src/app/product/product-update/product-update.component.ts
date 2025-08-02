import { Component, inject, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

import { ProductService } from '@services/product.service';
import { ProductFormComponent } from "../product-form/product-form.component";

import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { Toast } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { CommonResponseService } from '@services/common-response.service';

@Component({
  selector: 'app-product-update',
  imports: [
    ButtonModule,
    CardModule,
    ProductFormComponent,
    Toast
  ],
  providers: [MessageService],
  templateUrl: './product-update.component.html',
  styleUrl: './product-update.component.css'
})
export class ProductUpdateComponent implements OnInit {
  private productService = inject(ProductService);
  private messageService: MessageService = inject(MessageService);
  private commonResponseService: CommonResponseService = inject(CommonResponseService);

  private router = inject(Router);
  private route: ActivatedRoute = inject(ActivatedRoute)

  product: any;
  notFound: any;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (id === undefined || id === null || isNaN(id))
    {
      this.router.navigate(['/products']);
    }
    else
    {
      this.productService.getById(id)
        .subscribe({
          next: (response) => {
            this.product = response;
          },
          error: (error) => {
            this.notFound = error.error;
          }
        });
    }
  }

  comeBack()
  {
    this.router.navigate(["/products"]);
  }

   onSubmit(product: any)
  {
    this.productService.updateProduct(product, this.product.id)
      .subscribe({
        next: (response: any) => {
          this.router.navigate(['/products']);
        },
        error: (error: any) => {
          let listErrors = [];

          if (error.hasOwnProperty("error") && error.error.hasOwnProperty("message"))
            listErrors.push({ severity: 'error', summary: 'Error', detail: error.error.message });

          if (Array.isArray(error.error.errors))
          {
            error.error.errors.forEach((element: any) => {
              listErrors.push({ severity: 'error', summary: 'Error', detail: element });
            });
          }

          this.messageService.addAll(listErrors);
        }
      });
  }
}
