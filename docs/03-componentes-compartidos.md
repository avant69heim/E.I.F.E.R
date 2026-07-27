# 03 — Componentes compartidos (`src/app/shared/ui/`)

## contact-form

Formulario de captación de leads (Reactive Forms) + panel de información + tarjeta del profesor.

- **Layout:** 3 columnas cuando hay `person` (intro/persona · información · formulario);
  apila a 1 columna ≤1024px; los pares de campos a 1 columna ≤480px.
- **Validación:** nombre (min 2), email válido, mensaje (min 10); teléfono opcional.
  Los errores se muestran **solo al salir del campo o al enviar** (`touched`), nunca
  mientras se escribe. Un error no desplaza al campo vecino (`align-items: start`).
- **Curso de interés:** `<select>` **obligatorio** alimentado por `ContactContent.interests`
  (data-driven; si la landing no lo provee, cae a una opción genérica). Segmenta los leads
  por programa. Sustituyó al antiguo campo "Nivel de inglés" —específico de idiomas— al
  reenfocar el sitio como academia (ver doc 06 §3.5).
- **⚠️ Sin backend:** `onSubmit()` solo muestra el estado de éxito local. Conectar API real
  (Firebase Functions / Firestore / servicio de email) es el pendiente #1 del proyecto.
- Los datos del panel (teléfonos, horario, ubicación) vienen de `PROFESSOR.details`
  con iconos tipados: `clock | globe | bolt | phone`.

## footer

Marca + tagline + redes + columnas de enlaces + barra legal.

- Redes: **solo las que existen de verdad** — Instagram (`instagram.com/eifer.er`) y TikTok
  (⚠️ URL genérica pendiente del enlace real). Las redes se definen en el array `socials`
  de `footer.ts`.
- Barra inferior: copyright + firma "Desarrollado por **Vortex Autonomy**"
  (enlace a <https://www.vortexautonomy.com/>).
- Columnas configurables vía `FooterContent` desde la landing.

## video-modal (+ core/video/video-modal.service.ts)

Modal global de reproducción **TikTok** (único proveedor; la rama YouTube se eliminó al
quedar sin consumidores).

- Estado en `VideoModalService.activeId` (signal). Cualquier componente hace `open(id)`.
- Embed: `https://www.tiktok.com/player/v1/{id}?autoplay=1&music_info=1&description=1`.
- Marco vertical 9:16 dimensionado **por altura** — `min(400px, 92vw, 80vh·9/16)` —
  para que quepa completo en cualquier teléfono; botón de cerrar dentro de la esquina.
- Cierra con: clic en overlay, botón X o tecla Escape. Bloquea el scroll del body mientras
  está abierto.

## whatsapp-fab

Botón flotante de WhatsApp, **abajo-izquierda**, montado una vez en el App shell.
Abre `wa.me/584125900278` con mensaje precargado. Tooltip hacia la derecha.
Animación de pulso (se desactiva con reduced-motion).

## scroll-top-fab

Botón flotante "volver arriba", **abajo-derecha** (espejo del de WhatsApp).

- Aparece tras **480px de scroll** con fade+deslizamiento; oculto no es clickeable ni
  enfocable (`tabindex=-1`, `aria-hidden`).
- Scroll suave al top; salto directo si el usuario prefiere reduced-motion.

## theme-toggle (+ core/theme/theme.service.ts)

Conmutador claro/oscuro del header. Ver mecánica completa en el doc 01.

## Modelos (`core/models/landing.model.ts`)

**Compartidos:** `BrandInfo`, `NavLink`, `ContactDetail`, `ContactPerson`
(con `phone2` opcional), `ContactContent` (con `interests?` para el select del formulario),
`FooterColumn`, `FooterContent`, `SelectOption`.

**Vistas de la landing-13** (extraídas del componente al reenfocar a academia, doc 06 §3.5):
`Program` (curso o taller, `category: 'course' | 'workshop'`), `Flagship` (banda insignia),
`TeamMember` (instructor del equipo) y `VideoCard` (tarjeta de TikTok).

Cada interfaz contiene solo lo que se usa; lo demás se eliminó en la purga (ver doc 06).

## Datos de contacto (`core/contact/professor.ts`)

| Campo | Valor |
|---|---|
| Nombre | Lcdo. José A. Echenique |
| Rol | Consultor de Turismo · Tourism Teacher |
| Teléfono academia (contacto) | +58 422-1492355 |
| Teléfono directo (información) | +58 412-5900278 |
| WhatsApp (FAB + CTA) | +58 412-5900278 |
| Email | eiferecheniquerodriguez@gmail.com |
| Ubicación | Naguanagua, Edo. Carabobo |
| Horario | Abierto las 24 horas |
