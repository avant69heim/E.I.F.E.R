import { DOCUMENT } from '@angular/common';
import { Component, HostListener, inject, signal } from '@angular/core';

/**
 * Floating "back to top" button (bottom-right; bottom-left belongs to the
 * WhatsApp FAB). Hidden until the page scrolls past a threshold, then fades
 * in. Scrolls smoothly unless the user prefers reduced motion. Mounted once
 * in the App shell.
 */
@Component({
  selector: 'app-scroll-top-fab',
  imports: [],
  templateUrl: './scroll-top-fab.html',
  styleUrl: './scroll-top-fab.scss',
})
export class ScrollTopFab {
  private static readonly SCROLL_THRESHOLD_PX = 480;

  private readonly document = inject(DOCUMENT);

  protected readonly visible = signal(false);

  @HostListener('window:scroll')
  protected onScroll(): void {
    const y = this.document.defaultView?.scrollY ?? 0;
    this.visible.set(y > ScrollTopFab.SCROLL_THRESHOLD_PX);
  }

  protected scrollToTop(): void {
    const view = this.document.defaultView;
    if (!view) {
      return;
    }
    const reduceMotion = view.matchMedia('(prefers-reduced-motion: reduce)').matches;
    view.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }
}
