import { Injectable, signal } from '@angular/core';

/**
 * Global state for the TikTok video player modal. Any component can open a
 * video by id; the single VideoModal instance (mounted in App) renders it.
 */
@Injectable({ providedIn: 'root' })
export class VideoModalService {
  /** Id of the video being played, or null when the modal is closed. */
  readonly activeId = signal<string | null>(null);

  open(id: string): void {
    this.activeId.set(id);
  }

  close(): void {
    this.activeId.set(null);
  }
}
