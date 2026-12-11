# Proposal

## Why

La migración del cliente a Pilopia API y la paridad local de las modalidades online permiten retirar de forma trazable la arquitectura del backend propio que ya no debe presentarse como parte del producto. Hace falta cerrar la documentación, el inventario y el procedimiento de retiro sin ejecutar operaciones reales ni eliminar `game-core` o frontend antes de demostrar la paridad contractual, incluida la búsqueda pública.

## What Changes

- Actualizar `docs/PRODUCT-BASELINE.md` para describir el frontend autónomo integrado con Pilopia API y retirar la arquitectura del backend propio del repositorio.
- Actualizar `docs/DEPLOYMENT-PF10.md` con el procedimiento documental de retiro de `apps/api`, contenedor, proxy y credenciales, incluyendo rollback, partidas en curso y exclusión explícita de recursos compartidos; el procedimiento no opera infraestructura real.
- Tratar la paridad local de integración privada y búsqueda pública como prerrequisito verificable antes de retirar el workspace API.
- Inventariar `apps/api`, `Dockerfile`, configuraciones y scripts exclusivos, y eliminar sus dependencias de cliente, fixtures antiguos, referencias de build y entradas del lockfile sólo como trabajo posterior de Apply dentro del alcance aprobado.
- Mantener `game-core`, `apps/web`, reglas, tests y las cinco modalidades; verificar con mocks sintéticos y E2E localhost que individual, duelo/carrera máquina y duelo/carrera humana funcionan sin `apps/api`.
- Conservar el backend legado mientras falte el contrato o la paridad de búsqueda pública.
- **BREAKING** Retirar el workspace y las rutas de ejecución del backend legado cuando se cumplan los prerrequisitos, sin inventar una migración PostgreSQL: la línea base lo define como instancia única en memoria.

## Capabilities

### New Capabilities

- `legacy-backend-retirement`: Prerrequisitos, inventario, documentación del procedimiento, retiro seguro del workspace legado y evidencia local sin operación de servidores ni borrado de recursos compartidos.

### Modified Capabilities

- `pilopia-api-frontend-integration`: El cliente y su verificación deben quedar completamente desacoplados de `apps/api`, conservando contratos Pilopia, modalidades locales, mocks sintéticos y enlaces validados sólo como valores `href`.

## Impact

- Documentación: `docs/PRODUCT-BASELINE.md` y `docs/DEPLOYMENT-PF10.md`.
- Monorepo: `apps/api`, `apps/web`, `packages/game-core`, fixtures, scripts, configuraciones de despliegue, lockfile y build, condicionados a la evidencia de paridad.
- Contratos y pruebas: integración Pilopia API, búsqueda pública, partidas privadas, modalidades locales y E2E Playwright en localhost; no se realizarán solicitudes a URLs públicas, DNS, otros repositorios, servidores, Drive ni despliegues.
- Operación: sólo se documentan rollback y exclusión de recursos compartidos; no se detienen contenedores, no se modifican proxy/DNS/credenciales y no se borran recursos.
