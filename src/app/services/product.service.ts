import { inject, Injectable } from '@angular/core';

import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';

import { catchError, pipe } from 'rxjs';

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

  getActive()
  {
    let url = this.prefixUrl + "/find-active";

    return this.http.get<any>(url, this.httpOptions)
      .pipe(catchError(this.errorHandler.handleError));
  }

  getAll()
  {
    let url = this.prefixUrl + "/";

    return this.http.get<any>(url, this.httpOptions)
      .pipe(catchError(this.errorHandler.handleError));
  }

  getById(id: number)
  {
    let url = this.prefixUrl;

    return this.http.get<any>(`${url}/${id}`, this.httpOptions)
      .pipe(catchError(this.errorHandler.handleError));
  }

  changeState(product: any)
  {
    let url = this.prefixUrl;

    return this.http.put<any>(`${url}/change-state/${product.id}`, product, this.httpOptions)
      .pipe(catchError(this.errorHandler.handleError));
  }

  updateProduct(product: any, id: number | string)
  {
    return this.http.put<any>(`${this.prefixUrl}/${+id}`, product, this.httpOptions)
      .pipe(catchError(this.errorHandler.handleError))
  }
}
