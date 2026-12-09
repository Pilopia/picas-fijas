# Evidencia Apply — frontend estático bajo `/picas-fijas/`

## Resultado

- `npm run validate:publication` — PASS, exit code 0.
- `node scripts/validate-frontend-publication.mjs --event pull_request` — PASS, exit code 0; `deploySkippedForPullRequest: true`.
- `npm test` — PASS: 76 pruebas, 0 fallos.
- `npm run e2e:req1` — PASS: 3 escenarios Playwright, 0 fallos, exit code 0.
- Artefactos browser y trazas: `test-results/` y `playwright-report/req-1/` del executor local.

## Escenarios

| Scenario | Resultado | Evidencia observable |
| --- | --- | --- |
| Carga, juego y recarga bajo base path | PASS | `/picas-fijas/`, manifest/PWA, partida terminada e historial local tras recarga |
| Aislamiento de almacenamiento | PASS | dos contextos Chromium independientes; IndexedDB `1` frente a `0`; solicitudes externas `[]` |
| Reconexión de sala simulada | PASS | WebSocket fake local, interrupción sintética, ruta de gracia y comando reconnect; sin secretos |
| Pull request no despliega | PASS | condición del workflow evaluada con evento `pull_request` |

## Límites de evidencia

Todas las comprobaciones fueron locales y sintéticas: repositorio, build, servidor `127.0.0.1`, Chromium, IndexedDB de prueba y WebSocket simulado. No hubo navegación pública, consultas a otros repositorios, Drive, DNS, servidores externos, producción, GitHub Pages, despliegue ni scripts productivos. `PICAS_WS_URL` permaneció vacío.

No se afirma evidencia publicada ni post-deploy; ese alcance no forma parte de este Change.
