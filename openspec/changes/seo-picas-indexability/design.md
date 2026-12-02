## Context

Angular produce el HTML estático en `apps/web/dist/web/browser`; el deploy Pages publica ese directorio.

## Goals / Non-Goals

**Goals:** identidad y contenido SEO rastreable, verificados en el artefacto publicado.

**Non-Goals:** cambios al gameplay, API, URLs, runtime config, DNS o backend.

## Decisions

- Añadir fallback dentro del elemento raíz Angular para que el render de Angular lo reemplace.
- Mantener la configuración del juego y de WebSocket intacta.
- Añadir validación de HTML compilado al job de build existente de PR.

## Risks / Trade-offs

- Un cambio de selector Angular podría dejar el fallback junto a la app → probar la vista con JavaScript y chequear el HTML fuente por separado.
