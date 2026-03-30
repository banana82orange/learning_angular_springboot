import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { catchError, tap, throwError } from 'rxjs';
import { inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
export const authTokenInterceptor: HttpInterceptorFn = (req, next) => {
  const snackBar = inject(MatSnackBar);
  //for get token from res in collect in local storage
  return next(req).pipe(
    tap((event) => {
      if (event instanceof HttpResponse) {
        const body = event.body as Record<string, any>;
        const token = body?.['token'];
        if (token) {
          localStorage.setItem('token', token);
        }
      }

    }),
    catchError((error: HttpErrorResponse) => {

      switch (error.status) {

        case 401:
          console.log('login expired');
          break;

        case 403:
          console.log('forbidden');
          break;

        case 500:
          console.log('server error');
          break;

      }
      snackBar.open('เกิดข้อผิดพลาด: ' + error.message, 'ตกลง', {
        duration: 3000,
        panelClass: ['error-snackbar'] // ตกแต่งสีแดงเพิ่มได้ใน CSS
      });

      return throwError(() => error);

    }))
};
