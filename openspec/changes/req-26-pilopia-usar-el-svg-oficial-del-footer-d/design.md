# Design

## Context

- El footer se compone en `apps/web/src/app/app.component.pf03.html:340-353` con `<img src="assets/pilopia-logo-dark.svg" alt="Pilopia" width="118" height="34">`; el estilo `apps/web/src/styles.css:92` fija `width:118px; height:auto`, de modo que la altura renderizada la determina la proporción intrínseca del SVG.
- El asset actual, `apps/web/src/assets/pilopia-logo-dark.svg`, tiene blob Git `6387c7e297e5413a3b96173c49ead00f796fc14d`, `viewBox="0 0 420 112"` y está dibujado con trazos `stroke="#FFF8F4"`; no es el logo del footer del portal.
- La fuente canónica es el SVG del footer del portal Pilopia en el commit fijado `ddaa7e73e893e65a28759b380166adc68dd5b796` (ruta `public/assets/brand/pilopia-logo-dark.svg`, blob Git `aadcb04d72b69449660b60fab32ce7e45e5ed8ee`, `viewBox="0 0 204 56"`), enlazado en la solicitud junto a la plantilla del footer (`src/layouts/BaseLayout.astro`).
- Las verificaciones que fijan los bytes anteriores son `e2e/req-12-footer.spec.ts:56-59` (`viewBox="0 0 420 112"` y `stroke="#FFF8F4"`) y el fixture equivalente de `apps/web/test/web.test.mjs` (que además fija `aria-labelledby="pilopia-logo-title pilopia-logo-description"`); el resto del spec ya cubre visibilidad, textos, enlaces, foco, contraste, ausencia de solicitudes externas y capturas en 360/390/1280.
- `apps/web/src/assets/RESOURCE-MANIFEST.json` y `docs/PRODUCT-BASELINE.md` referencian el recurso sólo por ruta (`assets/pilopia-logo-dark.svg`), que no cambia. Ver proposal.md - Why.

## Goals / Non-Goals

**Goals:**

- Que los bytes servidos para `assets/pilopia-logo-dark.svg` sean idénticos al blob oficial `aadcb04d72b69449660b60fab32ce7e45e5ed8ee`, verificable con `git hash-object`.
- Conservar la ruta local, el `alt="Pilopia"`, el markup, los enlaces, los textos y el orden del footer.
- Que el logo se vea legible y sin deformación a 360 px y 1280 px, sin desbordamiento.
- Mantener la verificación existente al menos tan estricta como antes, fijando ahora los bytes oficiales.

**Non-Goals:**

- No reabrir #12: no se tocan composición, estilos, enlaces, textos, fondos ni visibilidad del footer.
- No cambiar `baseHref`, rutas, empaquetado de recursos, manifest, PWA, SEO, API, reglas, navegación ni workflows.
- No usar favicon, logo de cabecera, captura, redibujo ni URL remota en tiempo de juego.
- No probar URLs públicas, fusionar ni desplegar durante el piloto; no añadir tareas de staging/CI (el chequeo `npm run test:e2e:staging` existente no se modifica).

## Decisions

1. **Copia byte a byte con compuerta de hash, sin normalización.** El archivo se obtiene del commit fijado del portal y se escribe tal cual; la aceptación es `git hash-object apps/web/src/assets/pilopia-logo-dark.svg` == `aadcb04d72b69449660b60fab32ce7e45e5ed8ee`. Alternativas descartadas: redibujar o recortar el logo (rompe la identidad byte a byte), servirlo desde el portal (prohibido: carga remota en tiempo de juego), reformatear/indentar el SVG (cambia el blob).
2. **Obtención de la fuente sólo desde el repositorio del portal en el commit fijado** (enlace en la solicitud), p. ej. recuperando ese repositorio y leyendo `git show ddaa7e73e893e65a28759b380166adc68dd5b796:public/assets/brand/pilopia-logo-dark.svg` hacia la ruta local, o descargando el archivo del enlace de la solicitud. No se inventan fuentes alternativas: si la red externa está bloqueada en Apply, la tarea queda bloqueada y se documenta como no evaluada (ver Risks).
3. **Dimensiones intrínsecas `width="118" height="32"` en la etiqueta del footer.** Respeta `viewBox="0 0 204 56"` (118 × 56/204 ≈ 32,4) y coincide con el ancho que ya fija el CSS (`width:118px`), por lo que la altura renderizada sigue gobernada por `height:auto` y la proporción oficial, sin distorsión. Alternativas descartadas: mantener `118×34` (proporción 3,47 frente a 3,64 del oficial: pista intrínseca deformada si el CSS no aplicara), usar `204×56` exacto (cambia el ancho intrínseco previo al CSS y provoca un salto de tamaño), tocar `styles.css` (fuera del alcance: sólo se autorizan dimensiones intrínsecas en el HTML).
4. **Actualizar `e2e/req-12-footer.spec.ts` y `apps/web/test/web.test.mjs` sustituyendo las referencias al SVG anterior por las oficiales, sin relajar aserciones.** La comprobación de recurso local pasa a exigir `viewBox="0 0 204 56"` y la identidad byte a byte calculando el blob Git en el propio test (`sha1("blob " + len + "\0" + datos)`) contra `aadcb04d72b69449660b60fab32ce7e45e5ed8ee`, más `alt="Pilopia"` en la imagen del footer. La identidad de blob es estrictamente más fuerte que cualquier comprobación de subcadena sobre el contenido, de modo que ninguna aserción se relaja; la aserción `stroke="#FFF8F4"` específica del SVG anterior se retira porque describe el archivo que se reemplaza y queda subsumida por la igualdad de bytes. El fixture de `apps/web/test/web.test.mjs` aplica el mismo criterio: `viewBox="0 0 204 56"`, `aria-label="Pilopia"` y la igualdad del blob Git, retirando `aria-labelledby="pilopia-logo-title pilopia-logo-description"` porque describe el archivo que se reemplaza. Alternativa descartada: dejar el test intacto (fallaría y ocultaría la regresión) o borrar las aserciones (relajar).
5. **Sin cambios de manifest, documentación ni CI.** La ruta del recurso no cambia, por lo que `RESOURCE-MANIFEST.json` y `docs/PRODUCT-BASELINE.md` quedan correctos tal como están; el chequeo de staging existente ya cubre el shell y el piloto prohíbe desplegar.

## Risks / Trade-offs

- [Los bytes oficiales no pueden descargarse porque la red externa está bloqueada en Apply] → No sustituir por un redibujo, captura ni aproximación: dejar la tarea bloqueada, registrar el intento y declarar el piloto como no evaluado hasta obtener autorización/fuente accesible.
- [El SVG oficial trae elementos o proporciones distintos y altera la caja del footer] → Sólo se ajustan las dimensiones intrínsecas autorizadas; se verifica con el E2E acotado y la revisión de capturas a 360 y 1280 px, sin tocar estilos.
- [Redondeo de `height="32"` frente a 32,4 px reales] → Diferencia subpíxel; `height:auto` + `viewBox` gobiernan el render, y el escenario de disposición del delta exige ausencia de recorte o desbordamiento.
- [Al actualizar el test se debilitara sin querer la verificación] → La compuerta es la igualdad del blob Git esperado; se revisa que el test siga fallando si el asset se toca (comprobación de mutación durante Verify).
- [Confusión con evidencias históricas de #12 que registran el hash anterior] → No se editan archivos de evidencia archivados; la evidencia nueva se registra en un archivo de evidencia propio de este Change.

## Migration Plan

Cambio de un solo asset sin datos ni estados: sustituir el archivo, ajustar dos atributos intrínsecos y actualizar una aserción de test. Despliegue posterior al piloto mediante el flujo normal de PR; reversión = restaurar el asset anterior, los atributos `118×34` y la aserción previa, en una sola revisión.

## Open Questions

- Si el SVG oficial incluye atributos intrínsecos propios (`width`/`height`), prevalece el `viewBox="0 0 204 56"` y el CSS `width:118px; height:auto`; se confirma al inspeccionar el archivo en Apply sin cambiar alcance, specs ni desglose de tareas.
