import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, delay, of } from 'rxjs';

export interface Product {
    id: number;
    name: string;
    price: number;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
    searchProducts(query: string): Observable<Product[]> {
        console.log('--- API Called with query:', query);

        const mockData: Product[] = [
            { id: 1, name: 'Angular Book', price: 500 },
            { id: 2, name: 'TypeScript Guide', price: 300 },
            { id: 3, name: 'RxJS Mastery', price: 450 }
        ];

        const filtered = mockData.filter(p =>
            p.name.toLowerCase().includes(query.toLowerCase())
        );

        // จำลอง Network Delay 800ms
        return of(filtered).pipe(delay(800));
    }
}