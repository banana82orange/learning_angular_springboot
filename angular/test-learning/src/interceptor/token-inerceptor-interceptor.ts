import { HttpInterceptorFn } from '@angular/common/http';

export const tokenInerceptorInterceptor: HttpInterceptorFn = (req, next) => {

  // format for setheader 
  const token = "123"
  const newReq = req.clone({

    setHeaders: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'X-App-Version': '1.0'
    }

  })
  // format for add header 
  req.headers.append("someheadre", "123")

  // serialize Body
  // req.serializeBody.apply
  return next(newReq);
};
