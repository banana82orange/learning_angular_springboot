import { Component, inject, model } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { catchError, debounceTime, distinctUntilChanged, map, Observable, of, switchMap, take } from 'rxjs';
import { Products } from '../main.page/models/products';
import { ProductService } from '../../services/product.service';
import { TranslatePipe, TranslateDirective, TranslateService } from "@ngx-translate/core";
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
@Component({
  selector: 'app-second-page',
  imports: [FormsModule, TranslatePipe, TranslateDirective, MatButtonModule, MatIconModule, MatCardModule],
  templateUrl: './second-page.html',
  styleUrl: './second-page.css',
})
export class SecondPage {
  productservice = inject(ProductService)

  translate = inject(TranslateService)

  searchTerm = model<string>('')
  result$ = toObservable(this.searchTerm).pipe(
    debounceTime(500),
    distinctUntilChanged(),
    switchMap((term): Observable<Products[]> => this.productservice.getProduct(term).pipe(
      take(1),
      map(res => res.data),
    )

    ),
    catchError(err => {
      console.error('API พัง!', err);
      return of([] as Products[]);
    })
  );
  resultInSignal = toSignal(this.result$)
  onGetClick() {
    console.log(this.searchTerm());
  }
  onGetLangClick() {
    console.log(this.translate.currentLang);
    if (this.translate.currentLang === 'th') {
      this.translate.use('en')
    } else {
      this.translate.use('th')
    }
  }
}
