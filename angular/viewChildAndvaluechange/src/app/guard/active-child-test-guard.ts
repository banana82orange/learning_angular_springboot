import { CanActivateChildFn } from '@angular/router';

export const activeChildTestGuard: CanActivateChildFn = (childRoute, state) => {
  return true;
};
