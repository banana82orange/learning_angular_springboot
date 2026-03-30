import { HttpClient, HttpContext, HttpContextToken } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, pipe, take } from 'rxjs';
import { Products, resData } from '../pages/main.page/models/products';

export const SKIP_AUTH = new HttpContextToken(() => false);
@Injectable({
  providedIn: 'root',
})

export class ProductService {
  http = inject(HttpClient)
  url: string = "https://e07d3ed1-203c-404f-a26d-20a25e81c408.mock.pstmn.io"
  getProduct(searchTerm: string): Observable<resData> {

    return this.http.get<resData>(this.url + "/list")

  }
  getProductError(searchTerm: string): Observable<resData> {
    return this.http.get<resData>(this.url + "/listError")
  }
  postProduct(): Observable<resData> {
    return this.http.post<resData>(this.url + "/listError", { "empty": "banana" })
  }
  postProductWitContext(): Observable<resData> {
    return this.http.post<resData>(this.url + "/listError", { "empty": "banana" }, {
      context: new HttpContext().set(SKIP_AUTH, true)
    })
  }


}
