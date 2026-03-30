import { CanDeactivateFn } from '@angular/router';
import { Mainpage } from '../../pages/mainpage/mainpage';

export const deactiveTestGuard: CanDeactivateFn<Mainpage> = (
  component,
  currentRoute,
  currentState,
  nextState,
) => {
  console.log('deactiveTestGuard');
  console.log('currentRoute', currentRoute);
  console.log('currentState', currentState);
  console.log('nextState', nextState);
  return component.canDeactivate ? component.canDeactivate() : true;
};
