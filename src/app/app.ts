import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { VideoModal } from './shared/ui/video-modal/video-modal';
import { WhatsappFab } from './shared/ui/whatsapp-fab/whatsapp-fab';
import { ScrollTopFab } from './shared/ui/scroll-top-fab/scroll-top-fab';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, VideoModal, WhatsappFab, ScrollTopFab],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
