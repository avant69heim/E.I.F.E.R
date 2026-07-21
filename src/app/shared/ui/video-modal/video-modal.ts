import { DOCUMENT } from '@angular/common';
import { Component, computed, effect, HostListener, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { VideoModalService } from '../../../core/video/video-modal.service';

/**
 * Global, accessible TikTok player modal (vertical 9:16) driven by
 * VideoModalService. Closes on overlay click, the close button or Escape,
 * and locks body scroll while open.
 */
@Component({
  selector: 'app-video-modal',
  imports: [],
  templateUrl: './video-modal.html',
  styleUrl: './video-modal.scss',
})
export class VideoModal {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly document = inject(DOCUMENT);
  private readonly modal = inject(VideoModalService);

  protected readonly activeId = this.modal.activeId;

  protected readonly embedUrl = computed<SafeResourceUrl | null>(() => {
    const id = this.activeId();
    if (!id) {
      return null;
    }
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.tiktok.com/player/v1/${id}?autoplay=1&music_info=1&description=1`,
    );
  });

  constructor() {
    effect(() => {
      this.document.body.style.overflow = this.activeId() ? 'hidden' : '';
    });
  }

  @HostListener('document:keydown.escape')
  protected close(): void {
    this.modal.close();
  }
}
