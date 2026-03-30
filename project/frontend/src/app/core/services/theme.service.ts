import { Injectable, signal } from '@angular/core';

export type Theme = 'dark' | 'light';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly STORAGE_KEY = 'tes-theme';

  isDark = signal(true);

  init(): void {
    const stored = localStorage.getItem(this.STORAGE_KEY) as Theme | null;
    const theme: Theme = stored ?? 'dark';
    this.applyTheme(theme);
  }

  toggle(): void {
    const next: Theme = this.isDark() ? 'light' : 'dark';
    this.applyTheme(next);
  }

  private applyTheme(theme: Theme): void {
    this.isDark.set(theme === 'dark');
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(this.STORAGE_KEY, theme);
  }
}
