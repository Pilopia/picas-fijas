# Proposal

## Why

El frontend ya contiene una configuración estática de GitHub Pages bajo `/picas-fijas/`, pero el candidato necesita una validación reproducible que confirme el artefacto servido, la PWA, el almacenamiento local y la reconexión sin ampliar el alcance al backend ni a servicios externos. Este cambio hace explícito ese contrato antes de cualquier entrega, preservando el workflow existente y evitando una publicación accidental desde un PR.

## What Changes

- Validar el workflow `.github/workflows/deploy-pages.yml` existente y conservar el build de `@picas-fijas/web` con `--base-href /picas-fijas/`, la salida `apps/web/dist/web/browser`, `404.html`, `.nojekyll` y `assets/runtime-config.js` configurado con `PICAS_WS_URL`.
- Verificar localmente el artefacto servido bajo `/picas-fijas/`: recursos, manifest, rutas PWA, recarga, juego individual e aislamiento de IndexedDB.
- Verificar la reconexión del cliente mediante un WebSocket local o simulado, sin consultar ni modificar el endpoint remoto.
- Verificar con evidencia local y sintética que el guard existente no despliega desde un PR y que ninguna prueba navega sitios públicos, consulta otros repositorios, usa DNS, apunta a producción o exige evidencia productiva.
- Mantener un único workflow de publicación y no migrar la API, modificar el backend ni cambiar infraestructura real.

## Capabilities

### New Capabilities

- `frontend-static-publication-validation`: contrato de publicación estática bajo `/picas-fijas/`, validación del artefacto servido localmente, reconexión simulada y límites de evidencia segura para PR.

### Modified Capabilities

<!-- No se modifican requisitos de capacidades existentes; la nueva capacidad delimita la validación específica de este incremento. -->

## Impact

- Afecta el workflow existente `.github/workflows/deploy-pages.yml` sólo como objeto de validación; no autoriza crear otro workflow ni cambiar su comportamiento durante la planificación.
- Añade escenarios de prueba local/E2E y evidencia reproducible para el artefacto estático y el guard de despliegue.
- No cambia contratos de API, backend, endpoint remoto, datos durables, DNS, servidores, secretos ni producción.
