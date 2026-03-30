import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { SchemaDefinition, validate } from './api-validator';
import { catchError, map, Observable, throwError } from 'rxjs';
import { API_MAP, ApiTarget } from './api-config';

@Injectable({
  providedIn: 'root',
})
export class ApiService {

  private http = inject(HttpClient);

  get<T>(path: string, schema: SchemaDefinition, target = ApiTarget.PRIMARY): Observable<T> {
    const baseUrl = API_MAP[target];

    return this.http.get<{ success: boolean, data: any }>(`${baseUrl}${path}`).pipe(
      map(res => {
        if (!res.success) throw new Error('API Error');
        // Unpack และ Validate ทันที
        return validate<T>(res.data, schema);
      }),
      catchError(err => {
        console.error('API/Validation Failure:', err.message);
        return throwError(() => err);
      })
    );
  }
}
