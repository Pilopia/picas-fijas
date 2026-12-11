# Tasks

## 1. Prerrequisitos y documentación

- [x] 1.1 Verificar en mocks locales los contratos de integración privada y búsqueda pública, incluyendo reserva, oferta, entrada, reconexión e idempotencia; completar la tarea sólo con evidencia reproducible y conservar `apps/api` si falta cualquier contrato.
- [x] 1.2 Actualizar `docs/PRODUCT-BASELINE.md` para declarar el frontend autónomo sobre Pilopia API, eliminar la arquitectura propia como destino del producto y conservar explícitamente game-core, las cinco modalidades y el backend legado en memoria como condición histórica; verificar mediante revisión de texto y enlaces internos como valores.
- [x] 1.3 Actualizar `docs/DEPLOYMENT-PF10.md` con tratamiento neutral de partidas en curso, retiro documental de contenedor/proxy/credenciales, rollback y exclusión de recursos compartidos; verificar que no contenga instrucciones ejecutadas desde este change ni orden de borrado.

## 2. Inventario y desacoplamiento

- [x] 2.1 Inventariar `apps/api`, `Dockerfile`, configuraciones, scripts, fixtures, dependencias y consumidores exclusivos, distinguiendo archivos compartidos de artefactos legados; verificar el inventario con búsqueda acotada del repositorio y registrar bloqueos concretos.
- [x] 2.2 Eliminar o migrar las dependencias de `apps/web` y `packages/game-core` que requieran `apps/api`, junto con fixtures antiguos y referencias de build; verificar que `game-core`, frontend, reglas y tests vigentes sigan presentes.
- [x] 2.3 Ajustar manifests, lockfile y configuración de build para que el cliente no requiera el workspace API; verificar que no queden imports, scripts ni endpoints del backend propio en el grafo compilado.

## 3. Retiro condicionado

- [x] 3.1 Retirar el workspace API y sus configuraciones exclusivamente legadas sólo si el inventario no tiene consumidores pendientes y la paridad pública está demostrada; verificar que el diff no elimine modalidades, game-core, frontend ni recursos compartidos.
- [x] 3.2 Mantener explícito en documentación y código de entrega que no existe migración PostgreSQL del backend legado y que su estado era en memoria; verificar ausencia de migraciones o dependencias PostgreSQL introducidas por este change.

## 4. Verificación y evidencia

- [x] 4.1 Ejecutar los checks configurados de test y build con datos sintéticos y mocks locales, sin solicitudes a URLs públicas, DNS, otros repositorios, Drive, servidores ni despliegues; conservar resultados observables.
- [x] 4.2 Asignar al executor configurado la ejecución de los checks Playwright declarados en navegador real sobre localhost, cubriendo individual, duelo/carrera máquina y duelo/carrera humana sin `apps/api`; verificar evidencia de cada modalidad y ausencia de red externa.
- [x] 4.3 Validar enlaces de navegación inspeccionando valores `href` sin abrir sus destinos; verificar que ningún check navegue a URLs públicas.
- [x] 4.4 Ejecutar la verificación final del change contra proposal, specs y design, incluyendo inventario, retiro seguro, rollback, conservación de recursos compartidos y evidencia E2E; no declarar completitud si falta paridad, evidencia de retiro o alguna modalidad.
