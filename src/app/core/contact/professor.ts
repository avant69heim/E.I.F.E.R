import { ContactPerson } from '../models/landing.model';

/**
 * Shared contact info, reused across landings so it stays in one place.
 * Source of truth: the official E.I.F.E.R brochure (2026) plus data provided
 * directly by the client. WhatsApp uses the wa.me deep link.
 */
export const PROFESSOR: ContactPerson = {
  name: 'Lcdo. José A. Echenique',
  role: 'Consultor de Turismo · Tourism Teacher',
  avatar: 'assets/icons/e.i.f.e.r.png',
  phone: '+58 422-1492355',
  phoneHref: 'tel:+584221492355',
  whatsapp: '+58 422-1492355',
  whatsappHref: 'https://wa.me/584221492355',
  email: 'eiferecheniquerodriguez@gmail.com',
  details: [
    { icon: 'phone', label: 'Teléfono directo', value: '+58 412-5900278' },
    { icon: 'clock', label: 'Horario', value: 'Abierto las 24 horas' },
    { icon: 'globe', label: 'Ubicación', value: 'Naguanagua, Edo. Carabobo' },
    { icon: 'bolt', label: 'Atención', value: 'Profesionalismo y trato cercano' },
  ],
};
