import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const reponseHandleErrorInterceptor: HttpInterceptorFn = (req, next) => {
  // format for response 
  return next(req).pipe(

    catchError((error) => {
      console.log('Status Code:', error.status);
      switch (error.status) {
        case 400:
          console.log('Bad Request');
          break;

        case 401:
          {
            console.log('Unauthorized');
            //remove token 
            //redirect path
            break;
          }

        case 403:
          console.log('Forbidden');
          break;

        case 404:
          console.log('Not Found');
          break;

        case 500:
          console.log('Server Error');
          break;

        default:
          console.log('Unknown Error');

      }
      return throwError(() => error);

    })


  );
};
