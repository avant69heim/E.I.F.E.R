# 02 — La landing page

Componente: `src/app/features/landings/landing-thirteen/`
(diseño "Momentum": cinematográfico, full-bleed, tipografía gigante, acento lima `#84cc16`).

**Todo el contenido es data-driven:** cada sección lee una constante tipada del `.ts`.
Para cambiar textos, imágenes o enlaces se edita SOLO ese archivo.

## Enfoque: ACADEMIA, no "curso de inglés"

La página se posiciona como **Academia E.I.F.E.R** (paraguas de +14 programas) y
presenta el inglés I.T.H. 12 como **curso insignia**, no como la oferta completa.
El catálogo lidera el scroll (posición 5) y el inglés tiene su propia banda
distinguida (`flagship`). Ver historial en doc 06 (§5).

## Secciones (en orden de scroll)

| # | Sección | Constante en el .ts | Notas |
|---|---------|--------------------|-------|
| 1 | Header sticky | `brand`, `nav` | Nav: Cursos/Insignia/Método/Equipo/Videos; se oculta ≤768px |
| 2 | Hero con video en loop | `hero` | Reencuadrado a academia; insignia inglés en el subtítulo |
| 3 | Marquee | `marquee` | Áreas de la academia (mezcla), no solo inglés |
| 4 | Stats | `stats` | Cifras HONESTAS del folleto (no inventadas) |
| 5 | Catálogo de formación | `catalog` | Cursos (tarjetas, inglés destacado) + bloque B2B in-company; `id="catalog"` |
| 6 | Banda insignia | `flagship` | Inglés I.T.H. 12: fusión de 80/20 + clases en vivo; SVG Pareto; `id="flagship"` |
| 7 | Metodología | `method` | "Cómo formamos" — 4 pasos con iconos (search/waves/layers/award) |
| 8 | Dirección y equipo | `team` | Echenique (director) + instructores; `id="team"` |
| 9 | Manifiesto | `manifesto` | Misión/Finalidad/Quiénes somos; banda oscura fija |
| 10 | Cita | `quote` | Bill Gates (folleto p. 12); banda lima |
| 11 | Videos TikTok | `gallery` | 6 tarjetas 9:16 → modal (ver doc 03) |
| 12 | Reseñas | `reviews` | ⚠️ PLACEHOLDER — ahora abarcan varios programas |
| 13 | Contacto | `contact` | `<app-contact-form>` con select "Curso de interés" (`interests`) |
| 14 | Footer | `footer` | Componente compartido `<app-footer>` |

## Datos PLACEHOLDER (reemplazar con reales)

Marcados con `// PLACEHOLDER` en el `.ts`:
- **Cursos:** `duration`/`mode` de Auxiliar de farmacia e IA (el inglés sí es real).
- **Equipo:** los 3 `team.members` son instructores de muestra (nombres/roles).
- **Reseñas:** siguen siendo ficticias.

Los **talleres son B2B** (`category: 'workshop'`): se muestran como tags en el
bloque oscuro con su propio CTA "Solicitar cotización", separado de la
inscripción individual de los cursos.

## SCSS partido por secciones

`landing-thirteen.scss` es solo un orquestador: define los tokens del `:host`,
los helpers compartidos (`.m13-bleed`, `.m13-eyebrow`, `.m13-h2`, `.m13-btn`) y
hace `@use` de un parcial por sección (`_header`, `_hero`, `_catalog`,
`_flagship`, `_team`, …). Cada parcial importa `@use 'mixins' as *` para
`respond-to()`. El budget `anyComponentStyle` de `angular.json` se subió a 24 kB.

## Hero: video adaptativo

El `<video>` tiene dos `<source>` y **el orden importa** (gana el primero que coincide):

```html
<source [src]="hero.videoSrcPortrait" media="(orientation: portrait)" />  <!-- teléfonos -->
<source [src]="hero.videoSrc" />                                          <!-- resto -->
```

- La elección ocurre al cargar; rotar el teléfono no intercambia el clip (comportamiento estándar).
- La directiva `appAutoplay` fuerza `muted` por propiedad antes de reproducir
  (fix del bug de Angular con el atributo `muted` y autoplay).
- Altura: `calc(100svh - var(--m13-head-h))` — descuenta el header sticky (70px) para que
  los CTAs entren en la primera vista del móvil; `svh` evita el corte por la barra del navegador.

## Responsive (decisiones clave)

- Breakpoints: `respond-to(lg)` ≤1024 · `md` ≤768 · `sm` ≤480 (max-width).
- **La infografía SVG de la banda insignia (Pareto) nunca se recorta**: usa
  `object-fit: contain` sobre una superficie suave en todos los breakpoints
  (en móvil apilada muestra además la altura natural). Las FOTOS (equipo,
  manifiesto, B2B) sí usan `cover` — el recorte es correcto ahí.
- Grid de videos: 6 → 3 (≤1024) → 2 columnas (≤768) con play/textos reducidos.
- CTAs del hero a ancho completo apilados en ≤480px.
- El correo largo del footer envuelve con `overflow-wrap: anywhere`.

## SEO / metadatos (src/index.html)

- Título y descripción con el nombre oficial completo y el curso I.T.H. 12.
- `og:url`, `og:image` y `twitter:image` con **URL absoluta** de producción
  (`https://e-i-f-e-r.web.app/...`) — obligatorio para que WhatsApp/Facebook
  muestren la vista previa. Si se conecta dominio propio, actualizarlas.
