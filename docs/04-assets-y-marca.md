# 04 — Assets y marca

## Marca E.I.F.E.R

- **Nombre oficial:** Espacio de Innovación y Formación **Echenique y Rodríguez** (2026).
- **Fuente de verdad del contenido:** el folleto oficial en PDF entregado por el cliente
  (14 páginas, julio 2026). De ahí salen: el nombre completo, la firma del formador
  ("Lcdo. José A. Echenique E."), los teléfonos, el Instagram `@eifer.er`, el catálogo de
  cursos/talleres, misión/visión/finalidad/quiénes-somos y la cita de Bill Gates.
- **Curso insignia:** "Inglés I.T.H. 12 Paso a Paso". Otros cursos: Auxiliar de farmacia,
  Inteligencia artificial. Más 11 talleres empresariales/turísticos.
- **Logo:** `assets/icons/e.i.f.e.r.png` — ⚠️ tiene fondo blanco (se muestra en chip
  circular como paliativo); pendiente versión con fondo transparente.

## Inventario de assets (todo lo que existe se usa)

### Videos (`assets/videos/`)

| Archivo | Uso | Origen | Licencia |
|---|---|---|---|
| `hero-13-class.mp4` (960×540, 1.6 MB) | Hero horizontal | [Pexels 5198159](https://www.pexels.com/video/a-teacher-teaching-his-students-inside-a-classroom-5198159/) | Pexels (libre) |
| `hero-13-class-portrait.mp4` (540×960, 1.9 MB) | Hero en teléfonos | [Pexels 8342758](https://www.pexels.com/video/a-teacher-talking-to-a-female-student-8342758/) | Pexels (libre) |

> Los nombres llevan sufijo (`-class`) a propósito: renombrar al reemplazar un video
> invalida la caché del navegador. No reutilizar nombres viejos.

### Imágenes (`assets/images/`)

| Archivo | Uso | Origen |
|---|---|---|
| `pareto.svg` | Banda 80/20 | Infografía propia (barras + curva acumulada) |
| `english-class.svg` | Banda clases en vivo | Ilustración propia (burbujas de chat) |
| `hero-13-poster.jpg` | Poster del video del hero | Frame del video de Pexels |
| `eifer/classroom.jpg` | Sección profesor | Folleto oficial E.I.F.E.R |
| `eifer/innovation-classroom.jpg` | Catálogo de formación | Folleto oficial E.I.F.E.R |
| `eifer/education-icons.jpg` | Manifiesto | Folleto oficial E.I.F.E.R |
| `avatar-1/2/3.svg` | Reseñas (placeholder) | Propios |
| `tiktok/*.jpg` (6) | Thumbnails de la galería | CDN de TikTok (descargados) |

### Reglas importantes

1. **Thumbnails de TikTok SIEMPRE locales.** Las URLs firmadas de `tiktokcdn.com`
   **expiran** (las originales murieron el 03-07-2026). Para añadir un video nuevo:
   resolver el enlace corto `vt.tiktok.com` vía oembed → obtener id numérico y thumbnail →
   descargar el thumbnail a `assets/images/tiktok/{id}.jpg`.
2. **Las infografías SVG no llevan título interno** — el eyebrow/título de la sección ya lo
   aporta; duplicarlo se ve mal y además el texto se recortaba en móvil.
3. Los SVG propios usan la paleta de la marca (fondo `#101a0a→#0b1120`, lima `#84cc16`).
4. Peso de videos del hero: mantener ~1–2 MB por clip (usar renditions SD de Pexels,
   nunca UHD).
