import { HttpInterceptorFn } from '@angular/common/http';

export const reqInterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  console.log('reqInterceptorInterceptor');
  const cloneReq = req.clone({
    setHeaders: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + localStorage.getItem('token'),
      // 'Authorization': 'Bearer ' + "super token",
    },
  });
  return next(cloneReq);
};
