# 07 — Repositorio y ramas

## Repositorio

| | |
|---|---|
| Remoto | `origin` → <https://github.com/avant69heim/E.I.F.E.R.git> |
| Raíz del repo | **`frontend/`** — la carpeta `frontend` ES el repositorio git; la raíz `C:\Project\english-teacher` no lo es. |

## Estrategia de ramas

| Rama | Rol |
|---|---|
| `master` | **Estable** y rama **por defecto en GitHub**. Es lo que se despliega a producción. |
| `feature/dev` | **Trabajo** en curso. Aquí se hacen los cambios del día a día. |

Flujo de trabajo:

1. Trabajar en `feature/dev` (commits de desarrollo).
2. Cuando algo está listo y verificado, fusionar a `master`
   (`git checkout master && git merge feature/dev`).
3. Desplegar desde `master` (`npm run deploy`, ver doc 05).

Ambas ramas tienen tracking configurado (`master → origin/master`,
`feature/dev → origin/feature/dev`).

## Historial de configuración (21-07-2026)

El repo arrastraba una configuración accidental que se saneó:

- El remoto se llamaba `feature/dev` (no `origin`) → **renombrado a `origin`**.
- `master` local estaba parado en el commit inicial → **puesto al día** (fast-forward)
  con todo el trabajo del reenfoque a academia.
- La rama por defecto en GitHub era `feature/dev` → **cambiada a `master`** desde la web
  (Settings → General → Default branch). Es un ajuste del **servidor de GitHub**, no de git:
  no se puede hacer con `git` puro sin la API (`gh` o token).

> **Nota:** el entorno de trabajo genera commits `save` automáticos. Revisa `git log`
> antes de fusionar a `master` para saber exactamente qué entra en la rama estable.
