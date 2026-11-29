# Evidencia visual PF-11

- Change: `req-33-pf-11-fidelidad-visual-y-ergonomia-party`
- Executor: Playwright + Chromium configurado en `playwright.config.ts`
- Viewports: 360×640, 390×844 y 1280×720
- Estados capturados: inicio y partida clásica, tema claro.
- E2E adicional: cronómetro sin interacción, bloc 0–9, persistencia de sesión, cierre Escape del historial, ausencia de scroll horizontal y congelación del tiempo al terminar.
- Resultado: 76/76 pruebas E2E, exit 0.
- Fallback Stitch: `evidence/stitch-manifest.json`, `pf11.status=fallback_applied`, `blocking=false`; Stitch no es dependencia runtime.

Las diferencias visuales se justifican por la composición Party existente y el contrato de accesibilidad: el historial se mantiene en scroll interno, los controles conservan foco visible y las fuentes/iconos se sirven desde `apps/web/src/assets`.

## Escenarios de validación humana

1. Con la aplicación cargada en 390×844, abrir una partida clásica, tocar un dígito del bloc tres veces y confirmar visualmente neutral → descartado → confirmado → neutral; esperar sin tocar controles y comprobar que el reloj avanza.
2. En la misma partida, abrir `Historial`, comprobar que el recuento coincide con los intentos visibles, cerrar con Escape y verificar que el foco permanece visible y no aparece scroll horizontal.
3. Repetir inicio y partida en 360×640 y 1280×720, alternar tema claro/oscuro y verificar que ninguna tarjeta, tecla, reloj o margen queda cortado; activar reduced-motion y comprobar que no hay animación esencial.
