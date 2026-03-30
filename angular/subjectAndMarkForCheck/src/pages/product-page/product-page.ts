import { Component, computed, effect, inject, model, signal } from '@angular/core';
import { ProductService } from '@services/product-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-page',
  imports: [FormsModule],
  templateUrl: './product-page.html',
  styleUrl: './product-page.css',
})
export class ProductPage {
  service = inject(ProductService);
  inputSearch = model<string>('');
  constructor() {
    effect(() => {
      this.service.searchQuery.set(this.inputSearch());
    });
  }
  refresh() {
    this.service.refresh();
  }
}
