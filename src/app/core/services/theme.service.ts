import { Injectable } from '@angular/core';

export type ThemeMode = 'light' | 'dark';

const STORAGE_KEY = 'app-theme';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private _dark = false;

  get isDark(): boolean {
    return this._dark;
  }

  constructor() {
    const stored = localStorage.getItem(STORAGE_KEY) as ThemeMode | null;
    this._dark = stored === 'dark';
    this.apply();
  }

  toggle(): void {
    this._dark = !this._dark;
    localStorage.setItem(STORAGE_KEY, this._dark ? 'dark' : 'light');
    this.apply();
  }

  private apply(): void {
    if (typeof document === 'undefined') return;
    document.body.classList.toggle('dark-theme', this._dark);
  }
}
