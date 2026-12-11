# Tasks

## 1. Inventario y frontera de configuración

- [x] 1.1 Inventariar callers, URLs, puertos, headers y rutas antiguas de `online-client.ts`, `app.component.ts`, `runtime-config.js` y build; verificar el inventario como artefacto de trabajo y confirmar que el alcance no incluye backend ni otros repositorios.
- [x] 1.2 Implementar la resolución única de URLs REST/WSS, producción `api.pilopia.com` y configuración inyectable de pruebas; verificar con un test de configuración que no aparecen `8100` ni rutas heredadas en el build.
- [x] 1.3 Actualizar `docs/PRODUCT-BASELINE.md` con frontend autónomo y API común, y retirar referencias sustituidas; verificar con revisión de diff y búsqueda determinista de referencias antiguas.

## 2. Transporte, sesión invitada y privacidad

- [x] 2.1 Implementar el adaptador REST autenticado para guest, bearer, errores y expiración; verificar `accessToken`, `expiresIn`, `guest` y `sessionId` con mocks locales sintéticos.
- [x] 2.2 Implementar solicitud de tickets WebSocket y contexto por sala para ticket, resource y credential; verificar que una credencial o ticket de otra sala se rechaza sin mutar estado.
- [x] 2.3 Implementar creación, unión y snapshot privado con `OnlineResponse`, filtrado de intentos y configuración; verificar secretos ausentes del rival y headers/payload conforme al contrato.
- [x] 2.4 Implementar comandos privados versionados, reintento por `commandId`, actualización monotónica de `stateVersion` y reconexión con ticket nuevo; verificar duplicados, versiones incorrectas y snapshots fuera de orden.

## 3. Búsqueda pública y recuperación

- [x] 3.1 Implementar modelos y clientes para rooms, reservations y offers, incluidos timestamps, estados, reglas, marcas accepted/entered y respuestas 200/201; verificar contratos con fixtures sintéticos.
- [x] 3.2 Implementar `Idempotency-Key` UUID v4 estable por mutación, sondeo cada segundo y cancelación por estado terminal; verificar retry idéntico, lease de 60 segundos y no duplicación.
- [x] 3.3 Implementar aceptación bilateral, segundo plazo de enter y transición neutral desde la máquina; verificar unilateral, rechazo, expiración, cancelación, `409 OFFER_EXPIRED`, primer enter y `entered_human`.
- [x] 3.4 Implementar tratamiento de `403`, respuesta perdida de enter, credenciales expiradas y reinicio simulado; verificar que no se inventa identidad ni éxito y que el otro participante puede continuar en queued.

## 4. Integración con juego local y UI

- [x] 4.1 Conectar el adaptador con `app.component.ts` y las pantallas/estados existentes sin modificar `game-core`, modalidades ni PWA; verificar que individual, duelo máquina y carrera máquina continúan sin red.
- [x] 4.2 Mantener estados de carga, reconexión, error, oferta y resultado accesibles sin revelar secretos; verificar teclado, tema, controles visibles e historial interno en los viewports contractuales mediante Playwright local.
- [x] 4.3 Eliminar callers y configuración del transporte antiguo sólo después de migrarlos; verificar ausencia de rutas duplicadas y que build de producción usa exclusivamente la configuración objetivo.

## 5. Pruebas y evidencia de entrega

- [x] 5.1 Añadir mocks locales, fixtures sintéticos y pruebas unitarias/integración para sesión, salas privadas, snapshots, idempotencia, 403 y recuperación pública; verificar con `npm test` sin tráfico externo.
- [x] 5.2 Añadir checks Playwright para navegador real con resultados observables de configuración, offline, reconexión, privacidad y búsqueda pública; verificar con `npm run e2e` usando sólo mocks locales y guardar evidencia reproducible versionada.
- [x] 5.3 Ejecutar `npm run build` y el check configurado de CI; verificar que el artefacto no contiene `8100`, rutas antiguas, secretos ni URLs externas distintas de Pilopia API.
- [x] 5.4 Revisar la matriz Gherkin contra cada Requirement y preparar el PR exclusivamente de este repositorio; verificar diff limitado al Change, OpenSpec completo y evidencia local adjunta.
