# Inventario de frontera — req-5

| Área | Caller actual | Transporte objetivo | Estado |
|---|---|---|---|
| Configuración | `apps/web/src/assets/runtime-config.js`, `app.component.ts` | `PilopiaRuntimeConfig` con `apiUrl`/`wsUrl` inyectables | migrado |
| REST | inexistente en frontend | `PilopiaApiClient` bajo `/api/v1` con bearer | añadido |
| WebSocket | `online-client.ts` y acciones de `app.component.ts` | ticket por recurso, `OnlineClient` versionado | migrado |
| UI | `app.component.ts` + `app.component.pf03.html` | conserva estados locales y online existentes | compatible |
| Build/PWA | `angular.json`, `runtime-config.js`, `pf-sw.js` | producción con dominio Pilopia; service worker y base path conservados | verificado |

No se modifica `apps/api`, `packages/game-core`, otro repositorio, ni se añade tráfico público a las pruebas. La búsqueda determinista de `8100` y de rutas del backend propio se ejecuta sobre el artefacto de producción.
