import { inject } from '@angular/core';
import { CanMatchFn } from '@angular/router';
import { AuthGuard } from 'shared/service/authGuard';

export const canMatchPageGuard: CanMatchFn = (route, segments) => {
  const authGuard = inject(AuthGuard);
  if (authGuard.getRole() === 'admin') {
    return true;
  }
  else {
    return false;
  }
};
