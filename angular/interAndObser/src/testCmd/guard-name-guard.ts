import { CanActivateChildFn } from '@angular/router';

export const guardNameGuard: CanActivateChildFn = (childRoute, state) => {
  return true;
};
