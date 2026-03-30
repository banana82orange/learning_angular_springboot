import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private isAuthenticated = false;
  Authenticated() {
    this.isAuthenticated = !this.isAuthenticated;
    console.log(this.isAuthenticated);
    return this.isAuthenticated;
  }
  toggleLocalStorage(): boolean {
    const current = localStorage.getItem('myFlag') === 'true';
    localStorage.setItem('myFlag', (!current).toString());
    return !current;
  }


}
