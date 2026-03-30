import { CanActivateChildFn } from '@angular/router';

export const name2Guard: CanActivateChildFn = (childRoute, state) => {
  return true;
};
