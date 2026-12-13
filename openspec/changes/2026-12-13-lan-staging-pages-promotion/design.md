# Design: Staging LAN y promoción inmutable en `picas-fijas`

- En `push` a `main`, el runner `self-hosted` (`picas-fijas-deploy`) ejecuta tests, compila con `--base-href /picas-fijas/`, prepara el sitio estático, levanta `picas-fijas-staging` en `192.168.0.194:8102` y sube `apps/web/dist/web/browser` como `picas-fijas-pages-${GITHUB_SHA}`.
- En `pull_request` `closed` (merged, rama `doc-close-*`), `promote-pages.yml` resuelve `${MERGE_SHA}^1`, ubica la corrida exitosa de `deploy-pages.yml`, descarga `picas-fijas-pages-${SHA}` y lo publica en GitHub Pages.
