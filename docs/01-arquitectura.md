# 01 — Arquitectura

## Stack

- **Angular 22** — componentes standalone (sin NgModules), signals, `inject()`,
  control flow nativo (`@if`, `@for`, `@switch`), `input.required()`.
- **SCSS** con design tokens (CSS custom properties) y mixins de breakpoints.
- **Sin librerías de UI externas** — todo el diseño es propio (cero dependencias de runtime
  más allá de Angular).

## Estructura de carpetas

```
frontend/
├── docs/                      ← esta documentación
├── firebase.json / .firebaserc  ← configuración de hosting (ver doc 05)
├── public/                    ← estáticos raíz (vacío; el favicon va por <link> en index.html)
└── src/
    ├── index.html             ← metadatos SEO/OG, script anti-FOUC del tema, fuentes
    ├── styles/                ← design tokens globales
    │   ├── _colors.scss       ← paleta clara y oscura ([data-theme='dark'])
    │   ├── _tokens.scss       ← tipografía, espaciado, radios, sombras, motion
    │   └── _mixins.scss       ← respond-to(sm|md|lg) = 480 / 768 / 1024 px (max-width)
    ├── assets/                ← imágenes, videos, iconos (ver doc 04)
    └── app/
        ├── app.ts/.html       ← shell: <router-outlet> + modal de video + 2 FABs
        ├── app.routes.ts      ← '' → landing (lazy) · '**' → redirect a ''
        ├── core/              ← lógica sin UI
        │   ├── contact/professor.ts        ← FUENTE ÚNICA de datos de contacto
        │   ├── models/landing.model.ts     ← contratos de datos (interfaces)
        │   ├── theme/theme.service.ts      ← estado del tema claro/oscuro
        │   └── video/
        │       ├── video-modal.service.ts  ← estado global del modal (signal)
        │       └── autoplay-video.directive.ts ← fix de autoplay muted
        ├── features/landings/landing-thirteen/  ← LA página (ts + html + scss)
        │       scss partido por secciones: el .scss principal es un orquestador que
        │       hace @use de _header, _hero, _catalog, _flagship, _team, … (ver doc 02)
        └── shared/ui/         ← componentes reutilizables (ver doc 03)
```

## Principios aplicados

- **SoC estricta:** el contenido (textos, imágenes, enlaces) vive como constantes tipadas
  en `landing-thirteen.ts`; la presentación en el HTML/SCSS; el estado compartido en
  servicios de `core/`. Para cambiar un texto no se toca ni una línea de presentación.
- **Fuente única de verdad:** `PROFESSOR` alimenta al formulario de contacto, al footer y
  al botón flotante de WhatsApp. Un cambio de teléfono se hace en UN archivo.
- **DRY en estilos:** colores/espaciados/radios/sombras son tokens en `styles/`;
  los componentes solo consumen `var(--...)`. El tema oscuro redefine tokens, no estilos.
- **Límite de 1000 líneas por archivo** para código con lógica.
  *Excepción acordada:* el HTML/SCSS de la landing (visual, casi sin lógica) puede excederlo
  mientras se mantenga ordenado por secciones.
- **Accesibilidad:** `aria-label` en controles icónicos, `prefers-reduced-motion` respetado
  (marquee, brillo del título, pulso del FAB, scroll suave), foco excluido de elementos ocultos.

## Sistema de temas (claro/oscuro)

1. `index.html` trae un script inline que aplica `data-theme` en `<html>` **antes del primer
   pintado** (lee `localStorage('et-theme')` o `prefers-color-scheme`) — evita el flash.
2. `ThemeService` (signal) alterna y persiste el valor.
3. `_colors.scss` define los tokens en `:root` y los redefine en `:root[data-theme='dark']`.
4. La landing ajusta sus acentos con `:host-context([data-theme='dark'])`
   (p. ej. `--m13-accent-text` pasa de lima oscuro a lima claro para mantener contraste).

## Convenciones

- Prefijo de clases CSS de la landing: `m13-*` (heredado del diseño "Momentum #13").
- Código y comentarios en **inglés**; textos visibles al usuario en **español**.
- Imágenes con `width`/`height` explícitos y `loading="lazy"` fuera del viewport inicial.
