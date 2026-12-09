# Evidencia E2E — req-5

## Matriz y alcance

La matriz ejecutable está en `e2e/req-5-pilopia-api-frontend.feature` y sus tres escenarios se implementan en `e2e/req-5-pilopia-api-frontend.spec.ts`. El servidor de Playwright sirve el build local y el API local configurado por `playwright.config.ts`; no se realizan solicitudes a la API pública.

| Requirement | Escenario E2E | Evidencia observable |
|---|---|---|
| Configuración objetivo del cliente y continuidad local | Configuración objetivo y continuidad offline | URLs REST/WSS de producción, ausencia de `8100`, juego local disponible sin red |
| Salas privadas y privacidad de snapshots; Reconexión, monotonicidad e idempotencia privada | Privacidad y reconexión de sala privada | credencial privada no compartida, estado de reconexión y reloj pausado |
| Búsqueda pública y contratos de reserva/oferta; Idempotencia y transición pública neutral | Búsqueda pública neutral | cola compatible, continuidad contra máquina y cancelación observable |
| Sesión invitada y ticket WebSocket; Errores de acceso y recuperación | Unit/integration suite `apps/web/test/*.test.mjs` | contratos REST/WebSocket, `403`, tickets y recuperación cubiertos por `npm test` |
| Compatibilidad funcional y documentación de entrega | Suite existente `e2e/pf05-online.spec.ts`, `e2e/pf07-public-matching.spec.ts` | salas privadas, oferta pública y estados accesibles |

## Comando reproducible

```text
npm run e2e -- e2e/req-5-pilopia-api-frontend.spec.ts
```

Resultado Apply: PASS, 3/3, exit 0, navegador Chromium local, sin tráfico externo. La suite completa histórica `npm run e2e` queda registrada por separado: 75/84 PASS y exit 1 por 9 fallos preexistentes en escenarios de publicación/visualización y carrera online, no en los checks de req-5.
