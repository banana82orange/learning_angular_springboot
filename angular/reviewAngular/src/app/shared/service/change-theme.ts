import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ChangeTheme {
  private localStorageKey = 'theme';
  isDarkMode = signal(false); // ใช้ Signal จะดีกว่า

  toggleTheme() {
    this.isDarkMode.set(!this.isDarkMode());
    document.body.classList.toggle('dark', this.isDarkMode());
  }

  setTheme(theme: string) {
    localStorage.setItem(this.localStorageKey, theme);
  }
  getTheme() {
    return localStorage.getItem(this.localStorageKey);
  }

}
