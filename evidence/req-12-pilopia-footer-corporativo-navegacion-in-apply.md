# Evidencia Apply — req-12-pilopia-footer-corporativo-navegacion-in

## Identidad y alcance

- Repositorio: `Pilopia/picas-fijas`.
- Worktree: `request-12-pilopia-footer-corporativo-navegacion-in`.
- Base observada antes de Apply: `dc4bb50e9cc20a20039abc517e9aa2b9564771f3`.
- Workflow: OpenSpec nativo `spec-driven`, Apply.
- No hubo despliegue, consulta externa ni navegación a los destinos institucionales.

## Cambios verificables

- Footer único en `apps/web/src/app/app.component.pf03.html`, visible fuera de partida activa y con cinco anchors contractuales.
- Año calculado en `apps/web/src/app/app.component.ts` con `new Date().getFullYear()`.
- Estilos responsive y de foco en `apps/web/src/styles.css`.
- Logo local y manifiesto en `apps/web/src/assets/pilopia-logo-dark.svg` y `apps/web/src/assets/RESOURCE-MANIFEST.json`.
- Registro UX en `docs/PRODUCT-BASELINE.md`.
- Checks unitarios en `apps/web/test/web.test.mjs`, E2E en `e2e/req-12-footer.spec.ts` y Gherkin en `e2e/req-12-footer.feature`.

## Evidencia determinista

El digest SHA-256 observado para el recurso local es:

`f08f6578be975941ff2a9e0ea74ed3ab17f13bc622df8e21a9287f42a0e7e046  apps/web/src/assets/pilopia-logo-dark.svg`

Comandos ejecutados con salida 0:

- `npm test` — 46 pruebas web y 24 de `game-core`.
- `npm run build` — compilación Angular de producción correcta.
- `npx playwright test e2e/req-12-footer.spec.ts` — 8/8.
- `npm run e2e` — 96/96.

La suite E2E conserva capturas/reportes bajo `test-results/`, `playwright-report/` y los manifiestos visuales versionados del repositorio. El check dirigido cubre 360×640, 390×844 y 1280×720 en tema claro/oscuro, foco, contraste, hrefs, ausencia de requests externos, partida activa y logo local.

## Auditoría de retiro

La búsqueda dirigida confirma una sola implementación `corporate-footer` y ningún placeholder visible antiguo en el shell. `Beastie Studio` queda únicamente en la atribución legal histórica `apps/web/src/assets/LICENSE-APACHE-2.0-or-MIT.txt`; no se retiró porque no es marca visible ni metadato de la aplicación y cambiarla afectaría la atribución del recurso.

## Entrega

El Change conserva sus artefactos OpenSpec, Gherkin, pruebas y evidencia local en este worktree. No se abrió ni fusionó un PR desde Apply; la rama queda preparada para consolidación, Verify y revisión independiente.
