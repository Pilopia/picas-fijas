# Tasks

## 1. Contrato y artefacto de publicación

- [x] 1.1 Inspeccionar `.github/workflows/deploy-pages.yml` y añadir sólo las correcciones estrictamente necesarias para que exista un único workflow con `--base-href /picas-fijas/`, salida `apps/web/dist/web/browser`, `404.html`, `.nojekyll` y `assets/runtime-config.js` configurado mediante `PICAS_WS_URL`; verificarlo con una comprobación estática del YAML y del árbol de workflows.
- [x] 1.2 Implementar la comprobación local del artefacto que construya el frontend con el comando declarado, sirva `apps/web/dist/web/browser` bajo `/picas-fijas/` y verifique `index.html`, recursos relativos, manifest, service worker/fallback PWA, `404.html`, `.nojekyll` y `runtime-config.js`; verificar con resultado observable y sin endpoint remoto.

## 2. Validación browser local

- [x] 2.1 Asignar al executor configurado de Playwright el escenario de abrir la ruta publicada, jugar una partida individual, recargar y comprobar que recursos, rutas y manifest funcionan y que el historial sintético permanece; verificar el reporte con PASS/FAIL explícito.
- [x] 2.2 Ejecutar con el executor de Playwright dos contextos o perfiles locales independientes, crear historial/IndexedDB sintéticos en uno y comprobar que el otro no los ve ni emite solicitudes externas; verificar el aislamiento en trazas sanitizadas.
- [x] 2.3 Implementar el escenario de sala con WebSocket local o simulado, inyectar desconexión y reconexión dentro de la gracia, y comprobar estado de reconexión, continuidad permitida, ausencia de secretos y ausencia de conexiones remotas; verificar mensajes y resultado observable del navegador.

## 3. Guard de PR y cierre de evidencia

- [x] 3.1 Evaluar el workflow con un evento sintético `pull_request` y verificar que el job `deploy` queda omitido mientras la validación de build puede ejecutarse sin publicación.
- [x] 3.2 Ejecutar las comprobaciones declaradas del cambio con datos sintéticos y capturar manifiesto, logs sanitizados, reportes y capturas; verificar que la evidencia documenta explícitamente que no hubo navegación pública, consultas a otros repositorios/Drive/servidores/DNS, producción, despliegue ni scripts productivos.
- [x] 3.3 Ejecutar la validación integral local autorizada por el cambio, incluyendo los checks browser del executor configurado, y verificar que cada escenario de `frontend-static-publication-validation` tiene resultado PASS/FAIL/no ejecutado sin afirmar evidencia ausente.
