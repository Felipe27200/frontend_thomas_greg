import { Component, EventEmitter, inject, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import CreateProduct from 'app/interface/create-product';

import { Button } from 'primeng/button';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-product-form',
  imports: [
    ReactiveFormsModule,
    Button,
    CardModule,
  ],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.css'
})
export class ProductFormComponent {
  @Input() title: string = '';
  @Input() product: any;

  @Output() eventEmitter = new EventEmitter();
  errors: any[] = [];

  private fb: FormBuilder = inject(FormBuilder)

  productForm = this.fb.group({
    name: ['', Validators.required],
    price: ['', Validators.required]
  });

  onSubmit ()
  {
    this.errors = [];

    if (!this.productForm.valid)
      return;

    if (this.name == null || this.name.value == null || this.name.value == undefined)
      this.errors.push("The name is required");
    if (this.price == null || this.price.value == null || this.price.value == undefined)
      this.errors.push("The price is required");

    if (isNaN(Number(this.price?.value)))
      this.errors.push('The price must be a number');
    if ((Number(this.price?.value)) <= 0)
      this.errors.push('The price must be greater than zero');

    if (this.errors.length > 0)
      return;

    let product: CreateProduct = {
      name: this.name?.value ?? '',
      price: Number(this.price?.value)
    }

    this.eventEmitter.emit(product);
  }

    ngOnChanges(changes: SimpleChanges): void {
    if (changes["product"] === null || changes["product"] === undefined 
      || changes["product"].currentValue === null || changes["product"].currentValue === undefined)
    {
      return;
    }

    this.product = changes["product"].currentValue;

    this.productForm.controls.name.setValue(this.product.name);
    this.productForm.controls.price.setValue(this.product.price);
  }

  get name() { return this.productForm.get('name'); }
  get price() { return this.productForm.get('price'); }
}
