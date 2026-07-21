# 06 — Decisiones e historial

Cronología de cómo el proyecto llegó a su estado actual (junio–julio 2026).

## 1. Fase catálogo (origen)

El proyecto nació como un **catálogo de landing pages** para clases de inglés: hasta 15
diseños distintos seleccionables desde una galería en `/`, cada uno con ruta propia
(`/landing-1`, `/landing-13`, …), registro central (`LANDING_REGISTRY`) y bloques UI
compartidos. Requisitos de esa fase que siguen vigentes: diseños densos y visuales
(video en el hero, galería de VARIOS videos, formulario de contacto, ancho completo
sin contenedor centrado), colores centralizados, tema claro/oscuro.

## 2. El diseño ganador: landing-13 "Momentum"

El cliente eligió el diseño #13 (cinematográfico, full-bleed, acento lima) y todo el
trabajo posterior se concentró ahí:

- **Rebranding a E.I.F.E.R** con datos reales del formador (Lcdo. José A. Echenique).
- **Galería de TikTok** (6 videos reales verticales 9:16) reemplazó a YouTube;
  modal adaptado a formato vertical.
- **Contenido oficial desde el folleto PDF**: nombre completo "Echenique y Rodríguez",
  curso insignia I.T.H. 12, catálogo de cursos/talleres, manifiesto (misión/visión),
  cita de Bill Gates, imágenes.
- **Stats honestas**: se eliminaron cifras inventadas ("+5.000 estudiantes", "4.9★")
  por datos verificables del folleto. ⚠️ Las reseñas siguen siendo placeholder.
- **Responsive meticuloso**: hero con `svh` menos header, video vertical propio para
  teléfonos, infografías sin recorte, formulario con validación al blur.

## 3. Purga (03-07-2026): de catálogo a landing única

Decisión del cliente: landing-13 pasa a ser **el producto definitivo** y todo lo demás
se elimina **sin dejar código muerto**:

- Fuera: galería, 8 landings, `layouts/`, `core/landings/`, 7 componentes compartidos
  huérfanos (about, cta, features, hero, navbar, testimonials, video-section),
  ~10 interfaces de modelo muertas, la rama YouTube del modal, `CONTACT_SOCIALS`,
  el enlace "← Catálogo" del footer, 25 assets huérfanos y el favicon por defecto de Angular.
- Resultado: bundle inicial ~245 kB raw (~70 kB transfer) + un único chunk lazy.

**Copia de seguridad completa del catálogo multi-landing:**
`C:\Project\Catalogo de Landing\frontend` (proyecto independiente, con dependencias
instaladas y build verificado). Para recuperar un diseño viejo: buscar ahí o en el
historial de git — NUNCA reconstruirlo a mano aquí.

## 3.5. Reenfoque a ACADEMIA (21-07-2026)

Decisión del cliente: la página dejaba de ser "un curso de inglés" para
posicionarse como **Academia E.I.F.E.R** (paraguas de +14 programas), con el
inglés I.T.H. 12 como **curso insignia**, no como la oferta completa. Cambios:

- **Reencuadre de marca**: hero ("IMPULSA TU FUTURO", badge de academia,
  subtítulo que nombra las áreas + insignia), marquee de áreas mezcladas, stats
  reequilibradas, SEO (`index.html`) reposicionado, método → "Cómo formamos".
- **Reorden del scroll**: el catálogo sube a la posición 5 y lidera; las dos
  bandas de inglés (80/20 + clases en vivo) se **fusionaron** en una sola banda
  insignia (`flagship`) para no sobre-exponer un solo producto.
- **Catálogo rediseñado**: lista plana → tarjetas de cursos (inglés destacado a
  ancho completo) + bloque **B2B in-company** con su propia ruta de conversión
  ("Solicitar cotización"). Los talleres son B2B.
- **Profesor → Dirección y equipo**: Echenique como director + instructores
  (resuelve la contradicción con el manifiesto "equipo multidisciplinario").
- **Formulario**: `<app-contact-form>` gana un select "Curso de interés"
  data-driven (`ContactContent.interests`) para segmentar leads; se retiró el
  campo "Nivel de inglés" (era específico de idiomas).
- **Modelo de datos**: interfaces movidas a `landing.model.ts` (`Program`,
  `Flagship`, `TeamMember`, `VideoCard`, `SelectOption`); cursos y talleres
  comparten el tipo `Program` (`category: 'course' | 'workshop'`).
- **SCSS partido por sección** en parciales (`_header`, `_catalog`, `_flagship`,
  `_team`, …) orquestados con `@use`; budget `anyComponentStyle` → 24 kB.

⚠️ Datos PLACEHOLDER pendientes de reemplazo: `duration`/`mode` de los cursos no
insignia, los 3 instructores de muestra y las reseñas. Asset `english-class.svg`
quedó sin uso tras fusionar las bandas (no se borró por si se reutiliza).

## 3.6. Repositorio y redespliegue (21-07-2026)

- Configuración de git saneada: remoto renombrado a `origin`, `master` puesta al día y
  fijada como rama **estable + por defecto en GitHub**, `feature/dev` como rama de
  **trabajo** — detalle completo en **doc 07**.
- Redesplegado a producción (`npm run deploy`) tras el reenfoque a academia. Una cuenta de
  Firebase sin permisos bloqueó el primer intento; gotcha documentado en **doc 05**.

## 4. Preparación para producción

- FABs: WhatsApp abajo-izquierda + "volver arriba" abajo-derecha (aparece tras 480px
  de scroll).
- Firma "Desarrollado por Vortex Autonomy" en el footer.
- Firebase Hosting configurado (ver doc 05); metadatos OG con URL absoluta.

## Decisiones técnicas con su porqué (resumen)

| Decisión | Porqué |
|---|---|
| Contenido como constantes tipadas en el .ts | Editar copy sin tocar presentación; type-safety |
| Thumbnails de TikTok locales | Las URLs firmadas del CDN expiran (rompieron en julio 2026) |
| Renombrar videos al reemplazarlos | El navegador cachea por URL; mismo nombre = video viejo |
| Modal solo-TikTok | La rama YouTube quedó sin consumidores tras la purga |
| `calc(100svh - 70px)` en el hero | El header sticky ocupa flujo; sin esto los CTAs caen bajo el fold |
| Infografías a altura natural en móvil | `object-fit: cover` recortaba el texto interno de los SVG |
| Errores del form solo en `touched` | Marcar en rojo mientras se escribe la primera letra es UX hostil |
| `--color-danger` claro en tema oscuro | El rojo #dc2626 era ilegible sobre fondo oscuro |
| firebase-tools como devDependency | El global de nvm no está en el PATH de todos los terminales |
| Redes del footer solo Instagram+TikTok | Enlazar redes que no existen destruye confianza |
