# Evidencia Apply — req-26-pilopia-usar-el-svg-oficial-del-footer-d

## Identidad y alcance

- Repositorio: `Pilopia/picas-fijas`.
- Worktree: `request-26-pilopia-usar-el-svg-oficial-del-footer-d`.
- Base observada antes de Apply: `28269074cb14c81353be0d7eca17611f470a68ea`.
- Workflow: OpenSpec nativo `spec-driven`, Apply.
- No hubo despliegue, fusión, consulta a URLs públicas ni navegación a los destinos institucionales en tiempo de juego.

## Fuente del recurso oficial

- Repositorio del portal: `Pilopia/pilopia.github.io`.
- Commit fijado: `ddaa7e73e893e65a28759b380166adc68dd5b796`.
- Ruta en el commit: `public/assets/brand/pilopia-logo-dark.svg`.
- Blob Git de esa ruta en el commit: `git rev-parse "ddaa7e73e893e65a28759b380166adc68dd5b796:public/assets/brand/pilopia-logo-dark.svg"` → `aadcb04d72b69449660b60fab32ce7e45e5ed8ee`.
- Obtención: `git show ddaa7e73e893e65a28759b380166adc68dd5b796:public/assets/brand/pilopia-logo-dark.svg > apps/web/src/assets/pilopia-logo-dark.svg`, sin normalizar ni reindentar.

## Cambios verificables

- `apps/web/src/assets/pilopia-logo-dark.svg` sustituido por los bytes oficiales (1693 bytes, `viewBox="0 0 204 56"`).
- `apps/web/src/app/app.component.pf03.html`: sólo cambian los atributos intrínsecos del `<img>` del footer, de `width="118" height="34"` a `width="118" height="32"`; `src="assets/pilopia-logo-dark.svg"`, `alt="Pilopia"`, enlaces, textos y orden del resto del footer intactos (`git diff -- apps/web/src/app/app.component.pf03.html`).
- `e2e/req-12-footer.spec.ts`: la comprobación de recurso local fija `viewBox="0 0 204 56"` y el blob Git calculado en el propio test (`sha1("blob " + len + "\0" + datos)`) contra `aadcb04d72b69449660b60fab32ce7e45e5ed8ee`, más `alt="Pilopia"` en la imagen del footer; ninguna aserción previa se relaja (las referencias al SVG anterior `viewBox="0 0 420 112"` y `stroke="#FFF8F4"` se sustituyen por la igualdad de bytes, estrictamente más fuerte).
- `apps/web/test/web.test.mjs` (fixture de unidad que también fijaba los bytes anteriores): pasa a exigir `viewBox="0 0 204 56"`, `aria-label="Pilopia"` y la igualdad del blob Git `aadcb04d72b69449660b60fab32ce7e45e5ed8ee`; se retira `aria-labelledby="pilopia-logo-title pilopia-logo-description"`, que describe el archivo reemplazado. Sin relajación: la igualdad de blob subsume cualquier comprobación de subcadena.
- `apps/web/src/assets/RESOURCE-MANIFEST.json` sigue listando `{"path":"assets/pilopia-logo-dark.svg",...,"consumer":"corporate-footer"}` sin ninguna URL remota (0 coincidencias de `http` en el manifiesto).

## Evidencia determinista

`git hash-object apps/web/src/assets/pilopia-logo-dark.svg`:

`aadcb04d72b69449660b60fab32ce7e45e5ed8ee` (esperado `aadcb04d72b69449660b60fab32ce7e45e5ed8ee`)

SHA-256 del archivo:

`7d6ac51764a3ecdfb4f9da5e9ba8358fc4afac3188f0a770f4bafc91bf8edefc  apps/web/src/assets/pilopia-logo-dark.svg`

Ruta local servida (servidor estático del E2E sobre `apps/web/dist/web/browser`):

- `http://127.0.0.1:4299/assets/pilopia-logo-dark.svg` → `200`, `content-type: image/svg+xml`, y `git hash-object` del cuerpo servido = `aadcb04d72b69449660b60fab32ce7e45e5ed8ee`.
- El build empaqueta el mismo byte: `apps/web/dist/web/browser/assets/pilopia-logo-dark.svg` → `aadcb04d72b69449660b60fab32ce7e45e5ed8ee`.

Comandos ejecutados con salida 0:

- `npm run build --workspace=@picas-fijas/web` — compilación Angular de producción correcta.
- `npm test --workspace=@picas-fijas/web` — 46/46 pruebas de unidad.
- `npx playwright test e2e/req-12-footer.spec.ts` — 8/8 (360×640, 390×844 y 1280×720 en tema claro y oscuro, partida activa y recurso local), sin solicitudes a `pilopia.com` ni `silverman.pro` en tiempo de juego.

## Compuerta sensible a mutación (tarea 3.2)

- Respaldo en directorio temporal único del sistema: `/tmp/req26-mutate.<pid>.XXXXXX/pilopia-logo-dark.svg.bak`.
- Byte alterado: `#D3432B` → `#D3432C` (una sola sustitución); hash observado `288ee20fa94904031eaa395d4ceba4804751929b`.
- `npx playwright test e2e/req-12-footer.spec.ts` → salida 1: falla `el logo corporativo permanece empaquetado como recurso local` (`Expected: "aadcb04d72b69449660b60fab32ce7e45e5ed8ee"`, `Received: "288ee20fa94904031eaa395d4ceba4804751929b"`); los otros 7 casos siguen pasando.
- Respaldo restaurado y directorio temporal eliminado; `git hash-object apps/web/src/assets/pilopia-logo-dark.svg` vuelve a `aadcb04d72b69449660b60fab32ce7e45e5ed8ee`.

## Capturas del footer (paso 4.2)

Generadas por `npx playwright test e2e/req-12-footer.spec.ts` bajo `test-results/` (gitignored, artefactos de ejecución):

- `test-results/req-12-footer-footer-corporativo-light-360x640/footer-light-360x640.png`
- `test-results/req-12-footer-footer-corporativo-light-1280x720/footer-light-1280x720.png`
- `test-results/req-12-footer-footer-corporativo-light-390x844/footer-light-390x844.png`
- `test-results/req-12-footer-footer-corporativo-dark-360x640/footer-dark-360x640.png`
- `test-results/req-12-footer-footer-corporativo-dark-1280x720/footer-dark-1280x720.png`
- `test-results/req-12-footer-footer-corporativo-dark-390x844/footer-dark-390x844.png`

## Revisión de la disposición a 360 y 1280 px (paso 4.3)

Verificación programática sobre las mismas vistas (spec temporal de geometría ejecutada con salida 0 y retirada después de la revisión; las capturas anteriores quedan como registro visual para revisión humana):

- Caja renderizada del `<img>` con proporción `≈ 204/56` (delta < 0,05): sin deformación; `width="118"` + `height:auto` gobiernan el render.
- `<img>` contenido íntegramente dentro de la caja del footer y `documentElement.scrollWidth <= innerWidth`: sin desbordamiento.
- `getBBox()` del SVG importado dentro de `viewBox="0 0 204 56"` (x, y ≥ 0; x+ancho ≤ 204; y+alto ≤ 56): sin recorte.
- Enlaces del footer en el orden contractual `Inicio`, `Colabora con Pilopia`, `Privacidad`, `Términos`, `Desarrollado por Silverio Bernal`, con sus hrefs; textos «Juegos hechos con cariño.» y el copyright con año vigente sin cambios.
- Legibilidad: rellenos `#FFF8F4` del logo sobre fondo de footer `rgb(30, 27, 24)` (contraste alto) y `alt="Pilopia"` presente.

## SHA del commit candidato

Pendiente: el SHA del commit candidato lo establece el coordinador después de Apply; en este paso no existe todavía un commit que certificar. Ninguna evidencia de una versión publicada se usa aquí para satisfacer un criterio específico del candidato.

## Entrega

El Change conserva sus artefactos OpenSpec, la comprobación E2E y esta evidencia local en este worktree. No se abrió ni se fusionó un PR desde Apply; la rama queda preparada para consolidación, Verify y revisión independiente.
