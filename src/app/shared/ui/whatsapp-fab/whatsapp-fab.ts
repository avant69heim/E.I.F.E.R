import { Component } from '@angular/core';
import { PROFESSOR } from '../../../core/contact/professor';

/**
 * Floating WhatsApp button (bottom-left; bottom-right belongs to the
 * scroll-to-top FAB). Mounted once in the App shell; opens wa.me with a
 * prefilled message. Pure CSS, no dependencies.
 */
@Component({
  selector: 'app-whatsapp-fab',
  imports: [],
  templateUrl: './whatsapp-fab.html',
  styleUrl: './whatsapp-fab.scss',
})
export class WhatsappFab {
  protected readonly href =
    PROFESSOR.whatsappHref +
    '?text=' +
    encodeURIComponent('Hola, me gustaría más información sobre las clases de inglés.');
}
