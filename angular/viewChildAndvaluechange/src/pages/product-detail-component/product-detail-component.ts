import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
@Component({
  selector: 'app-product-detail-component',
  imports: [CommonModule, MatButtonModule],
  templateUrl: './product-detail-component.html',
  styleUrl: './product-detail-component.css',
})
export class ProductDetailComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  productId: string | null = '';
  category: string | null = '';
  discount: string = '';
  discountHistory: string = '';

  constructor() {
    const nav = this.router.getCurrentNavigation();
    if (nav) {
      // console.log(nav.extras.state); // ได้ค่า
      this.discount = nav.extras.state?.['discountCode'] || '';
    }

  }
  ngOnInit() {
    //path param
    this.productId = this.route.snapshot.paramMap.get('id');
    //query param
    this.category = this.route.snapshot.queryParamMap.get('category');
    //hidden data from navigate
    const data = history.state;
    this.discountHistory = data.discountCode;

  }

  goBack() {
    this.router.navigate(['/products']);
  }
}
