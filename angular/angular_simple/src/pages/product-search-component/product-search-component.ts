import { Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, switchMap, catchError, tap, map } from 'rxjs';
import { of } from 'rxjs';
import { ProductService } from '../../services/product.service';
import { ReusableAutocompleteComponent } from "../../shared/components/autocomplete/ReusableAutocompleteComponent";
import { ListDataService } from '../../services/listData.service';

@Component({
  selector: 'app-product-search-component',
  imports: [ReactiveFormsModule, ReusableAutocompleteComponent],
  templateUrl: './product-search-component.html',
  styleUrl: './product-search-component.css',
})
export class ProductSearchComponent {
  private productService = inject(ProductService);
  private listData = inject(ListDataService)

  searchUserFn = (query: string) => {
    console.log('1. Parent search function called with query:', query); // เช็คว่าฟังก์ชันถูกเรียกไหม

    return this.listData.getListData().pipe(
      map(response => {
        console.log('2. Data received from API:', response); // เช็คว่า Data มาไหม

        const result = response.data.map((product: any) => [product]);

        console.log("3. Formatted result:", result);
        return result;
      })
    );
  };
  searchControl = new FormControl('', { nonNullable: true });

  isLoading = signal(false);

  products = toSignal(
    this.searchControl.valueChanges.pipe(
      tap(query => {
        if (!query.trim()) {
          this.isLoading.set(false);
        }
      }),

      debounceTime(500),
      distinctUntilChanged(),

      tap(query => {
        if (query.trim()) this.isLoading.set(true);
      }),

      switchMap(query => {
        if (!query.trim()) return of([]);
        return this.productService.searchProducts(query).pipe(
          tap(() => this.isLoading.set(false)),
          catchError(err => {
            console.error('Search Error:', err);
            this.isLoading.set(false);
            return of([]);
          })
        );
      })
    ),
    { initialValue: [] }
  );

  onProductSelected(e: Event) {

  }
}