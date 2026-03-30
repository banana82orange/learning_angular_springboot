import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, map, of, tap, throwError } from 'rxjs';
import { SnackBarError } from 'shared/service/snackBarError';

export const resInterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  const errorService = inject(SnackBarError);
  return next(req).pipe(
    tap((event) => {
      if (event instanceof HttpResponse) {
        if (['POST', 'PUT', 'DELETE', 'PATCH'].includes(req.method)) {
          errorService.showError("success", 'success');
        }
      }
    }),
    catchError((error: HttpErrorResponse) => {
      let errorMessage = 'เกิดข้อผิดพลาดที่ไม่ทราบสาเหตุ';
      if (error.error instanceof ErrorEvent) {
        // Client-side error (เช่น เน็ตหลุด)
        errorMessage = `Error: ${error.error.message}`;
      } else {
        switch (error.status) {
          case 401:
            errorMessage = 'Unauthorized';
            break;
          case 403:
            errorMessage = 'Forbidden';
            break;
          case 404:
            errorMessage = 'Not Found';
            break;
          case 500:
            errorMessage = 'Internal Server Error';
            break;
          default:
            errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
        }
      }
      errorService.showError(errorMessage, 'error');
      return throwError(() => new Error(errorMessage));
    }),


  );
};
