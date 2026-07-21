# Documentación del proyecto — Landing E.I.F.E.R

Landing page oficial de **E.I.F.E.R** (Espacio de Innovación y Formación Echenique y Rodríguez),
academia de formación profesional e idiomas en Naguanagua, Edo. Carabobo (Venezuela).
Sitio en producción: **<https://e-i-f-e-r.web.app>**

## Índice

| Documento | Contenido |
|---|---|
| [01 — Arquitectura](01-arquitectura.md) | Stack, estructura de carpetas, principios y convenciones |
| [02 — La landing page](02-landing-page.md) | Secciones, contenido data-driven, dónde editar textos e imágenes |
| [03 — Componentes compartidos](03-componentes-compartidos.md) | Formulario, footer, modal de video, FABs, tema claro/oscuro |
| [04 — Assets y marca](04-assets-y-marca.md) | Videos, imágenes, thumbnails de TikTok, licencias y orígenes |
| [05 — Despliegue en Firebase](05-despliegue-firebase.md) | Configuración de hosting, scripts y comandos |
| [06 — Decisiones e historial](06-decisiones-e-historial.md) | Cómo llegó el proyecto a su estado actual y pendientes |
| [07 — Repositorio y ramas](07-repositorio-y-ramas.md) | Remoto `origin`, estrategia de ramas (`master` estable / `feature/dev` trabajo) |

## Datos rápidos

- **Framework:** Angular 22 (componentes standalone, signals, control flow `@if/@for/@switch`)
- **Estilos:** SCSS con design tokens centralizados y tema claro/oscuro
- **Ruta única:** la landing vive en `/` — no hay más páginas
- **Datos de contacto:** centralizados en `src/app/core/contact/professor.ts`
- **Deploy:** `npm run deploy` (Firebase Hosting, proyecto `e-i-f-e-r`)

## Pendientes conocidos

1. **Backend del formulario de contacto** — hoy la validación es 100% cliente y el envío
   solo muestra el estado de éxito; no llega a ningún servidor (ver `contact-form.ts`).
2. **URL real del perfil de TikTok** — el icono del footer apunta a `tiktok.com` genérico.
3. **Reseñas y avatares reales** — las 3 reseñas actuales son ficticias (placeholder).
   - **Catálogo y equipo:** la duración/modalidad de los cursos no insignia (Farmacia, IA)
     y los 3 instructores ("Instructor de muestra") son de relleno. Reemplazar con datos
     reales (marcados `// PLACEHOLDER` en `landing-thirteen.ts`).
4. **Logo con fondo transparente** — `assets/icons/e.i.f.e.r.png` tiene fondo blanco
   (se muestra recortado en círculo como paliativo).
5. **Fotos reales del profesor/clases** — las imágenes actuales son del folleto oficial
   e ilustraciones SVG propias.
6. **Dominio propio** — si se conecta, actualizar las URLs absolutas de `og:*` en `src/index.html`.
