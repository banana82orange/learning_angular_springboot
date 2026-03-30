import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../service/auth-service';
import { inject } from '@angular/core';

export const userAuthGuard: CanActivateFn = (route, state) => {
  console.log(route);
  console.log(state);
  const authService = inject(AuthService);
  const router = inject(Router);
  if (authService.toggleLocalStorage()) {
    return router.parseUrl("/");
  }
  return true;

  //beware of infinite loop if return same url
};
