# Design

## Context

El cliente existente mezcla la lógica de juego local con un cliente online y configuración de runtime. La línea base exige PWA y juego local autónomo, mientras que las capacidades archivadas ya definen privacidad, serialización, TTL, idempotencia y transiciones de salas. Este diseño conecta esos contratos con Pilopia API sin introducir un backend paralelo en este repositorio. La motivación está en `proposal.md` y el comportamiento obligatorio en `specs/pilopia-api-frontend-integration/spec.md`.

## Goals / Non-Goals

**Goals:**

- Centralizar REST, WebSocket, bearer, ticket y credenciales privadas en un adaptador de transporte testeable.
- Separar sesión invitada global de credenciales y estado por sala para impedir cruces durante reconexión o búsqueda paralela.
- Hacer monotónica la recuperación por `stateVersion` y estable la idempotencia de mutaciones públicas y comandos privados.
- Permitir que el juego local no dependa de red y que todos los checks de navegador usen un servidor/mock local sintético.
- Retirar configuración y callers del backend propio que queden sustituidos, con búsqueda y prueba posterior de ausencia.

**Non-Goals:**

- Implementar o modificar el backend de Pilopia, DNS, despliegue, Stitch/MCP u otros repositorios.
- Cambiar `game-core`, reglas de picas/fijas, modalidades, PWA, diseño visual aprobado o añadir cuentas, chat, perfiles, ranking o telemetría.
- Convertir el cliente en autoridad de juego: la API conserva la autoridad online y el cliente sólo proyecta respuestas válidas.

## Decisions

### Adaptador de transporte único

Se usará una frontera de cliente con funciones para sesión invitada, REST autenticado, ticket WebSocket y conexión de sala. `runtime-config.js` resolverá la URL pública de producción y permitirá inyección explícita de URLs de prueba. Los componentes no construirán URLs ni encabezados por su cuenta.

Alternativas rechazadas: conservar llamadas directas dispersas, porque permitiría rutas antiguas y bearer inconsistentes; añadir un segundo backend local, porque duplicaría autoridad y violaría la arquitectura objetivo.

### Estado y privacidad por contexto

La sesión invitada conservará token, expiración e identidad; cada sala conservará su `roomCode`, credential, resource, ticket, último snapshot y `stateVersion`. El selector de contexto validará que credential y ticket pertenecen al mismo `roomCode`. La proyección UI descartará snapshots viejos, payloads con secreto rival y respuestas de una sala no activa.

Alternativa rechazada: un único credential global, porque una reconexión o búsqueda concurrente podría cruzar identidades.

### Mutaciones repetibles

Los `commandId` privados y `Idempotency-Key` públicos se generarán en el borde de la operación, se persistirán durante el intento y se reutilizarán sólo para el reintento idéntico. El sondeo será un temporizador de un segundo cancelable por estado terminal; el cliente no prolongará artificialmente un lease vencido.

Alternativa rechazada: generar una clave por HTTP retry, porque produciría reservas o entradas duplicadas; reintentos ilimitados, porque ocultarían expiraciones y errores terminales.

### Errores y offline

`403` limpiará sólo el contexto autorizado afectado y terminará esa operación. `409 OFFER_EXPIRED`, expiración y rechazo volverán al estado neutral indicado por el contrato. Errores de red no cambiarán el estado local ni crearán éxito; la capa de juego seguirá operando con `game-core` en modos locales.

### Verificación local

Se crearán fixtures y un mock local que reproduzca respuestas, reintentos, snapshots fuera de orden, pérdida de respuesta, 403, expiración y concurrencia sin red pública. Los checks `npm test`, `npm run build` y Playwright serán ejecutados en Apply/Verify por el executor configurado. Los escenarios de navegador tendrán evidencia observable; no se asignarán navegación o concurrencia a validación humana.

### Retirada y documentación

Antes de cambiar callers se hará inventario de URLs, puertos, headers y módulos del backend propio. Tras migrar, se retirarán sólo referencias demostrablemente sustituidas, se actualizará `docs/PRODUCT-BASELINE.md` y se repetirán checks de build, grep de rutas prohibidas y E2E local. El rollback será revertir el candidato del frontend y restaurar la configuración anterior sólo como operación de despliegue; no se mantendrá una ruta antigua activa en el candidato aprobado.

## Risks / Trade-offs

- [Contrato Pilopia cambia fuera del repositorio] → Encapsular parsing estricto, fixtures versionados y errores observables; cualquier cambio de contrato requiere actualizar OpenSpec antes de implementar.
- [Carreras entre sondeo, WebSocket y reconexión] → Asociar cada respuesta a contexto, aplicar `stateVersion` monotónica y cancelar timers al alcanzar estado terminal.
- [Fuga de credential o secreto en logs/UI] → Sanitizar fixtures y errores, no registrar tokens, no incluir secretos rivales en modelos de vista y probar explícitamente payloads filtrados.
- [La API pública no está disponible durante desarrollo] → Ejecutar sólo mocks locales sintéticos; no declarar éxito online ni bloquear la continuidad offline.
- [Retirada incompleta de rutas heredadas] → Añadir check determinista de build y búsqueda de `8100`/rutas antiguas, además de una prueba funcional que recorra la configuración inyectada.
