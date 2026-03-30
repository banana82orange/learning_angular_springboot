import { Injectable, signal } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class ThemeService {
    isDarkMode = signal<boolean>(false);

    constructor() {
        const savedTheme = localStorage.getItem('user-theme');
        const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

        if (savedTheme) {
            this.setTheme(savedTheme === 'dark');
        } else {
            this.setTheme(systemDark);
        }
    }

    toggleTheme() {
        this.setTheme(!this.isDarkMode());
    }

    private setTheme(isDark: boolean) {
        this.isDarkMode.set(isDark);
        const hostElement = document.documentElement;

        if (isDark) {
            hostElement.classList.add('dark-mode');
            localStorage.setItem('user-theme', 'dark');
        } else {
            hostElement.classList.remove('dark-mode');
            localStorage.setItem('user-theme', 'light');
        }
    }
}