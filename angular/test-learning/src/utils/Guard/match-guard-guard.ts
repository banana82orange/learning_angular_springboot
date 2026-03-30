import { CanMatchFn } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../../service/auth-service';
export const matchGuardGuard: CanMatchFn = (route, segments) => {
  const authService = inject(AuthService);
  if (authService.toggleLocalStorage()) {
    return true;
  }
  return false;
};
