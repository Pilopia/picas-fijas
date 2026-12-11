# Tasks

## 1. Recurso y contrato local

- [ ] 1.1 Añadir `apps/web/src/assets/pilopia-logo-dark.svg` con el contenido canónico exacto de la solicitud y verificar byte a byte su `viewBox`, colores, atributos y texto accesible.
- [ ] 1.2 Registrar el recurso y el alcance UX/footer en la sección local autorizada de `docs/PRODUCT-BASELINE.md` y, si corresponde al manifiesto existente, en `apps/web/src/assets/RESOURCE-MANIFEST.json`; verificar que no se añadan URLs remotas ni dependencias runtime.

## 2. Shell corporativo

- [ ] 2.1 Implementar en `apps/web/src/app/app.component.ts` la composición del footer sólo para Inicio, menú y resultados cuando corresponda, excluyendo partidas activas; verificar que las cinco modalidades, accesos secundarios y flujo de juego existentes permanezcan disponibles.
- [ ] 2.2 Añadir los estilos del cliente para fondo `#1E1B18`, texto `#FFF8F4`, layout responsive, foco visible, contraste y año actual automático; verificar los tres viewports contractuales en tema claro y oscuro sin scroll general de partida.
- [ ] 2.3 Exponer los cinco enlaces con sus href exactos como anchors normales, sin navegación automática, prefetch, iframe, solicitudes API ni cargas de recursos externos; verificar hrefs y ausencia de requests externos en Playwright.
- [ ] 2.4 Sustituir referencias visibles y metadatos históricos de Beastie Studio por Pilopia, conservando claves de almacenamiento, paquetes, rutas de recursos y cualquier identificador histórico cuya modificación afecte compatibilidad; verificar SEO, PWA y rutas existentes.

## 3. Validación automatizada local

- [ ] 3.1 Crear o ampliar checks Playwright del executor configurado para presencia del footer, textos, logo local, hrefs, foco, contraste y adaptación en 360×640, 390×844 y 1280×720; verificar que se generen capturas y reporte reproducibles sin navegación externa.
- [ ] 3.2 Verificar una partida activa móvil y escritorio con progreso local representativo; comprobar controles visibles, ausencia de scroll general, ausencia de overlay/call-to-action y conservación de reglas/progreso.
- [ ] 3.3 Ejecutar los checks declarados `npm test`, `npm run build` y `npm run e2e` (o `npm run check` como agregador del proyecto), y conservar el resultado observable junto con la evidencia UI del Change.

## 4. Retiro seguro y entrega

- [ ] 4.1 Auditar referencias sustituidas para confirmar que sólo se retiró la marca visible/metadatos obsoletos y que no quedaron dos footers ni una ruta alternativa; verificar con búsqueda dirigida y pruebas posteriores al retiro.
- [ ] 4.2 Preparar la entrega del Change con OpenSpec, Gherkin, evidencia local y PR del repositorio, sin despliegue, consultas externas ni cambios fuera del alcance aprobado.
