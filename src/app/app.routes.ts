import { Routes } from '@angular/router';

/** Single-landing app: E.I.F.E.R lives at the root; anything else redirects. */
export const routes: Routes = [
  {
    path: '',
    title: 'E.I.F.E.R · Espacio de Innovación y Formación Echenique y Rodríguez',
    loadComponent: () => import('./features/landings/landing-thirteen/landing-thirteen').then((m) => m.LandingThirteen),
  },
  { path: '**', redirectTo: '' },
];
