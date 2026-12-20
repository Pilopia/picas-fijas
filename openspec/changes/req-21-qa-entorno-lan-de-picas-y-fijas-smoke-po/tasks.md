# Tasks

## 1. Validación de los artefactos OpenSpec

- [x] 1.1 Ejecutar `openspec validate "req-21-qa-entorno-lan-de-picas-y-fijas-smoke-po" --strict` y verificar que el Change es válido (proposal, specs delta con al menos un escenario por requisito, design y tasks), sin errores de formato de escenario.

## 2. Contrato estático del pipeline de staging y promoción

- [x] 2.1 Crear `scripts/req-21-pipeline-contract.test.mjs` (`node:test`, sin dependencias nuevas) que lea `.github/workflows/deploy-pages.yml` y `.github/workflows/promote-pages.yml` como texto y afirme: guardas `github.event_name == 'push' && github.ref == 'refs/heads/main'` para la subida de artefacto y para `e2e-staging`, runner `[self-hosted, Linux, X64, picas-fijas-deploy]`, `--publish 192.168.0.194:8102:8080`, nombre de artefacto `picas-fijas-pages-${{ github.sha }}`, invocación de `npm run test:e2e:staging` con `PICAS_STAGING_URL=http://192.168.0.194:8102`, y en `promote-pages.yml`: detección `doc-close`, `git rev-parse "${SHA}^1"`, check `e2e-staging` `success`, `run-id` en `actions/download-artifact@v4` y ausencia de pasos de compilación; verificar con `node --test scripts/req-21-pipeline-contract.test.mjs` que termina con éxito.
- [x] 2.2 Verificar la sensibilidad del contrato: respaldar `.github/workflows/deploy-pages.yml`, eliminar temporalmente la guarda `if: github.event_name == 'push' && github.ref == 'refs/heads/main'` del job `e2e-staging`, ejecutar `node --test scripts/req-21-pipeline-contract.test.mjs` y comprobar que falla; restaurar con `git checkout -- .github/workflows/deploy-pages.yml` y verificar de nuevo que el comando termina con éxito y que `git status --short .github/workflows` queda limpio.

## 3. Build y servidor de staging locales

- [x] 3.1 Ejecutar `npm run build --workspace=@picas-fijas/web -- --base-href /picas-fijas/` y verificar con una comprobación acotada (`node -e` sobre `apps/web/dist/web/browser/index.html` y `apps/web/dist/web/browser/assets/runtime-config.js`) que el HTML declara `<base href="/picas-fijas/">` y que `runtime-config.js` existe y contiene `__PICAS_FIJAS_CONFIG__`.
- [x] 3.2 Levantar `node scripts/serve-static-site.mjs apps/web/dist/web/browser 8102` en segundo plano y verificar con una comprobación acotada (`node -e` con `fetch`) que `http://127.0.0.1:8102/picas-fijas/` responde `200` con `<base href="/picas-fijas/">` y que `http://127.0.0.1:8102/picas-fijas/assets/runtime-config.js` responde `200`; detener el servidor al terminar.

## 4. Smoke de staging acotado al Change

- [x] 4.1 Ejecutar `PICAS_STAGING_URL=http://127.0.0.1:8102 node --test scripts/staging-e2e.mjs` con el executor configurado y verificar que el test termina con éxito (200 en `/picas-fijas/`, `<base href="/picas-fijas/">`, `__PICAS_FIJAS_CONFIG__` y render en Chromium sin `pageerror`); si el lanzamiento de Chromium fallara en el entorno, añadir un override mínimo `PICAS_CHROMIUM_PATH` en `scripts/staging-e2e.mjs` sin relajar ninguna aserción y re-ejecutar el mismo comando hasta el éxito.
- [x] 4.2 Verificar la sensibilidad del smoke: alterar temporalmente el `<base href>` de `apps/web/dist/web/browser/index.html`, re-ejecutar `PICAS_STAGING_URL=http://127.0.0.1:8102 node --test scripts/staging-e2e.mjs` y comprobar que falla; restaurar el build con `npm run build --workspace=@picas-fijas/web -- --base-href /picas-fijas/` y verificar de nuevo el éxito del mismo comando.

## 5. Evidencia del Change

- [x] 5.1 Registrar la evidencia en `evidence/req-21-qa-entorno-lan-de-picas-y-fijas-smoke-po-apply.md` con los comandos y resultados de 1.1, 2.1, 2.2, 3.1, 3.2, 4.1 y 4.2, la URL local usada (`http://127.0.0.1:8102`) y la nota de que la ejecución en `192.168.0.194:8102` y la promoción a Pages quedan para el flujo post-merge; verificar que el archivo contiene cada comando ejecutado y su resultado PASS/FAIL explícito.
