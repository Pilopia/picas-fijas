# Design

## Context

El frontend ya tiene contratos de Pilopia API para sesiones, salas privadas y búsqueda pública, mientras la línea base describe el backend propio como una instancia única en memoria. El retiro afecta documentación, workspace, configuración, fixtures, lockfile y verificaciones; la motivación y el contrato observable están en `proposal.md` y en las dos deltas de `specs/`.

## Goals / Non-Goals

**Goals:**

- Hacer explícita la arquitectura final del frontend sobre Pilopia API y la naturaleza en memoria del backend que se retira.
- Establecer un bloqueo claro por paridad local, especialmente para búsqueda pública.
- Retirar referencias y artefactos exclusivos sólo tras inventario, migración de dependencias y evidencia de build/E2E local.
- Dejar un procedimiento operativo reversible, informativo y seguro respecto de partidas en curso y recursos compartidos.

**Non-Goals:**

- Operar producción, contenedores, proxy, DNS o credenciales.
- Ejecutar migración PostgreSQL, introducir almacenamiento durable o modificar servicios de Pilopia.
- Eliminar `game-core`, `apps/web`, reglas, tests o modalidades.
- Visitar URLs públicas, consultar otros repositorios o borrar recursos compartidos.

## Decisions

### Retiro condicionado por evidencia de contrato

Se usará una puerta de paridad local para decidir si el workspace puede retirarse. Esto evita retirar el backend mientras la búsqueda pública siga sin contrato completo. La alternativa de retirar primero y descubrir incompatibilidades después se descarta porque rompería la continuidad del cliente.

### Inventario por exclusividad y consumidores

Se rastrearán archivos exclusivos del backend y cada consumidor, fixture, script y referencia de build antes de borrar. Las dependencias compartidas se conservarán salvo evidencia de que son exclusivamente legadas. La alternativa de borrar por directorio se descarta porque puede eliminar soporte de `game-core` o frontend.

### Documentación separada de operación

`PRODUCT-BASELINE.md` expresará la arquitectura de producto; `DEPLOYMENT-PF10.md` expresará preparación, rollback y límites. El Apply sólo modificará archivos del repositorio y las verificaciones locales. La alternativa de ejecutar el procedimiento durante el change se descarta por el límite explícito de no despliegue.

### Pruebas locales con mocks y href pasivo

Los contratos externos se simularán con datos sintéticos y servidores/mock locales; Playwright será ejecutado por el executor configurado cuando corresponda. Los enlaces se comprobarán como cadenas `href`, sin abrir destinos. Esto mantiene las pruebas deterministas y evita dependencia de red. No se asignarán checks de navegador asíncronos o viewport a validación humana.

### Rollback sin recursos compartidos

El procedimiento conservará el artefacto anterior y describirá detener el candidato y reactivar la instancia anterior como acción operativa posterior, sin orden de borrar recursos compartidos. Dado que el backend es en memoria, una interrupción de partida se documentará como neutral, no como derrota.

## Risks / Trade-offs

- [Riesgo] Puede quedar una referencia indirecta a `apps/api` en scripts o fixtures → Mitigación: inventario de escritores/consumidores, búsqueda posterior y build limpio antes de retirar.
- [Riesgo] La paridad pública puede no estar demostrada → Mitigación: conservar el backend y marcar el bloqueo, sin forzar el retiro.
- [Riesgo] La documentación de rollback puede confundirse con una orden operativa → Mitigación: separar pasos informativos, límites y exclusión de recursos compartidos de cualquier comando ejecutable.
- [Riesgo] Los E2E podrían usar accidentalmente red externa → Mitigación: mocks sintéticos, endpoints localhost, configuración inyectable y evidencia de ausencia de solicitudes externas.
- [Trade-off] Se mantiene temporalmente código legado si falta paridad → Es preferible a romper búsqueda pública o inventar contratos.

## Migration Plan

1. Confirmar contratos y paridad local de integración privada y búsqueda pública; si falta cualquiera, conservar `apps/api` y detener el retiro.
2. Actualizar la línea base y el procedimiento PF-10, incluyendo rollback, tratamiento neutral de partidas y exclusión de recursos compartidos.
3. Inventariar workspace, Dockerfile, configuración, scripts, fixtures y consumidores; eliminar referencias exclusivas sólo después de migrarlas.
4. Retirar el workspace API y ajustar lockfile/build únicamente cuando el inventario no tenga consumidores pendientes.
5. Ejecutar checks configurados, build y E2E localhost con mocks para las cinco modalidades, además de validar los `href` sin navegación.
6. Ante regresión, restaurar el artefacto anterior del candidato y reintroducir temporalmente el backend legado según el procedimiento documentado; no borrar recursos compartidos ni operar infraestructura desde este change.
