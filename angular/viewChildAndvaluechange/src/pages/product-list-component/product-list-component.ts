import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule, MatCardModule, MatButtonModule],
  templateUrl: './product-list-component.html',
  styleUrl: './product-list-component.css',
})
export class ProductListComponent {
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  pageTitle = '';
  products = [
    { id: 101, name: 'Laptop Pro', price: 35000, image: 'https://picsum.photos/200/150?random=1' },
    { id: 102, name: 'Smartphone Z', price: 25000, image: 'https://picsum.photos/200/150?random=2' }
  ];

  constructor() {
    // รับ Static Data จาก Route definition
    this.pageTitle = this.route.snapshot.data['title'];
  }

  goToDetail(id: number) {
    // ส่งผ่าน Navigate (แบบกำหนด state ไปด้วยได้)
    this.router.navigate(['/products', id], {
      queryParams: { from: 'list_page' },
      state: { discountCode: 'SAVE20' } // ส่งข้อมูลก้อนใหญ่ที่ไม่โชว์บน URL
    });
  }
}