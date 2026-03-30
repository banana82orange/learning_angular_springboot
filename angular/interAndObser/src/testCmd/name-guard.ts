import { CanActivateFn } from '@angular/router';

export const nameGuard: CanActivateFn = (route, state) => {
  return true;
};
