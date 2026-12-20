# Proposal

## Why

El footer de Inicio de Picas y Fijas muestra hoy un logo Pilopia cuyos bytes (`6387c7e297e5413a3b96173c49ead00f796fc14d`) no coinciden con el SVG oficial del footer del portal (`aadcb04d72b69449660b60fab32ce7e45e5ed8ee`), fijado al commit `ddaa7e73e893e65a28759b380166adc68dd5b796`; la identidad visible de Pilopia debe ser idéntica a la del portal sin reabrir #12.

## What Changes

- Sustituir `apps/web/src/assets/pilopia-logo-dark.svg` por los bytes exactos del SVG oficial del footer del portal, fijados al commit `ddaa7e73e893e65a28759b380166adc68dd5b796` (blob Git `aadcb04d72b69449660b60fab32ce7e45e5ed8ee`), conservando la ruta local y el `alt="Pilopia"`.
- Ajustar únicamente las dimensiones intrínsecas del `<img>` del footer en `apps/web/src/app/app.component.pf03.html` para respetar `viewBox="0 0 204 56"`, sin tocar `baseHref`, rutas ni el empaquetado de recursos.
- Actualizar las verificaciones que fijan el SVG anterior (`e2e/req-12-footer.spec.ts` y `apps/web/test/web.test.mjs`) para que fijen los bytes oficiales, sin relajar sus aserciones.
- No cambiar reglas, navegación, textos, enlaces, otras vistas o juegos, API, PWA ni workflows; no probar URLs públicas, fusionar ni desplegar.

## Capabilities

### New Capabilities

(ninguna)

### Modified Capabilities

- `corporate-footer-navigation`: el recurso canónico del logo del footer pasa a ser el SVG oficial del portal fijado por commit y blob, con identidad byte a byte verificable desde el repositorio y con la disposición del footer conservada en los viewports contractuales.

## Impact

Área de implementación limitada a `apps/web/src/assets/pilopia-logo-dark.svg`, la etiqueta `<img>` del footer en `apps/web/src/app/app.component.pf03.html`, la aserción equivalente en `e2e/req-12-footer.spec.ts` y el fixture equivalente en `apps/web/test/web.test.mjs`, más la evidencia del Change. `apps/web/src/assets/RESOURCE-MANIFEST.json` y `docs/PRODUCT-BASELINE.md` referencian el recurso por ruta, que no cambia, por lo que no requieren edición. Sin dependencias nuevas, sin cambios de API, persistencia, SEO, PWA, `baseHref` ni rutas; validación con build local del workspace web y E2E de Playwright acotado al spec del footer, con red externa bloqueada durante la verificación.
