import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UserService {
    checkUsernameExists(username: string): Observable<boolean> {
        const takenNames = ['admin', 'angular', 'gemini'];
        const isTaken = takenNames.includes(username.toLowerCase());
        return of(isTaken).pipe(delay(1000));
    }
}