# pilopia-api-frontend-integration Specification

## Purpose

Define el contrato observable del cliente Angular autónomo que integra Pilopia API con sesión invitada, salas privadas, búsqueda pública y recuperación segura, manteniendo el juego local y una verificación reproducible con mocks sintéticos.

## Requirements

### Requirement: Configuración objetivo del cliente y continuidad local

El cliente SHALL usar `https://api.pilopia.com` para REST y `wss://api.pilopia.com` para WebSocket en producción, con configuración de prueba inyectable. SHALL conservar `game-core`, las modalidades y la PWA, no usar el puerto `8100` ni rutas antiguas, y continuar partidas locales sin fingir éxito online cuando la API no esté disponible. La arquitectura objetivo SHALL quedar registrada en `docs/PRODUCT-BASELINE.md` como frontend autónomo sobre API común, sin depender del workspace `apps/api`.

#### Scenario: Build de producción sin rutas antiguas
- **WHEN** se inspecciona la configuración compilada de producción
- **THEN** sólo contiene `api.pilopia.com` para REST/WSS, no contiene el puerto `8100` ni endpoints del backend propio, y conserva la base de la PWA

#### Scenario: API no disponible durante juego local
- **WHEN** la API no responde y el usuario inicia una partida individual o contra la máquina
- **THEN** la partida continúa localmente y la interfaz no muestra una operación online exitosa

#### Scenario: Pruebas aisladas de red
- **WHEN** se ejecutan los checks del cliente
- **THEN** usan únicamente mocks locales y datos sintéticos, sin solicitudes a la API pública, DNS, otros repositorios, Stitch/MCP ni despliegues

#### Scenario: Cliente compilado sin workspace legado
- **WHEN** se compila y verifica el cliente después de retirar sus dependencias de `apps/api`
- **THEN** el build no requiere ese workspace y conserva los contratos de Pilopia y las modalidades locales

### Requirement: Sesión invitada y ticket WebSocket

El cliente SHALL solicitar `POST /api/v1/auth/guest` con `turnstileToken` opcional y conservar `accessToken`, `expiresIn`, `guest` y `sessionId`. SHALL enviar bearer en REST y solicitar `POST /api/v1/auth/ws-ticket` con `resource` para obtener `ticket`, `expiresIn` y `resource`.

#### Scenario: Alta de invitado
- **WHEN** un cliente sin cuenta solicita una sesión con o sin `turnstileToken`
- **THEN** procesa los cuatro campos de sesión y usa el `accessToken` como bearer en las llamadas REST posteriores

#### Scenario: Ticket para recurso de sala
- **WHEN** el cliente necesita abrir el WebSocket de una sala
- **THEN** solicita un ticket para ese `resource` y usa únicamente el ticket y recurso recibidos para esa sala

### Requirement: Salas privadas y privacidad de snapshots

El cliente SHALL crear salas con `POST /api/v1/games/picas-fijas/rooms`, unir con `POST /rooms/{roomCode}/join`, consultar `GET /rooms/{roomCode}/snapshot` y abrir `WS /rooms/{roomCode}/ws`. SHALL procesar `OnlineResponse` con `protocolVersion`, `commandId`, `accepted`, `stateVersion`, `snapshot`, y los campos opcionales `credential` o `error`; conservar la configuración y usar la credencial `x-picas-fijas-credential` o el payload REST conforme al contrato. Un snapshot privado SHALL incluir sólo los intentos propios.

#### Scenario: Crear o unir sala privada
- **WHEN** un invitado crea una sala `duel` o `race` con `config` y `secret` opcional, o se une con `commandId`, `config` y `secret` opcionales
- **THEN** procesa la respuesta versionada, conserva la configuración y no expone el secreto del rival

#### Scenario: Snapshot privado filtrado
- **WHEN** el cliente autorizado solicita el snapshot de una sala
- **THEN** recibe `room`, `participant` y `cycle` con únicamente sus propios intentos

#### Scenario: WebSocket privado
- **WHEN** abre el WebSocket con ticket y credencial de una sala
- **THEN** ambos se envían para el recurso correspondiente y nunca se cruzan con los de otra sala

### Requirement: Reconexión, monotonicidad e idempotencia privada

El cliente SHALL pedir un ticket nuevo al reconectar, conservar estado y credencial válidos y aplicar snapshots sólo cuando `stateVersion` sea monotónica. SHALL enviar comandos con `protocolVersion: v1`, `commandId`, `type`, `payload` y campos opcionales `idempotencyKey` y `stateVersion`; los reintentos SHALL conservar `commandId` y no duplicar intentos. Una versión incorrecta no SHALL alterar las reglas.

#### Scenario: Reconexión de sala
- **WHEN** se pierde y recupera el socket de una sala
- **THEN** solicita un ticket nuevo, conserva la credencial propia y aplica sólo el snapshot más reciente por `stateVersion`

#### Scenario: Reintento de comando
- **WHEN** se reintenta un comando conservando `commandId`
- **THEN** la respuesta no duplica el intento, el cliente actualiza `stateVersion` desde el servidor y una versión inválida no muta las reglas

### Requirement: Búsqueda pública y contratos de reserva/oferta

El cliente SHALL integrar `/api/v1/games/picas-fijas/public`: `GET /rooms`, `POST /reservations`, `GET/DELETE /reservations/{id}`, `GET /offers/{id}`, y `POST /offers/{id}/accept|decline|enter`. SHALL representar reservas `queued` con `id`, `mode`, `rules` y `state`, reglas con longitud 3–6, `repeats`, `maxAttempts` y `timeSeconds`, y ofertas con `id`, `state`, `deadline`, `humanRoomId` opcional, marcas de aceptación/entrada, `createdAt` en epoch ms UTC y respuestas contractuales 200/201.

#### Scenario: Reserva compatible
- **WHEN** se crea una búsqueda pública de modalidad `duel` o `race`
- **THEN** envía sólo la mutación con body de reglas válido, procesa `201` con `reservation` y `offer` opcional, y conserva timestamps UTC en epoch ms

#### Scenario: Oferta y entrada
- **WHEN** se consulta, acepta, rechaza o entra en una oferta
- **THEN** procesa la respuesta `offer` correspondiente; `enter` procesa además `roomCode`, `credential` y `snapshot` opcionales

### Requirement: Idempotencia, sondeo y transición pública neutral

Cada mutación pública SHALL generar una única `Idempotency-Key` UUID v4 y reutilizarla para un reintento idéntico. El cliente SHALL sondear reserva u oferta cada segundo durante el lease de 60 segundos. La oferta bilateral SHALL durar 20 segundos; la máquina SHALL continuar tras aceptación unilateral, rechazo, expiración, cancelación o `409 OFFER_EXPIRED`, y sólo SHALL cerrarse neutralmente cuando ambos participantes hayan entrado y el estado sea `entered_human`.

#### Scenario: Respuesta perdida de enter
- **WHEN** se pierde la respuesta de `enter` y se reintenta dentro de 60 segundos
- **THEN** reutiliza la misma clave y acepta sólo la credencial original si sigue vigente; ante `403` termina sin inventar identidad

#### Scenario: Primera y segunda aceptación
- **WHEN** llega una aceptación unilateral o la segunda aceptación
- **THEN** la máquina continúa en el primer caso; en el segundo se abre el plazo de `enter` sin cerrar aún la partida contra la máquina

#### Scenario: Entrada humana confirmada
- **WHEN** ambos participantes entran y el servidor confirma `entered_human`
- **THEN** se inicia la sala humana, el bot se cierra neutralmente sin derrota y se ejecutan las transiciones `ready` y `secret` de la sala existente

### Requirement: Errores de acceso y recuperación sin suplantación

Ante `403` en operaciones privadas o públicas, el cliente SHALL limpiar el acceso afectado, no fingir éxito y no crear una identidad nueva. Ante expiración, rechazo, cancelación o timeout SHALL conservar sólo el estado válido y permitir que el otro participante continúe en `queued` cuando el contrato lo indique.

#### Scenario: Acceso prohibido
- **WHEN** una operación devuelve `403`
- **THEN** se limpia el acceso correspondiente, no se presenta resultado exitoso y no se inventan credenciales ni sesiones

#### Scenario: Oferta terminal
- **WHEN** una oferta se rechaza, expira, cancela o devuelve `409 OFFER_EXPIRED`
- **THEN** no se reutiliza la oferta, la máquina continúa y no se registra una victoria humana ficticia

### Requirement: Compatibilidad funcional y documentación de entrega

El cliente SHALL preservar partida individual clásica, duelo y carrera contra la máquina, duelo y carrera humanos, cero inicial, reglas de picas/fijas, reconexión, privacidad, PWA y ausencia de cuenta. SHALL excluir chat, perfiles, ranking y telemetría nueva. La entrega SHALL incluir estos artefactos OpenSpec, Gherkin, pruebas automatizadas locales sintéticas y un PR sólo de este repositorio, con evidencia E2E en localhost y sin depender de `apps/api`.

#### Scenario: Modos existentes conservados
- **WHEN** se ejecuta cualquier modalidad existente con API disponible o caída
- **THEN** conserva sus reglas y comportamiento local, y distingue salas privadas de búsqueda pública

#### Scenario: Funcionalidades excluidas
- **WHEN** se inspecciona el alcance de la integración
- **THEN** no aparecen cuentas obligatorias, chat, perfiles, ranking ni telemetría nueva

#### Scenario: Verificación sin backend propio
- **WHEN** se ejecutan build y E2E del cliente con mocks sintéticos y sin `apps/api`
- **THEN** las cinco modalidades alcanzadas por el cliente se verifican en localhost y la evidencia no incluye llamadas a infraestructura externa
