# Proposal: Staging LAN de Picas y Fijas y promoción controlada a Pages

## Context
`Pilopia/picas-fijas` actualmente publica directo a GitHub Pages en cada push a `main`. Se alinea con el flujo de dos etapas: el merge a `main` despliega en el contenedor LAN (`192.168.0.194:8102`) mediante el runner `picas-fijas-deploy` y guarda el artefacto exacto del SHA; el merge del PR documental (`doc-close-*`) promueve ese artefacto a GitHub Pages sin reconstruirlo.

## Scope
- Añadir `Dockerfile.staging` y `deploy/nginx-staging.conf`.
- Actualizar `.github/workflows/deploy-pages.yml` para validar PRs en `ubuntu-latest` y desplegar staging LAN en `main` (`192.168.0.194:8102`).
- Añadir `.github/workflows/promote-pages.yml` para promover `picas-fijas-pages-<SHA>` a GitHub Pages al fusionarse `doc-close-*`.
