import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'et-theme';

/**
 * App-wide light/dark theme.
 *
 * The actual initial value is applied by a tiny inline boot script in
 * index.html (before first paint, so there is no flash). This service simply
 * mirrors that state into a signal and persists user toggles. Switching only
 * flips `<html data-theme>`; the neutral color tokens react via CSS.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);

  readonly theme = signal<Theme>(this.readInitial());

  toggle(): void {
    this.set(this.theme() === 'dark' ? 'light' : 'dark');
  }

  set(theme: Theme): void {
    this.theme.set(theme);
    this.document.documentElement.dataset['theme'] = theme;
    try {
      this.document.defaultView?.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // localStorage may be unavailable (private mode): ignore silently.
    }
  }

  private readInitial(): Theme {
    const current = this.document.documentElement.dataset['theme'];
    return current === 'dark' ? 'dark' : 'light';
  }
}
