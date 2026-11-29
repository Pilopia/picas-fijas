# Design

## Context

La aplicación web es una aplicación Angular standalone que concentra el shell y el estado de juego en `AppComponent`, con estilos Party en `styles.css`, `visual-overrides.css` y `pf03.css`. Ya existen los modos, niveles, preferencias locales, historial y motor `game-core`; el cambio debe adaptar su presentación y ciclo de vida sin duplicar las reglas de validación ni introducir una dependencia de red. Véase `proposal.md` para la motivación y las specs delta para el contrato observable.

Las referencias HTML versionadas de `assets/references/` son el fallback visual. Las consultas de Stitch deben usar los IDs aprobados por la spec y dejar una traza reproducible; Stitch no será una dependencia de runtime. El contrato de comprobación disponible declara `npm run check` y Playwright con Chromium configurado.

## Goals / Non-Goals

**Goals:**

- Reorganizar el catálogo inicial y la partida en componentes/presentación responsive reutilizando el estado y las transiciones de `game-core`.
- Separar el tiempo visible de los eventos de intento mediante un servicio o adaptador reactivo de un segundo, con inicio y parada ligados al ciclo de vida de la partida.
- Mantener el bloc 0–9 como estado de sesión de UI, independiente de `validateSecret` y de las transiciones del motor.
- Centralizar tokens Party, `@font-face`, iconos SVG locales, safe areas, targets táctiles, `16px` mínimo en entradas y contención del historial móvil.
- Producir evidencia de navegador real y comparativa para 360×640, 390×844 y 1280×720, incluyendo ausencia de scroll del documento y scroll interno del historial.

**Non-Goals:**

- Cambiar las reglas de Picas y Fijas, el algoritmo de la máquina, el protocolo online o el modelo durable de estadísticas.
- Añadir PrimeNG, otra librería visual, fuentes remotas, CDN, backend para los modos locales o una integración de Stitch en producción.
- Resolver validaciones que sólo requieren un dispositivo físico iPhone; se cubrirá el comportamiento automatizable en Chromium y se dejará lo físico como seguimiento post-merge.

## Decisions

### 1. Reutilizar el estado de juego y aislar la presentación

Se conservarán `local-progress`, `game-core` y las transiciones existentes como autoridad de reglas. La vista de inicio expondrá cinco tarjetas verticales en móvil y una composición equivalente en escritorio, mientras que la vista de partida compondrá encabezado, cronómetro, entrada, teclado, bloc y panel de historial sobre el estado ya existente. Las acciones tendrán nombres accesibles y mantendrán navegación por teclado.

Esto evita duplicar estados en plantillas Stitch o en páginas HTML estáticas. No se elegirá una reescritura por rutas/componentes independientes porque elevaría el riesgo de divergencia entre modos locales, online y resultados sin aportar valor al contrato.

### 2. Cronómetro reactivo con una única fuente de verdad

Se extraerá el cálculo de tiempo visible a un servicio/adaptador pequeño del frontend que emita cada segundo mientras exista una partida activa. El valor se calculará a partir de `startedAt` y del reloj actual, se formateará como `mm:ss` (o `hh:mm:ss` cuando corresponda) y se congelará al recibir cualquier estado terminal o abandono. El componente sólo suscribirá la vista y liberará la suscripción al destruirse; los tiempos guardados seguirán usando el valor de duración de la sesión y no cambiarán el motor.

Se prefiere un intervalo reactivo del runtime Angular/RxJS existente frente a un contador incrementado por clicks, porque el segundo caso no representa el tiempo transcurrido durante la inactividad y produce deriva.

### 3. Bloc de deducción como estado de interfaz por dígito

El bloc usará un mapa `Record<string, 'neutral' | 'discarded' | 'confirmed'>` para `0`–`9`, ciclando en orden neutral → descartado → confirmado → neutral. Se persistirá junto con la sesión activa y se reiniciará al comenzar otra partida; no se serializará dentro de los estados de `game-core` ni se enviará a validación. Cada estado tendrá texto/etiqueta accesible además de color, tachado o símbolo visual.

### 4. Sistema visual local y responsive basado en CSS existente

Se ampliarán los tokens Party y las reglas actuales, retirando o reemplazando estilos de presentación que impongan el catálogo horizontal comprimido. Las fuentes Fredoka, Quicksand y Outfit se declararán con `@font-face` desde `apps/web/src/assets/fonts/`; los controles usarán SVGs desde `apps/web/src/assets/icons/`. `RESOURCE-MANIFEST.json` y la licencia documentarán los archivos y su procedencia. El HTML principal conservará `viewport-fit=cover` y se completará la configuración contractual; los estilos usarán `env(safe-area-inset-left/right)` en el shell y zonas táctiles.

Los inputs tendrán al menos `16px`, las tarjetas y teclas usarán `min-height` táctil y estados active/focus visibles, y el historial móvil tendrá un contenedor con `overflow-y: auto` y altura limitada mientras el shell de partida usa `overflow: hidden` para evitar scroll general. Se usará `prefers-reduced-motion` y la preferencia existente de movimiento para desactivar animaciones no esenciales.

### 5. Historial y acceso rápido sin duplicar la fuente de intentos

El historial se derivará de `activeHistory()` y conservará un único contenedor visual. En móvil se colocará debajo del área activa y se abrirá adicionalmente mediante una insignia/botón de la barra superior; el drawer/modal reutilizará los mismos datos y controles de cierre accesibles. En escritorio se mantendrá visible en la columna lateral cuando el viewport lo permita. No se creará un almacén paralelo de intentos.

### 6. Evidencia automatizada y fallback de referencias

El executor configurado ejecutará los checks declarados y las pruebas Playwright reales. Los escenarios cubrirán inicio, partida clásica, cronómetro sin interacción, ciclo del bloc, teclado, historial, tema, safe-area simulada y ausencia de scroll en los tres viewports contractuales. La evidencia conservará capturas comparables, manifiesto, reporte y diferencias justificadas.

Durante design/verify se intentará consultar Stitch por los IDs de la spec. Si no está disponible, se registrará el error y `status: fallback_applied`, `blocking: false`, usando sin editar los HTML locales correspondientes. Las referencias no se regenerarán ni se cargarán desde la aplicación.

## Risks / Trade-offs

- **[Riesgo]** El estado actual mezcla ciclo de vida de partida y presentación en `AppComponent`. → **Mitigación:** extraer sólo el reloj y las piezas puramente visuales necesarias, conservando las transiciones y pruebas del motor como autoridad.
- **[Riesgo]** Un intervalo no se detiene al abandonar o resolver una partida. → **Mitigación:** derivar `active` de los estados terminales, detenerlo en cada salida y comprobar que el texto permanece estable después de finalizar.
- **[Riesgo]** Fuentes o SVG faltantes rompen el modo offline. → **Mitigación:** empaquetar archivos locales, actualizar manifiesto/licencia y auditar solicitudes de red durante Playwright offline.
- **[Riesgo]** El historial puede reintroducir scroll del documento en pantallas pequeñas. → **Mitigación:** reservar altura con layout flex/grid, limitar únicamente el panel de historial y afirmar `document.scrollHeight === document.clientHeight` en E2E.
- **[Riesgo]** La paridad visual puede ocultar problemas de contraste, foco o reduced-motion. → **Mitigación:** comprobar estados claros/oscuros, teclado, etiquetas accesibles y `prefers-reduced-motion` dentro de la misma evidencia.
- **[Riesgo]** La ausencia de Stitch puede dejar una comparación incompleta. → **Mitigación:** usar el fallback versionado, registrar procedencia y bloquear sólo si la cobertura local no permite justificar equivalencia.

## Migration Plan

1. Inventariar los selectores y recursos actuales, añadir las fuentes/iconos locales y actualizar el manifiesto de recursos.
2. Implementar primero el adaptador reactivo del cronómetro y el estado del bloc, con pruebas unitarias de ciclo de vida y aislamiento del motor.
3. Ajustar shell, partida, historial, teclado y metadatos/CSS responsive; conservar navegación y preferencias existentes.
4. Ejecutar `npm run test`, `npm run build` y los checks E2E declarados en los viewports contractuales; generar el manifiesto y capturas comparativas.
5. Si una integración visual falla, revertir sólo la capa de presentación/recurso del Change y conservar los estados y migraciones existentes; no alterar historial durable ni reglas del motor.

## Open Questions

No quedan preguntas de diseño que deban resolverse antes de dividir las tareas. La elección entre referencia Stitch y fallback local se determina durante la consulta documentada y no cambia el contrato ni la arquitectura.
