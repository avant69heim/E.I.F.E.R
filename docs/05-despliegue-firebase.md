# 05 — Despliegue en Firebase Hosting

## Datos del proyecto

| | |
|---|---|
| Proyecto Firebase | `e-i-f-e-r` (display: E-I-F-E-R) |
| URL de producción | <https://e-i-f-e-r.web.app> |
| Carpeta publicada | `dist/frontend/browser` (salida del builder de Angular 22) |
| CLI | `firebase-tools` como **devDependency** (ver por qué abajo) |

## Comandos

```powershell
cd C:\Project\english-teacher\frontend

npm run deploy:preview   # build + canal de preview con URL temporal (recomendado antes de producción)
npm run deploy           # build + publica a producción (live)
```

Ambos scripts compilan solos (`ng build` incluido). Si la sesión de Google expira:
`npx firebase login --reauth`.

### ⚠️ Cuenta con acceso al proyecto

El proyecto `e-i-f-e-r` **solo es accesible desde la cuenta de Google que lo posee**
(rol Owner/Editor en Firebase). Si `firebase deploy` responde:

> *Failed to get Firebase project e-i-f-e-r. Please make sure the project exists and your
> account has permission to access it.*

…hay una **cuenta equivocada activa**, no un problema del proyecto. Verifica con
`npx firebase login:list` y cambia con `npx firebase login` a la cuenta correcta.
(Comprobado el 21-07-2026: una cuenta sin permisos bloqueó el deploy hasta cambiarla.)

## Configuración (`firebase.json`)

- **Rewrite de SPA:** `** → /index.html`. Sin esto, refrescar el navegador en cualquier
  ancla/ruta interna devolvería 404.
- **Estrategia de caché:**
  - `*.js` / `*.css` → `max-age=31536000, immutable` (Angular les pone hash al nombre;
    cada build genera nombres nuevos, así que caché eterna es segura).
  - `assets/**` → 7 días (no llevan hash; balance entre frescura y ahorro).
  - `index.html` → `no-cache` (así cada deploy se propaga de inmediato).
- `.firebaserc` fija el proyecto por defecto → no hace falta `--project` en los comandos.

## ¿Por qué firebase-tools es devDependency y no global?

El CLI global vivía en la carpeta de **nvm** de una versión concreta de Node
(`AppData\Roaming\nvm\v22.12.0\`), invisible para terminales con otro PATH (falló desde el
IDE con *"firebase" no se reconoce…*). Como devDependency:

- `npm run …` resuelve el binario desde `node_modules/.bin` en **cualquier** terminal.
- La versión del CLI queda fijada en `package.json` — cualquier máquina que haga
  `npm install` puede desplegar sin instalar nada global.

## Checklist para futuros deploys

1. `npm run deploy:preview` → revisar la URL temporal en teléfono y escritorio.
2. Verificar la galería de TikTok (thumbnails y modal) y el video del hero.
3. `npm run deploy`.
4. Si se conectó un **dominio propio**: actualizar `og:url`, `og:image` y `twitter:image`
   en `src/index.html` y volver a desplegar.
