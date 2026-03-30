import { CanMatchFn } from '@angular/router';

export const name3Guard: CanMatchFn = (route, segments) => {
  return true;
};
