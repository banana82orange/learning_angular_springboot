import { Injectable } from '@angular/core';
import { Observable, of, delay, throwError } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MockUserService {

  private mockData = [
    { id: 1, name: 'John Doe', role: 'Admin' },
    { id: 2, name: 'Jane Smith', role: 'Editor' }
  ];

  getUsers(): Observable<any[]> {
    // of() สร้าง Observable จากข้อมูลที่มีอยู่
    // delay() จำลอง Network Latency (1500ms)
    return of(this.mockData).pipe(delay(1500));
  }

  // จำลอง Error กรณีหาข้อมูลไม่เจอ
  getError(): Observable<never> {
    return throwError(() => new Error('404 Not Found')).pipe(delay(1000));
  }

}