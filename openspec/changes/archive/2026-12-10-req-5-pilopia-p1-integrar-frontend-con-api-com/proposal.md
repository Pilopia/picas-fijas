# Proposal

## Why

El cliente Angular todavía debe integrarse con la API común de Pilopia sin arrastrar el backend propio ni romper el juego local, la PWA o las modalidades existentes. Este cambio establece una frontera única de configuración, sesión invitada y contratos REST/WebSocket para que el frontend pueda usar salas privadas y búsqueda pública con recuperación segura, pruebas locales sintéticas y sin cuentas.

## What Changes

- Migrar `online-client.ts`, `app.component.ts` y `runtime-config.js` del cliente a Pilopia API, manteniendo `game-core`, las modalidades y la PWA.
- Configurar producción exclusivamente con `https://api.pilopia.com` y `wss://api.pilopia.com`; mantener endpoints de prueba inyectables mediante mocks locales, sin puerto `8100` ni rutas antiguas.
- Implementar sesión invitada, bearer REST, tickets WebSocket, credenciales privadas por sala, reconexión y aplicación monotónica de snapshots.
- Integrar creación, unión, snapshot y comandos idempotentes de salas privadas con las respuestas `OnlineResponse` y las reglas de privacidad existentes.
- Integrar listado, reserva, sondeo, cancelación, ofertas, aceptación, rechazo y entrada de salas públicas con `Idempotency-Key` UUID v4, FIFO exacto, leases y transiciones neutrales desde la máquina.
- Tratar `403`, expiraciones, timeouts y respuestas perdidas como estados recuperables o terminales según el contrato, sin inventar identidades ni éxitos.
- Actualizar `docs/PRODUCT-BASELINE.md` para registrar el frontend autónomo y la API común como arquitectura objetivo de la configuración migrada.
- Añadir pruebas automatizadas locales con datos sintéticos y checks Playwright ejecutables por el executor configurado; no consultar servicios públicos, Stitch/MCP, otros repositorios, DNS ni desplegar.
- Retirar referencias vinculantes al backend propio y rutas sustituidas dentro del alcance de la migración, conservando el funcionamiento offline cuando la API no esté disponible.

## Capabilities

### New Capabilities

- `pilopia-api-frontend-integration`: Integración del cliente Angular autónomo con sesión invitada, contratos REST/WebSocket privados y públicos, recuperación, configuración de producción y verificación local sintética.

### Modified Capabilities

- Ninguna. Las capacidades existentes de juego, salas y búsqueda siguen siendo contratos de dominio; este cambio añade el adaptador de frontend y su configuración, sin redefinir sus reglas autoritativas.

## Impact

- Afecta al cliente Angular, `online-client.ts`, `app.component.ts`, `runtime-config.js`, configuración de build y documentación de arquitectura.
- Consume los contratos existentes de `authoritative-private-online-play`, `online-room-interfaces`, `public-human-matching`, `frontend-static-publication-validation`, `audiovisual-accessibility-and-offline-pwa` y `visual-system-and-evidence`.
- Añade mocks locales, fixtures sintéticos, pruebas unitarias/integración y escenarios Playwright para REST, WebSocket, reconexión, privacidad, idempotencia y recuperación pública.
- No cambia el motor compartido, los modos de juego, los recursos visuales locales, la PWA offline ni el backend de este repositorio; la implementación del frontend no debe realizar solicitudes a la API pública durante las pruebas.
