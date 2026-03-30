import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Subject, merge, switchMap, exhaustMap, debounceTime, distinctUntilChanged, map, startWith, tap, filter, catchError, of } from 'rxjs';

export interface Product {
  id: number;
  name: string;
  price: number;
}
@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);

  searchQuery = signal('');
  private refreshClick$ = new Subject<void>();

  private products$ = merge(
    toObservable(this.searchQuery).pipe(
      filter(term => term !== null && term.trim() !== ''),
      debounceTime(500),
      distinctUntilChanged()
    ),
    this.refreshClick$.pipe(
      map(() => this.searchQuery())
    )
  ).pipe(
    tap(term => console.log('--- API calling with term:', term)),
    switchMap(term =>
      this.http.get<Product[]>(`/api/products?q=${term}`).pipe(
        catchError(err => {
          console.error('API Error:', err);
          return of([]);
        })
      )
    ),
    startWith([])
  );

  productsSignal = toSignal(this.products$, { initialValue: [] });

  refresh() {
    this.refreshClick$.next();
  }
}