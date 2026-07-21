/**
 * Content contracts for the E.I.F.E.R landing page.
 *
 * The landing is DATA-DRIVEN: the page provides plain data objects and the
 * reusable UI blocks (contact form, footer, ...) render them. This keeps the
 * presentation logic in one place and the copy/images in plain data files.
 */

export interface BrandInfo {
  readonly name: string;
  readonly logo: string;
}

export interface NavLink {
  readonly label: string;
  readonly href: string;
}

export interface ContactDetail {
  readonly icon: 'clock' | 'globe' | 'bolt' | 'phone';
  readonly label: string;
  readonly value: string;
}

export interface ContactPerson {
  readonly name: string;
  readonly role: string;
  readonly avatar: string;
  readonly phone: string;
  readonly phoneHref: string;
  /** Optional secondary line (e.g. the academy's number). */
  readonly phone2?: string;
  readonly phone2Href?: string;
  readonly whatsapp: string;
  readonly whatsappHref: string;
  readonly email: string;
  readonly details?: readonly ContactDetail[];
}

/** A single `<option>` for a data-driven `<select>` (e.g. course of interest). */
export interface SelectOption {
  readonly value: string;
  readonly label: string;
}

export interface ContactContent {
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly person?: ContactPerson;
  /** Optional dropdown to segment leads by the program they care about. */
  readonly interests?: readonly SelectOption[];
}

/* ------------------------------------------------------------------ *
 * Landing-13 view models
 *
 * Extracted here (instead of being declared inside the component) so the
 * component file only holds data and the contracts live with the rest of
 * the content model — matches the data-driven pattern used across the app.
 * ------------------------------------------------------------------ */

/** Whether a program is sold to individuals (course) or to companies (B2B). */
export type ProgramCategory = 'course' | 'workshop';

/** A catalog item: a course (rich card) or a B2B workshop (compact tag). */
export interface Program {
  readonly name: string;
  readonly category: ProgramCategory;
  /** Short pitch — courses only; workshops render as bare tags. */
  readonly text?: string;
  readonly duration?: string;
  readonly mode?: string;
  readonly icon?: 'language' | 'health' | 'ai';
  readonly featured?: boolean;
}

/** The flagship English course, given its own distinguished band. */
export interface Flagship {
  readonly eyebrow: string;
  readonly badge: string;
  readonly title: string;
  readonly text: string;
  readonly image: string;
  readonly bullets: readonly string[];
  readonly cta: NavLink;
}

/** A vertical TikTok video card (opens the shared video modal). */
export interface VideoCard {
  readonly id: string;
  readonly thumb: string;
  readonly title: string;
  readonly tag: string;
}

/** An academy instructor shown in the team grid. */
export interface TeamMember {
  readonly name: string;
  readonly role: string;
  readonly avatar: string;
}

export interface FooterColumn {
  readonly title: string;
  readonly links: readonly NavLink[];
}

export interface FooterContent {
  readonly tagline: string;
  readonly columns: readonly FooterColumn[];
}
