import { afterNextRender, Directive, ElementRef, inject } from '@angular/core';

/**
 * Guarantees muted autoplay for background `<video>` loops.
 *
 * Angular does not reliably reflect the `muted` *attribute* to the DOM
 * *property*, and browsers block autoplay unless the property is true. This
 * directive sets it programmatically and kicks off playback after render.
 */
@Directive({
  selector: 'video[appAutoplay]',
})
export class AutoplayVideo {
  private readonly video = inject(ElementRef).nativeElement as HTMLVideoElement;

  constructor() {
    this.video.muted = true;
    this.video.defaultMuted = true;
    this.video.playsInline = true;

    afterNextRender(() => {
      this.video.muted = true;
      // Autoplay may still be denied (e.g. data-saver); the poster stays.
      void this.video.play().catch(() => undefined);
    });
  }
}
