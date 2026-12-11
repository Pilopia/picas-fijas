# Design

## Context

La propuesta y sus deltas definen un incremento visual acotado al shell público. El repositorio ya tiene capacidades de shell, SEO, recursos locales y evidencia de navegador que deben conservarse; el footer no debe convertirse en una dependencia de los sitios enlazados ni mezclarse con el flujo de una partida activa.

## Goals / Non-Goals

**Goals:**

- Renderizar una única representación corporativa de Pilopia en las vistas públicas apropiadas, con el SVG canónico local y enlaces declarativos.
- Mantener separadas propiedad, crédito de desarrollo e identidad visual del juego.
- Hacer que el layout responsive y los estados de foco sean verificables en los viewports contractuales sin introducir scroll de partida.
- Retirar únicamente las referencias visibles/metadatos de Beastie Studio que el cambio sustituye, conservando nombres históricos necesarios para compatibilidad.
- Producir evidencia local reproducible mediante el executor Playwright configurado.

**Non-Goals:**

- No cambiar reglas, audios, datos, persistencia, modalidades, rutas del juego, PWA ni controles de partida.
- No integrar pagos, publicidad, donaciones, registro, analytics, APIs o recursos remotos.
- No consultar Stitch/MCP de documentación, sitios públicos, DNS, otros repositorios ni desplegar.
- No renombrar claves de almacenamiento, paquetes o rutas históricas salvo que una tarea posterior demuestre que no afecta compatibilidad; ese caso está fuera de este Change.

## Decisions

1. **Renderizado en el shell existente.** Se modificará `apps/web/src/app/app.component.ts` y los estilos del cliente en el punto de composición ya responsable de las vistas públicas. Esto evita duplicar footers por pantalla y permite excluir explícitamente el estado de partida activa. La alternativa de crear un módulo o dependencia nueva se descarta porque ampliaría el alcance sin aportar valor observable.

2. **SVG canónico como recurso local inmutable.** Se añadirá `apps/web/src/assets/pilopia-logo-dark.svg` con el contenido exacto recibido y se referenciará mediante la ruta de assets existente. No se recreará el logo con CSS, texto, iconos de terceros ni una descarga runtime. La alternativa de enlazar al portal de Pilopia se descarta por offline, privacidad y ausencia de solicitudes externas.

3. **Enlaces normales y no automáticos.** Los destinos se expresarán como anchors con los href contractuales, sin `target` que fuerce apertura automática, prefetch, iframe o cliente HTTP. El navegador sólo navegará tras la acción voluntaria del usuario. La alternativa de wrappers de navegación o redirecciones se descarta porque ocultaría el contrato de href.

4. **Año calculado en renderizado.** La propiedad usará el año actual del entorno de ejecución para evitar mantenimiento anual, con el texto contractual del año de referencia en la evidencia de 2026. No se persistirá ni se consultará un servicio de fecha externo.

5. **Composición visual no intrusiva.** El footer se incluirá sólo en los estados públicos autorizados y sus estilos reservarán espacio únicamente fuera del contenedor de partida activa. Se conservarán overflow, scroll interno y controles existentes de las partidas. La alternativa de un footer fijo/superpuesto se descarta porque puede ocultar controles y violar el escenario móvil.

6. **Verificación local determinista.** Apply/Verify ejecutará los checks declarados (`npm test`, `npm run build` y `npm run e2e`/`npm run check` según el executor) y pruebas Playwright con solicitudes externas bloqueadas o ausentes, en 360×640, 390×844 y 1280×720, tema claro/oscuro, foco de teclado, hrefs y partida activa. La evidencia será capturas/reportes locales trazables; no se asignan checks de navegador al operador ni a validación humana.

## Risks / Trade-offs

- [Riesgo] Un selector demasiado amplio puede mostrar el footer dentro de la partida → [Mitigación] delimitar el punto de composición a estados públicos y cubrir una partida activa con Playwright y medición de scroll/controles.
- [Riesgo] Un cambio global de marca puede romper compatibilidad histórica → [Mitigación] inventariar referencias visibles frente a claves, paquetes y rutas; retirar sólo las primeras y probar build, progreso local y rutas existentes.
- [Riesgo] El SVG exacto puede perder bytes o atributos durante el copiado → [Mitigación] comparar el archivo con el contenido canónico y hacer que E2E/validación falle ante diferencias.
- [Riesgo] Los enlaces pueden activar cargas externas durante una prueba → [Mitigación] inspeccionar href sin clicar destinos externos y registrar que no hubo requests; las pruebas de navegación externa quedan fuera del alcance.
- [Riesgo] Contraste o foco pueden degradarse entre temas y tamaños → [Mitigación] asserts de estilos computados, focus visible y capturas en los tres viewports contractuales.

## Migration Plan

1. Implementar el SVG y el footer en el shell existente, documentando UX/recursos en el lugar local autorizado.
2. Ejecutar tests, build y Playwright local; revisar ausencia de referencias visibles sustituidas y conservar identificadores históricos compatibles.
3. Si la implementación falla, revertir sólo los cambios de este Change; no hay migración de datos ni despliegue ni rollback remoto.

