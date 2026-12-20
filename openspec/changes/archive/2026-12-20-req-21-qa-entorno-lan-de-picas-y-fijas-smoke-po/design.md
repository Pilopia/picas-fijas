# Design

## Context

- `.github/workflows/deploy-pages.yml` ya existe: el job `build` corre en `ubuntu-latest` para `pull_request`, `push` a `main` y `workflow_dispatch`, y sólo sube `picas-fijas-pages-${{ github.sha }}` con `if: github.event_name == 'push' && github.ref == 'refs/heads/main'` (líneas 43-48); el job `e2e-staging` tiene la misma guarda (línea 53), corre en `runs-on: [self-hosted, Linux, X64, picas-fijas-deploy]` (línea 55), descarga ese artefacto exacto, lo sirve en un contenedor nginx publicado en `192.168.0.194:8102:8080` (línea 103) y ejecuta `npm run test:e2e:staging` con `PICAS_STAGING_URL=http://192.168.0.194:8102` (líneas 109-113).
- `.github/workflows/promote-pages.yml` ya existe: detecta el PR fusionado vía `commits/{sha}/pulls` y la rama `doc-close*` (línea 48), resuelve el candidato con `git rev-parse "${SHA}^1"` (línea 65), exige un check `e2e-staging` `success` para ese SHA (líneas 76-77) y un run exitoso de `deploy-pages.yml` (líneas 78-80), y el job `promote` descarga `picas-fijas-pages-<SHA>` con `run-id` (líneas 92-96) antes de `actions/deploy-pages@v4` (línea 106), sin pasos de build.
- `scripts/staging-e2e.mjs` es el smoke: `node:test` + Chromium de Playwright (con sonda `/usr/bin/google-chrome|chromium|chromium-browser`), que exige `200` en `/picas-fijas/`, `<base href="/picas-fijas/">`, `__PICAS_FIJAS_CONFIG__` en `assets/runtime-config.js` y render sin `pageerror`. `package.json` lo expone como `test:e2e:staging`.
- `scripts/serve-static-site.mjs` sirve un build bajo `/picas-fijas/` en `127.0.0.1`, lo que permite reproducir localmente el mismo contrato que el contenedor de staging sin tocar la IP física.
- `deploy/github-pages.yml` (workflow legado) está fuera de `.github/workflows/` y permanece inactivo.
- En specs, `frontend-static-publication-validation` exige «un único workflow … y no se añade otro workflow», contradicho por `promote-pages.yml`; ninguna capability cubre staging LAN, smoke post-merge ni promoción. Ver proposal.md - Why.

## Goals / Non-Goals

**Goals:**

- Que el comportamiento observable de staging LAN, smoke post-merge, conservación del artefacto y promoción sin reconstrucción quede fijado en una capability nueva y verificable.
- Que la capability existente deje de contradecir la existencia de `promote-pages.yml` sin relajar sus otras exigencias de build.
- Disponer de una compuerta estática, acotada al Change, que fije las guardas críticas de ambos workflows y falle si se retiran.
- Reproducir el smoke de staging localmente con el executor configurado (Chromium) y dejar evidencia observable pre-PR.

**Non-Goals:**

- No rediseñar ni editar `.github/workflows/*`, `package.json` ni `scripts/staging-e2e.mjs`, salvo un ajuste mínimo de resolución de Chromium si el smoke local lo demuestra necesario.
- No fusionar PRs, no ejecutar `promote-pages.yml`, no publicar en GitHub Pages ni exigir la URL LAN física `192.168.0.194:8102` como bloqueo pre-PR.
- No cambiar juego, API, reglas, PWA, SEO, `baseHref`, rutas ni dependencias.
- No añadir suites de repositorio completo (`npm run test`, `npm test`, `npm run test:e2e`, `pytest` sin ruta) a la verificación de este Change.

## Decisions

1. **Capability nueva `lan-staging-and-pages-promotion` en lugar de engordar `frontend-static-publication-validation`.** La capability existente cubre la validación local del artefacto estático; el staging LAN, el smoke post-merge y la promoción son conducta del pipeline de despliegue, observable por separado. Sólo se modifica en la existente el requisito cuyo escenario «no se añade otro workflow» es hoy falso. Alternativa descartada: añadir todo como requisitos ADDED a la capability existente (mezcla validación local con operación de despliegue y obliga a reinterpretar su Purpose).
2. **Contrato estático con `node:test` leyendo los YAML como texto, sin dependencias nuevas.** `scripts/req-21-pipeline-contract.test.mjs` afirma los tokens estables que sostienen la aceptación: guardas `github.event_name == 'push' && github.ref == 'refs/heads/main'`, etiquetas del runner, `--publish 192.168.0.194:8102:8080`, nombre `picas-fijas-pages-${{ github.sha }}`, `npm run test:e2e:staging` con `PICAS_STAGING_URL`, detección `doc-close`, `${SHA}^1`, check `e2e-staging`, `run-id` en `download-artifact` y ausencia de pasos de build en `promote-pages.yml`. Alternativas descartadas: `actionlint` u otro parser YAML (dependencia nueva y sólo aporta sintaxis, no las guardas de negocio), simular la API de GitHub (requiere red y secretos).
3. **Reproducción local del smoke en lugar de exigir la LAN física.** Se construye con `npm run build --workspace=@picas-fijas/web -- --base-href /picas-fijas/`, se sirve con `scripts/serve-static-site.mjs` en `127.0.0.1:8102` y se ejecuta `PICAS_STAGING_URL=http://127.0.0.1:8102 node --test scripts/staging-e2e.mjs`: mismo contrato (`200`, base href, `runtime-config.js`, Chromium sin `pageerror`) con el executor configurado. La IP `192.168.0.194` y el runner `picas-fijas-deploy` son físicos/CI y quedan para el flujo post-merge, sin bloquear el pre-PR. Alternativa descartada: exigir el contenedor nginx real en el pre-PR (requiere Docker y la IP de la LAN, no disponible en el sandbox).
4. **Chromium resuelto por el registro de Playwright con la sonda de sistema como fallback.** `scripts/staging-e2e.mjs` ya funciona si `PLAYWRIGHT_BROWSERS_PATH` resuelve el navegador o si existe `/usr/bin/chromium`; sólo si el smoke local fallara se añade un override `PICAS_CHROMIUM_PATH` sin relajar ninguna aserción. Ninguna comprobación de navegador se delega al operador ni a `human_validation`.
5. **Sensibilidad de las compuertas por mutación temporal.** Tanto el contrato estático como el smoke se validan alterando un dato crítico (guarda del workflow, `<base href>` del build servido), verificando el fallo y restaurando; así se demostró que la verificación detecta la regresión y no sólo que pasa.

## Risks / Trade-offs

- [El contrato estático acopla tests a texto de YAML y puede romper con un reformato inocente] → Se afirman sólo los tokens de negocio (guardas, runner, IP, nombre de artefacto, comandos), no la indentación ni el orden de pasos.
- [El smoke local sirve con `serve-static-site.mjs` y no con nginx, cuya raíz redirige `302 / → /picas-fijas/`] → El servidor local también resuelve `/picas-fijas/`; el `302` y el `try_files` del contenedor se verifican estáticamente en el workflow y su ejecución real corresponde al job `e2e-staging` post-merge.
- [La promoción no puede ejecutarse pre-PR porque requiere un merge real y permisos `pages: write`] → Se fija estáticamente su cadena de guardas (doc-close → SHA padre → `e2e-staging` → `run-id` → descarga sin build) y su ejecución queda para el flujo post-merge fuera de este Change.
- [El runner `picas-fijas-deploy` podría no tener Chromium ni navegadores de Playwright tras `npm ci`] → Riesgo observable sólo en CI; se registra como riesgo post-merge y no se bloquea el pre-PR con una comprobación física. Si el smoke local exigiera un camino de navegador distinto, se ajusta `scripts/staging-e2e.mjs` de forma mínima.
- [Relajar sin querir la capability existente al editar su requisito] → El delta sólo toca el requisito cuya exigencia de unicidad quedó contradicha: se retira «Configuración estática única bajo la ruta publicada» con `Reason`/`Migration` y se añade «Configuración estática y promoción controladas», que reexpresa todas sus exigencias de build; el resto de requisitos y escenarios de `frontend-static-publication-validation` quedan intactos en la capability principal.

## Migration Plan

Cambio sin datos ni estados: se añaden specs y una compuerta estática, sin tocar workflows ni código de la aplicación. Despliegue por el flujo normal de PR; reversión = revertir el commit del Change (los artefactos OpenSpec y `scripts/req-21-pipeline-contract.test.mjs` no afectan a runtime ni a Pages).

## Open Questions

- Ninguno que altere specs, enfoque o desglose de tareas: la inclusión de `test:e2e:staging` en `npm run check` queda fuera de alcance explícito (ver Non-Goals) y no condiciona este desglose.
