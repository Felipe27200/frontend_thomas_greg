import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';

import { Card } from 'primeng/card';
import { Toast } from 'primeng/toast';
import { TableModule } from 'primeng/table';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { Button } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';

import { ConfirmationService, MessageService } from 'primeng/api';

import { ProductService } from '@services/product.service';
import { CommonResponseService } from '@services/common-response.service';

@Component({
  selector: 'app-product-list',
  imports: [
    CommonModule,
    Button,
    Card,
    ConfirmDialogModule,
    Toast,
    TableModule,
    IconFieldModule,
    InputIconModule,
    Toast,
  ],
  providers: [
    ConfirmationService,
    MessageService
  ],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit 
{
  private productService: ProductService = inject(ProductService);
  private messageService: MessageService = inject(MessageService);
  private confirmationService: ConfirmationService = inject(ConfirmationService)
  private commonResponseService: CommonResponseService = inject(CommonResponseService);
  private router: Router = inject(Router)
  private route: ActivatedRoute = inject(ActivatedRoute)

  products: any[] = [];

  ngOnInit(): void 
  {
    this.productService.getAll()
      .subscribe({
        next: (response) => {
          this.products = response;
        },
        error: (error) => {
          this.messageService.addAll(this.commonResponseService.setToastErrorMessage(error));
        }
      });
  }

  editProduct(id: string | number)
  {
    this.router.navigate(['/products', +id!]);
  }

  dialogChangeState(product: any, event: Event)
  {
    this.confirmationService.confirm({
      target: event.target as EventTarget,
      message: `Do you want to ${(product.active ? "Inactive" : "Active")} the Product: 
        <br><br><b>${product.name}</b>?`,
      header: 'Change State',
      icon: 'pi pi-info-circle',
      acceptButtonStyleClass:"p-button-danger p-button-text",
      rejectButtonStyleClass:"p-button-text p-button-text",
      acceptIcon:"none",
      rejectIcon:"none",

      accept: () => {
          this.changeState(product);
      },
      reject: () => { }
    });
  }

  changeState(product: any)
  {
    this.productService.changeState(product)
      .subscribe({
        next: (response) => {
          this.messageService.add({ severity: 'info', summary: 'Confirmed', detail: response.body });
          this.ngOnInit();
        },
        error: (error) => {
          if (error.hasOwnProperty("error") && error.error.hasOwnProperty("message"))
            this.messageService.add({ severity: 'error', summary: 'Error', detail: error.error.message });
        }
      });
  }
}
