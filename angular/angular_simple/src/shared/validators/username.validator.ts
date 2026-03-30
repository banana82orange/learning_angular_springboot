import { AbstractControl, AsyncValidatorFn, ValidationErrors } from '@angular/forms';
import { Observable, timer, of } from 'rxjs';
import { switchMap, map, catchError } from 'rxjs/operators';
import { UserService } from '../../services/user.service';

export const usernameAvailableValidator = (userService: UserService): AsyncValidatorFn => {
    return (control: AbstractControl): Observable<ValidationErrors | null> => {
        if (!control.value) return of(null);
        return timer(500).pipe(
            switchMap(() => userService.checkUsernameExists(control.value)),
            map(isTaken => (isTaken ? { usernameTaken: true } : null)),
            catchError(() => of(null))
        );
    };
};