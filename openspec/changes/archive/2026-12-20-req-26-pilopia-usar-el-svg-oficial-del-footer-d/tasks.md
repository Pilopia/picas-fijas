# Tasks

## 1. Recurso oficial

- [x] 1.1 Sustituir `apps/web/src/assets/pilopia-logo-dark.svg` por los bytes exactos del SVG oficial del footer del portal obtenidos del commit fijado `ddaa7e73e893e65a28759b380166adc68dd5b796` (ruta `public/assets/brand/pilopia-logo-dark.svg`), sin normalizar ni reindentar; verificar `git hash-object apps/web/src/assets/pilopia-logo-dark.svg` == `aadcb04d72b69449660b60fab32ce7e45e5ed8ee`.
- [x] 1.2 Verificar que se conservan la ruta local, el `src="assets/pilopia-logo-dark.svg"` y el `alt="Pilopia"` del footer, y que `apps/web/src/assets/RESOURCE-MANIFEST.json` sigue listando el recurso por esa ruta sin ninguna URL remota; comprobación por lectura dirigida del markup del footer y del manifiesto.

## 2. Dimensiones intrínsecas del logo

- [x] 2.1 Ajustar en `apps/web/src/app/app.component.pf03.html` sólo los atributos intrínsecos del `<img>` del footer a `width="118" height="32"` para respetar `viewBox="0 0 204 56"`; verificar con `git diff -- apps/web/src/app/app.component.pf03.html` que no cambian `src`, `alt`, enlaces, textos ni el orden del resto del footer.

## 3. Verificación que fija el SVG anterior

- [x] 3.1 Actualizar `e2e/req-12-footer.spec.ts` para fijar los bytes oficiales en lugar de los anteriores: `viewBox="0 0 204 56"`, blob Git `aadcb04d72b69449660b60fab32ce7e45e5ed8ee` calculado sobre el archivo (`sha1("blob " + len + "\0" + datos)`) y `alt="Pilopia"` en la imagen, manteniendo la comprobación de recurso local; verificar que ninguna aserción se relaja respecto a la versión anterior.
- [x] 3.2 Comprobar la sensibilidad de la compuerta: respaldar el asset en un archivo temporal, alterar un byte, ejecutar `npx playwright test e2e/req-12-footer.spec.ts` y verificar que el test de recurso local falla; restaurar el respaldo y verificar de nuevo `git hash-object apps/web/src/assets/pilopia-logo-dark.svg` == `aadcb04d72b69449660b60fab32ce7e45e5ed8ee`.
- [x] 3.3 Actualizar también `apps/web/test/web.test.mjs`, que fijaba los bytes anteriores (`viewBox="0 0 420 112"`, `stroke="#FFF8F4"` y `aria-labelledby="pilopia-logo-title pilopia-logo-description"`), para fijar los oficiales sin relajar aserciones: `viewBox="0 0 204 56"`, `aria-label="Pilopia"` y blob Git `aadcb04d72b69449660b60fab32ce7e45e5ed8ee`; verificar `npm test --workspace=@picas-fijas/web` con 46/46.

## 4. Validación local con navegador

- [x] 4.1 Ejecutar `npm run build --workspace=@picas-fijas/web` y verificar que el build termina con éxito empaquetando el asset nuevo.
- [x] 4.2 Ejecutar el E2E acotado al Change `npx playwright test e2e/req-12-footer.spec.ts` y verificar que todos los casos pasan en 360×640, 390×844 y 1280×720, con capturas del footer generadas y sin solicitudes a `pilopia.com` ni `silverman.pro` en tiempo de juego.
- [x] 4.3 Revisar las capturas del footer a 360 y 1280 px generadas por el paso 4.2 y verificar que el logo es legible sin recorte, deformación ni desbordamiento, y que enlaces, textos y orden del resto del footer no cambian.
- [x] 4.4 Registrar la evidencia del Change en `evidence/req-26-pilopia-usar-el-svg-oficial-del-footer-d-apply.md` con `git hash-object apps/web/src/assets/pilopia-logo-dark.svg` (esperado `aadcb04d72b69449660b60fab32ce7e45e5ed8ee`), la ruta local servida, las capturas de 360 y 1280 px y el SHA del commit candidato cuando exista; verificar que el archivo de evidencia contiene el hash esperado y las rutas de las capturas.
