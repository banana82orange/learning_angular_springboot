import { Component, inject, model, signal } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, debounceTime, distinctUntilChanged, filter, map, Observable, of, shareReplay, switchMap, take, tap } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { Products } from './models/products'
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-main.page',
  standalone: true,
  imports: [AsyncPipe, FormsModule],
  templateUrl: './main.page.html',
  styleUrl: './main.page.css',
})
export class MainPage {
  productservice = inject(ProductService)
  searchTerm = model<string>('')

  products$ = toObservable(this.searchTerm).pipe(
    debounceTime(500),
    filter(term => {
      if (term.length < 3) {
        console.log('ข้อมูลยังไม่พอ ไม่ยิง API นะ');
        return false;
      }
      return true;
    }),
    distinctUntilChanged(),

    tap(term => console.log('ข้อมูลพร้อมแล้ว! กำลังยิง API ด้วย:', term)),
    switchMap((term): Observable<Products[]> => this.productservice.getProduct(term).pipe(
      take(1),
      map(res => res.data),
      catchError(err => {
        console.error('API พัง!', err);
        return of([] as Products[]);
      })
    )

    ),
    // catchError(err => {
    //   console.error('API พัง!', err);
    //   return of([] as Products[]);
    // })
  );

  signalProduct = toSignal(this.products$, { initialValue: [] as Products[] })

  onGetClick() {
    this.productservice.getProductError("").pipe(take(1)).subscribe(
      (value) => {
        console.log(value);
      }
    )
    console.log("click me")
  }
  onPostClick() {
    this.productservice.postProduct().pipe(
      take(1)
    ).subscribe(

      (value) => {
        console.log(value);
      }
    )
    console.log("click me")
  }
  onPostClickWithoutAuth() {
    this.productservice.postProductWitContext().pipe(
      take(1)
    ).subscribe(

      (value) => {
        console.log(value);
      }
    )
    console.log("click me")

  }
}
