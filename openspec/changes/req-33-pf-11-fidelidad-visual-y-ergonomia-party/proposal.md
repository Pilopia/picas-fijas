# Proposal

## Why

La experiencia Party actual necesita mayor fidelidad con las referencias aprobadas para que el inicio y las partidas sean claras, táctiles y consistentes en iPhone y escritorio. Este cambio consolida la ergonomía móvil, la identidad visual local y los estados de juego observables ahora que la verificación con navegador real exige evidencia reproducible en los viewports contractuales.

## What Changes

- Reorganizar el inicio móvil en tarjetas verticales interactivas para las cinco modalidades aprobadas, con accesos secundarios visibles para dificultad, tutorial, récords/estadísticas y ajustes.
- Adoptar tipografía Party local (Fredoka, Quicksand y Outfit), iconos SVG locales y recursos sin solicitudes de Google Fonts, CDN u otras dependencias remotas durante el uso.
- Añadir un cronómetro reactivo de un segundo que permanezca activo durante la partida y se detenga al finalizarla, abandonarla o resolverla.
- Incorporar el bloc táctil de deducción del 0 al 9 con estados neutro, descartado y confirmado, conservado en la sesión sin alterar la validación del motor.
- Aplicar la estética `pop-key` a los casilleros y mejorar el teclado numérico táctil, el historial inferior con scroll interno y el acceso rápido al historial en móvil.
- Adaptar el layout a iPhone y safe areas, evitando auto-zoom, cortes laterales y scroll general durante la partida; mantener tamaños de entrada accesibles y microcopy lúdico.
- Ejecutar y conservar evidencia de navegador real en 360×640, 390×844 y 1280×720, comparando la implementación con `home-mobile.html` y `classic-mobile.html` mediante el executor configurado.

## Capabilities

### New Capabilities

<!-- No se introduce una capability independiente; el comportamiento modifica capabilities existentes. -->

### Modified Capabilities

- `initial-game-shell`: cambia la presentación y navegación del catálogo de modalidades y sus accesos secundarios, conservando exactamente las cinco modalidades y la navegación accesible.
- `visual-system-and-evidence`: amplía la fidelidad visual Party, el layout táctil responsivo, el historial con scroll interno, la procedencia de las referencias `home-mobile.html` y `classic-mobile.html` y la evidencia de Playwright en los viewports exigidos.
- `audiovisual-accessibility-and-offline-pwa`: precisa la entrega local de tipografías e iconos, la ausencia de dependencias remotas en runtime y los requisitos de accesibilidad táctil y de safe areas sin degradar el funcionamiento offline.

## Impact

- `apps/web`: shell de inicio, pantallas de partida, estilos responsivos, fuentes, iconos, metadatos de viewport y componentes de historial, bloc, teclado y cronómetro.
- Estado de sesión de la partida: persistencia del bloc táctil y ciclo de vida reactivo del temporizador, sin cambios en las reglas de validación del motor.
- Pruebas y evidencia: checks unitarios/integración existentes y pruebas E2E de Playwright para los tres viewports contractuales, incluyendo ausencia de scroll del documento y comparación visual con las referencias locales versionadas.
- PWA/offline: empaquetado local de recursos visuales y auditoría de solicitudes para mantener cero CDN y cero fuentes remotas en runtime.
