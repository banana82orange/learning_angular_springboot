import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { AuthGuard } from 'shared/service/authGuard';

export const canActiveGuard: CanActivateFn = (route, state) => {
  const authGuard = inject(AuthGuard);
  return true;
};
