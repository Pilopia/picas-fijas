# Proposal

## Why

El repositorio ya ejecuta `.github/workflows/deploy-pages.yml` (staging LAN en el runner `picas-fijas-deploy`) y `.github/workflows/promote-pages.yml` (promoción a GitHub Pages), pero ninguna capability de OpenSpec describe ese comportamiento observable, y la capability `frontend-static-publication-validation` todavía exige «un único workflow … y no se añade otro workflow», quedando contradicha por el workflow de promoción; sin capability ni verificación acotada, la aceptación de la solicitud #21 no es comprobable de forma reproducible.

## What Changes

- Añadir la capability `lan-staging-and-pages-promotion` que fija el comportamiento observable: build único por merge a `main`, despliegue del artefacto exacto en `http://192.168.0.194:8102/` desde el runner `self-hosted` `picas-fijas-deploy`, smoke post-merge con `npm run test:e2e:staging`, conservación del artefacto `picas-fijas-pages-<SHA>` y GitHub Pages intacto hasta la promoción.
- Fijar en la misma capability la promoción controlada: al fusionar un PR `doc-close-*`, `promote-pages.yml` resuelve el SHA padre del merge, exige `e2e-staging` exitoso para ese SHA, descarga `picas-fijas-pages-<SHA padre>` del run exitoso de `deploy-pages.yml` y lo publica en GitHub Pages sin reconstruir.
- Modificar `frontend-static-publication-validation`: el requisito «Configuración estática única bajo la ruta publicada» (cuya exigencia de «no añadir otro workflow» quedó contradicha) se retira y se sustituye por «Configuración estática y promoción controladas», que conserva `--base-href /picas-fijas/`, `404.html`, `.nojekyll` y `assets/runtime-config.js` con `PICAS_WS_URL`, y distingue el único workflow de construcción y staging (`deploy-pages.yml`) del único workflow de promoción sin reconstrucción (`promote-pages.yml`).
- Añadir una comprobación de contrato estática y acotada al Change que fije esas guardas de los dos workflows, y ejecutar el smoke de staging localmente contra un build servido bajo `/picas-fijas/` con el executor configurado (Chromium).
- No rediseñar workflows, no cambiar juego, API, reglas, PWA, `baseHref` ni rutas; no fusionar, no desplegar a Pages ni probar la URL LAN física como bloqueo del pre-PR.

## Capabilities

### New Capabilities

- `lan-staging-and-pages-promotion`: despliegue de staging en la LAN en cada merge a `main`, smoke post-merge contra la URL servida, conservación del artefacto ligado al SHA y promoción controlada del artefacto validado a GitHub Pages.

### Modified Capabilities

- `frontend-static-publication-validation`: el requisito «Configuración estática única bajo la ruta publicada» se retira y se sustituye por «Configuración estática y promoción controladas», que admite exactamente dos workflows (construcción/staging y promoción sin reconstrucción) sin relajar las exigencias de build.

## Impact

Área de implementación limitada a artefactos de OpenSpec de este Change, un script de contrato estático nuevo (`scripts/req-21-pipeline-contract.test.mjs`, `node:test` sin dependencias nuevas) y, sólo si el smoke local lo exige, un ajuste mínimo de resolución de Chromium en `scripts/staging-e2e.mjs`. No cambia `.github/workflows/*`, `package.json`, código de la aplicación, API, persistencia, PWA ni rutas. Validación pre-PR con `node --test` acotado al Change y `PICAS_STAGING_URL=http://127.0.0.1:8102 node --test scripts/staging-e2e.mjs` sobre un build local servido por `scripts/serve-static-site.mjs`; la ejecución real en el runner `picas-fijas-deploy` y la publicación en Pages quedan para el flujo post-merge, fuera de este Change.
