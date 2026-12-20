# Spec Delta

## REMOVED Requirements

### Requirement: Configuración estática única bajo la ruta publicada

**Reason**: La exigencia de conservar «un único workflow» y de «no añadir otro workflow» quedó superada por `.github/workflows/promote-pages.yml`, que publica en GitHub Pages el artefacto ya validado, de modo que `deploy-pages.yml` ya no es el único workflow de Pages ni el único que publica.

**Migration**: Sustituido por el requisito «Configuración estática y promoción controladas» de esta misma capability, que conserva todas las exigencias de construcción (`--base-href /picas-fijas/`, salida `apps/web/dist/web/browser`, `404.html`, `.nojekyll` y `assets/runtime-config.js` con `PICAS_WS_URL`) y fija la separación entre el workflow de construcción/staging y el de promoción sin reconstrucción.

## ADDED Requirements

### Requirement: Configuración estática y promoción controladas

El repositorio SHALL conservar un único workflow de construcción y staging `.github/workflows/deploy-pages.yml` que construya `@picas-fijas/web` con `--base-href /picas-fijas/`, publique `apps/web/dist/web/browser` como artefacto del run, cree `404.html` y `.nojekyll`, y configure `assets/runtime-config.js` con `PICAS_WS_URL` sin consultar ni cambiar el endpoint remoto; ningún otro workflow SHALL compilar el sitio. La publicación en GitHub Pages SHALL realizarse únicamente desde `.github/workflows/promote-pages.yml`, que reutiliza el artefacto ya validado sin reconstruirlo.

#### Scenario: Artefacto estático con base, fallback y configuración

- **WHEN** se inspecciona la salida construida por `deploy-pages.yml`
- **THEN** la base es `/picas-fijas/`, la salida es `apps/web/dist/web/browser`, existen `404.html` y `.nojekyll`, y `assets/runtime-config.js` configura `PICAS_WS_URL` sin consultar ni cambiar el endpoint remoto

#### Scenario: Workflow de construcción y staging único

- **WHEN** se inspecciona la configuración de publicación del repositorio
- **THEN** existe un único workflow que compila el sitio y ningún otro workflow ejecuta una compilación del sitio

#### Scenario: Promoción sin reconstrucción

- **WHEN** se fusiona un PR `doc-close-*` en `main`
- **THEN** sólo `promote-pages.yml` publica en GitHub Pages usando el artefacto `picas-fijas-pages-<SHA>` ya validado, sin ejecutar una nueva compilación ni tocar el endpoint remoto
