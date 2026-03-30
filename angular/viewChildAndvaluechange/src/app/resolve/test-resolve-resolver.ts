import { ResolveFn } from '@angular/router';
import { Observable, of } from 'rxjs';

interface UserData {
  data: string;
}

export const testResolveResolver: ResolveFn<UserData> = (route, state) => {
  return of({ data: 'data' });
};
