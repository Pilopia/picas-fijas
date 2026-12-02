## Why

La página pública de Picas y Fijas conserva el nombre anterior de marca y no tiene canonical ni datos estructurados. El HTML inicial Angular no ofrece contenido significativo al rastreador.

## What Changes

- Alinear title/description con Pilopia y añadir canonical, robots, Open Graph/Twitter y VideoGame JSON-LD.
- Añadir fallback semántico no interactivo al shell Angular para rastreadores sin JavaScript.
- Validar el HTML compilado en CI de PR sin desplegar.

## Capabilities

### New Capabilities
- `game-page-seo`: indexabilidad estática de Picas y Fijas.

### Modified Capabilities
- `initial-game-shell`: la marca visible del shell pasa a ser Pilopia, coherente con la publicación.

## Impact

`apps/web/src/index.html`, build Pages, pruebas del workspace y workflow.
