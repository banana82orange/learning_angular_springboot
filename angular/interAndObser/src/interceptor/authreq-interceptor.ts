import { HttpInterceptorFn } from '@angular/common/http';
import { SKIP_AUTH } from '../services/product.service';

export const authreqInterceptor: HttpInterceptorFn = (req, next) => {
  const token = "simpleto tken for teset";
  if (req.context.get(SKIP_AUTH)) {
    return next(req)
  }
  const newReq = req.clone(
    {
      setHeaders: {
        Authorization: `Bearer ${token}`,
        'X-App-Version': '1.0'
      }


    }
  )


  return next(newReq);
};
