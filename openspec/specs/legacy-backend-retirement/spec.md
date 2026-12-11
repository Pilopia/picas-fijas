# legacy-backend-retirement Specification

## Purpose

Define las condiciones verificables para retirar documental y posteriormente de forma segura el backend legado, preservando el cliente migrado, sus modalidades y los recursos compartidos sin operar infraestructura real.

## Requirements

### Requirement: Prerrequisito de paridad antes del retiro

El retiro SHALL permanecer condicionado a evidencia local de paridad para integración privada y búsqueda pública, incluyendo sus contratos, mocks sintéticos y flujos de cliente. Mientras falte el contrato o la paridad de búsqueda pública, el backend legado SHALL conservarse.

#### Scenario: Búsqueda pública sin contrato completo
- **WHEN** se evalúa el retiro y la búsqueda pública aún carece de contrato o paridad verificable
- **THEN** se conserva el backend legado y el cambio no ordena retirar `apps/api`

#### Scenario: Paridad local disponible
- **WHEN** los contratos privados y públicos están cubiertos por verificaciones locales reproducibles
- **THEN** el plan puede avanzar al inventario y al retiro condicionado sin contactar servicios públicos

### Requirement: Inventario acotado de elementos legados

El cambio SHALL identificar `apps/api`, su `Dockerfile`, configuraciones de despliegue, scripts, fixtures y dependencias exclusivas como elementos legados, sin ampliar el alcance a `apps/web`, `packages/game-core`, reglas o tests que no sean dependencias antiguas del backend.

#### Scenario: Inventario del repositorio
- **WHEN** se prepara el inventario de retiro
- **THEN** se listan los elementos exclusivos del backend y sus consumidores o escritores, y se mantienen fuera del inventario de borrado `game-core`, frontend, reglas y tests vigentes

### Requirement: Retiro seguro del workspace API

El workspace API SHALL retirarse sólo después de eliminar sus dependencias de cliente y fixtures antiguos, ajustar lockfile y build, y demostrar que el cliente compila y conserva las modalidades. El retiro SHALL preservar la historia del repositorio y no SHALL introducir una migración PostgreSQL del backend legado, que es en memoria.

#### Scenario: Dependencia antigua todavía presente
- **WHEN** una dependencia de cliente, fixture o referencia de build todavía requiere `apps/api`
- **THEN** no se retira el workspace y se registra el bloqueo concreto

#### Scenario: Retiro con dependencias resueltas
- **WHEN** no quedan consumidores autorizados y el build sin `apps/api` pasa con las verificaciones locales
- **THEN** se puede retirar el workspace, sus configuraciones exclusivas y entradas de lockfile dentro del mismo change sin eliminar modalidades

### Requirement: Procedimiento operativo documentado sin ejecución

La documentación SHALL describir el tratamiento neutral de partidas en curso, retiro de contenedor, proxy y credenciales, rollback mediante el artefacto anterior y exclusión de recursos compartidos. El procedimiento SHALL ser informativo: no SHALL operar servidores, despliegues, DNS, proxy, credenciales ni borrar recursos compartidos.

#### Scenario: Revisión del procedimiento
- **WHEN** se revisa el procedimiento documentado
- **THEN** contiene pasos de rollback, tratamiento de partidas en curso y una prohibición explícita de borrar recursos compartidos

#### Scenario: Entrega local del change
- **WHEN** se ejecutan las verificaciones del change
- **THEN** sólo se usan datos sintéticos, mocks y E2E en localhost, sin URLs públicas, otros repositorios, Drive, servidores, DNS ni despliegue

### Requirement: Conservación de modalidades y navegación segura

El cliente sin `apps/api` SHALL conservar individual, duelo/carrera contra la máquina y duelo/carrera humana mediante contratos locales simulados. Las verificaciones de navegación SHALL comparar valores `href` sin abrir sus destinos.

#### Scenario: Modalidades sin backend legado
- **WHEN** el cliente compilado sin `apps/api` ejecuta las modalidades con mocks locales
- **THEN** individual, duelo/carrera máquina y duelo/carrera humana completan sus flujos contractuales sin eliminar `game-core` ni frontend

#### Scenario: Enlace de navegación
- **WHEN** se valida un enlace del cliente durante las pruebas
- **THEN** se comprueba su valor de `href` sin realizar navegación hacia el destino
