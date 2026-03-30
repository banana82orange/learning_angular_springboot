import { CanDeactivateFn } from '@angular/router';
import { Observable } from 'rxjs';



export const exitGuardGuard: CanDeactivateFn<any> = (
  component,
  currentRoute,
  currentState,
  nextState,
) => {
  console.log("exit is working");
  if (component && component.canDeactivate) {
    return component.canDeactivate();
  }
  return true;
};
