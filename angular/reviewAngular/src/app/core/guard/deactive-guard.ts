import { inject } from '@angular/core';
import { CanDeactivateFn } from '@angular/router';
import { AuthGuard } from 'shared/service/authGuard';

export const deactiveGuard: CanDeactivateFn<unknown> = (
  component,
  currentRoute,
  currentState,
  nextState,
) => {
  const authGuard = inject(AuthGuard);
  if (authGuard.getRole() === 'admin') {
    return true;
  }
  else {
    return false;
  }
};
