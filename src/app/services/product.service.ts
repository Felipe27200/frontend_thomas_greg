import { inject, Injectable } from '@angular/core';

import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';

import { catchError } from 'rxjs';

import CreateProduct from 'app/interface/create-product';
import { environment } from 'environments/environment';

import { ErrorHandlerService } from './error-handler.service';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private prefixUrl = environment.apiUrl + "/api/products";
  private http: HttpClient = inject(HttpClient);
  private errorHandler: ErrorHandlerService = inject(ErrorHandlerService);

  httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
  };

  constructor() { }

  createProduct(product: CreateProduct)
  {
    let url = this.prefixUrl + "/create";

    return this.http.post<any>(url, product, this.httpOptions)
      .pipe(catchError(this.errorHandler.handleError));
  }
}
