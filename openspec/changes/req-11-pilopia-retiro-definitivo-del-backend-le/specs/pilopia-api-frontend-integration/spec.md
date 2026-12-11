# Spec Delta

## MODIFIED Requirements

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
