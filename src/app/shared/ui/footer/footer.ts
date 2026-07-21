import { Component, input } from '@angular/core';
import { BrandInfo, FooterContent } from '../../../core/models/landing.model';

type SocialIcon = 'instagram' | 'tiktok';

interface FooterSocial {
  readonly label: string;
  readonly href: string;
  readonly icon: SocialIcon;
}

/** Rich footer: brand + tagline + social icon buttons and link columns.
 *  Full-bleed. Only networks the academy actually has are listed. */
@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  readonly brand = input.required<BrandInfo>();
  readonly content = input.required<FooterContent>();

  protected readonly year = new Date().getFullYear();

  protected readonly socials: readonly FooterSocial[] = [
    { label: 'Instagram', href: 'https://www.instagram.com/eifer.er', icon: 'instagram' },
    { label: 'TikTok', href: 'https://www.tiktok.com', icon: 'tiktok' },
  ];
}
