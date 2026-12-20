# Evidencia Apply — req-21-qa-entorno-lan-de-picas-y-fijas-smoke-po

Ejecución local pre-PR en el worktree activo. URL local usada: `http://127.0.0.1:8102`.
La ejecución real en `192.168.0.194:8102` (runner `picas-fijas-deploy`) y la promoción a GitHub Pages quedan para el flujo post-merge, fuera de este Change.

## 1.1 Validación OpenSpec

- Comando: `openspec validate "req-21-qa-entorno-lan-de-picas-y-fijas-smoke-po" --strict`
- Resultado: **PASS** (exit code 0) — `Change 'req-21-qa-entorno-lan-de-picas-y-fijas-smoke-po' is valid`; proposal, specs delta (2 capabilities, al menos un escenario por requisito), design y tasks presentes, sin errores de formato de escenario.

## 2.1 Contrato estático del pipeline

- Comando: `node --test scripts/req-21-pipeline-contract.test.mjs`
- Resultado: **PASS** (exit code 0) — 10 pruebas, 10 pass, 0 fail.
- Cobertura afirmada sobre `.github/workflows/deploy-pages.yml` y `.github/workflows/promote-pages.yml` leídos como texto:
  - guardas `if: github.event_name == 'push' && github.ref == 'refs/heads/main'` en el paso de subida de artefacto y en el job `e2e-staging`;
  - `runs-on: [self-hosted, Linux, X64, picas-fijas-deploy]`;
  - `--publish 192.168.0.194:8102:8080`;
  - nombre de artefacto `picas-fijas-pages-${{ github.sha }}`;
  - `npm run test:e2e:staging` con `PICAS_STAGING_URL: http://192.168.0.194:8102`;
  - en `promote-pages.yml`: detección `doc-close` vía `commits/${SHA}/pulls`, `git rev-parse "${SHA}^1"`, check `e2e-staging` con `.conclusion == "success"`, `run-id:` en `actions/download-artifact@v4` y ausencia de pasos de compilación (`npm ci|install|run build`, `--base-href`, `actions/setup-node`).

## 2.2 Sensibilidad del contrato estático

- Respaldo: copia byte a byte de `.github/workflows/deploy-pages.yml` en el directorio temporal del SO (`os.tmpdir()`, `deploy-pages.yml.bak-<pid>`).
- Mutación: `sed -i '53d' .github/workflows/deploy-pages.yml` (elimina la guarda `if: github.event_name == 'push' && github.ref == 'refs/heads/main'` del job `e2e-staging`).
- Comando: `node --test scripts/req-21-pipeline-contract.test.mjs`
- Resultado: **FAIL esperado** (exit code 1) — `not ok 2 - deploy-pages.yml keeps the push/main guard on the e2e-staging job`; 9 pass / 1 fail.
- Restauración: `git checkout -- .github/workflows/deploy-pages.yml` no pudo crear `index.lock` (índice de solo lectura en este entorno), por lo que se restauró con una copia byte a byte desde el respaldo (`fs.copyFileSync` desde `os.tmpdir()`).
- Verificación de restauración: `git status --short .github/workflows` y `git diff --stat -- .github/workflows` → sin salida (limpio).
- Comando: `node --test scripts/req-21-pipeline-contract.test.mjs`
- Resultado: **PASS** (exit code 0) — 10 pruebas, 0 fallos.

## 3.1 Build local de staging

- Comando: `npm run build --workspace=@picas-fijas/web -- --base-href /picas-fijas/`
- Resultado: **PASS** (exit code 0) — `Application bundle generation complete`, salida en `apps/web/dist/web`.
- Comprobación acotada (`node -e` sobre `apps/web/dist/web/browser/index.html` y `apps/web/dist/web/browser/assets/runtime-config.js`):
- Resultado: **PASS** (exit code 0) — el HTML declara `<base href="/picas-fijas/">`, `assets/runtime-config.js` existe y contiene `__PICAS_FIJAS_CONFIG__`.

## 3.2 Servidor estático local

- Comando: `node scripts/serve-static-site.mjs apps/web/dist/web/browser 8102` (segundo plano)
- Comprobación acotada (`node -e` con `fetch`):
- Resultado: **PASS** (exit code 0) — `http://127.0.0.1:8102/picas-fijas/` → `200` con `<base href="/picas-fijas/">`; `http://127.0.0.1:8102/picas-fijas/assets/runtime-config.js` → `200`.
- Detención del servidor al terminar: **PASS** — `pgrep -af serve-static-site` sin procesos y `fetch('http://127.0.0.1:8102/picas-fijas/')` → `down: fetch failed`.

## 4.1 Smoke de staging acotado al Change

- Comando: `PICAS_STAGING_URL=http://127.0.0.1:8102 node --test scripts/staging-e2e.mjs`
- Resultado: **PASS** (exit code 0) — 1 prueba, 1 pass, 0 fail: `200` en `/picas-fijas/`, `<base href="/picas-fijas/">`, `__PICAS_FIJAS_CONFIG__` en `assets/runtime-config.js` y render en Chromium sin `pageerror`.
- Executor: Chromium resuelto sin override (`/usr/bin/google-chrome` presente y registro de Playwright en `PLAYWRIGHT_BROWSERS_PATH`); no hizo falta añadir `PICAS_CHROMIUM_PATH` a `scripts/staging-e2e.mjs` y el archivo no se modificó.
- El smoke no escribe capturas ni artefactos; no se generó ningún fichero bajo `openspec/changes/` ni rutas fijas compartidas.

## 4.2 Sensibilidad del smoke

- Mutación: `<base href="/picas-fijas/">` → `<base href="/wrong/">` en `apps/web/dist/web/browser/index.html` (respaldo byte a byte en `os.tmpdir()`).
- Comando: `PICAS_STAGING_URL=http://127.0.0.1:8102 node --test scripts/staging-e2e.mjs`
- Resultado: **FAIL esperado** (exit code 1) — la aserción de `<base href="/picas-fijas/">` falla.
- Restauración del build: `npm run build --workspace=@picas-fijas/web -- --base-href /picas-fijas/` → **PASS** (exit code 0).
- Comando: `PICAS_STAGING_URL=http://127.0.0.1:8102 node --test scripts/staging-e2e.mjs`
- Resultado: **PASS** (exit code 0) — 1 prueba, 0 fallos.

## Alcance y límites de evidencia

- Todas las comprobaciones fueron locales sobre el worktree activo: `openspec validate`, `node --test` acotado al Change, build Angular, servidor `127.0.0.1:8102` y Chromium local.
- No se ejecutaron suites de repositorio completo (`npm run test`, `npm run check`, `npm run e2e`), ni se fusionó ningún PR, ni se ejecutó `promote-pages.yml`, ni se publicó en GitHub Pages.
- No se alcanzó la URL LAN física `192.168.0.194:8102` ni el runner `picas-fijas-deploy`: ambos quedan para el flujo post-merge.
- No se modificó `.github/workflows/*`, `package.json`, `scripts/staging-e2e.mjs` ni código de la aplicación; `git status --short` sólo muestra el directorio del Change y `scripts/req-21-pipeline-contract.test.mjs`.
