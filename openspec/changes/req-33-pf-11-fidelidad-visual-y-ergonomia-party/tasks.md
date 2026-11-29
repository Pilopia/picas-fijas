# Tasks

## 1. Recursos locales y base visual

- [x] 1.1 Inventariar los selectores, estados y recursos visuales actuales del shell, partida, historial y teclado; verificar que cada modificación queda trazada a una spec delta y que no se introducen rutas duplicadas de presentación.
- [x] 1.2 Incorporar Fredoka, Quicksand y Outfit en `apps/web/src/assets/fonts/` con reglas `@font-face`, además de los SVG locales de reloj, notas, ajustes, salir, borrar, trofeo y pistas; verificar que los archivos existen, tienen procedencia documentada y no requieren CDN.
- [x] 1.3 Actualizar `RESOURCE-MANIFEST.json` y la licencia/manifiesto de procedencia para fuentes, iconos, ilustraciones y efectos locales; verificar que cada recurso usado por la aplicación tiene una entrada local trazable.
- [x] 1.4 Centralizar los tokens Party y los estilos responsive de tarjetas, teclas, estados de foco/active, reduced-motion y safe areas; verificar con build que los estilos se compilan sin PrimeNG, fuentes remotas ni CDN.
- [x] 1.5 Ajustar el viewport y el shell para `viewport-fit=cover`, inputs de al menos 16px, objetivos táctiles utilizables y márgenes `env(safe-area-inset-left/right)`; verificar en los viewports contractuales que ningún control queda cortado y que no aparece scroll horizontal.

## 2. Estado de partida y cronómetro

- [x] 2.1 Implementar el adaptador o servicio reactivo de cronómetro basado en `startedAt`, con emisión de un segundo, formato `mm:ss` o `hh:mm:ss` y una única fuente de verdad para el valor visible; verificar con pruebas unitarias que el tiempo avanza sin interacción y no depende de intentos.
- [x] 2.2 Vincular el cronómetro al ciclo de vida de la partida y detenerlo al ganar, perder, resolver o abandonar, liberando la suscripción al destruir la vista; verificar con pruebas unitarias que el valor permanece estable después de cada estado terminal.
- [x] 2.3 Implementar el bloc de deducción de los dígitos 0–9 como estado de UI por sesión, con ciclo neutral → descartado → confirmado → neutral y etiquetas accesibles; verificar que los tres estados son observables y que el bloc no modifica `validateSecret` ni las transiciones de `game-core`.
- [x] 2.4 Persistir el bloc junto con la sesión activa y reiniciarlo al comenzar otra partida sin alterar el historial ni las estadísticas; verificar con una prueba de integración que sobrevive a una actualización de la vista y se limpia al iniciar una partida nueva.

## 3. Shell de inicio y presentación de partida

- [x] 3.1 Reorganizar el inicio para mostrar exactamente las cinco modalidades aprobadas en tarjetas verticales móviles y composición equivalente de escritorio, con iconografía, descripción y acción `Jugar`; verificar mediante prueba de integración los nombres, el orden y la ausencia de scroll horizontal.
- [x] 3.2 Mantener accesibles desde el inicio dificultad, tutorial, récords/estadísticas y ajustes, con navegación de teclado, nombres accesibles y foco visible; verificar que cada acceso abre su vista o flujo existente sin duplicar estado.
- [x] 3.3 Aplicar la estética `pop-key` a los casilleros, teclado táctil y estados active/focus, conservando edición, borrado y validación existentes; verificar en móvil que cada tecla tiene objetivo táctil suficiente y que la entrada conserva el comportamiento del motor.
- [x] 3.4 Sustituir el microcopy rígido de las vistas afectadas por textos lúdicos coherentes con Party; verificar mediante pruebas de interfaz que los encabezados y ayudas aparecen en las pantallas de inicio, juego y resultado sin cambiar reglas de juego.

## 4. Historial, temas y accesibilidad

- [x] 4.1 Conservar `activeHistory()` como única fuente de intentos y componer el historial móvil debajo del área activa con contenedor de scroll interno; verificar con múltiples intentos que sólo el historial desplaza y que el shell mantiene visibles controles y reloj.
- [x] 4.2 Añadir la insignia o botón de acceso rápido al historial y su drawer/modal accesible, reutilizando los mismos datos y con cierre por teclado; verificar que el recuento coincide con `activeHistory()` y que no se crea un almacén paralelo.
- [x] 4.3 Integrar iconos y estados visuales no dependientes sólo del color, incluyendo etiquetas P/F, focus visible, reduced-motion y vibración opcional; verificar navegación por teclado y estados legibles con `prefers-reduced-motion` activo.
- [x] 4.4 Conservar tema claro/oscuro y preferencias locales en todas las vistas; verificar que cambiar el tema, recargar y volver a abrir inicio, juego, resultados y estadísticas conserva la preferencia y el contraste.

## 5. Evidencia de navegador y cierre técnico

- [x] 5.1 Consultar las referencias Stitch aprobadas por ID y registrar procedencia, snapshot y resultado; verificar que, si Stitch no está disponible, queda documentado `status: fallback_applied`, `blocking: false`, el error y el uso de los HTML versionados sin convertir Stitch en dependencia runtime.
- [x] 5.2 Crear o actualizar las pruebas Playwright de inicio, partida clásica, cronómetro sin interacción, bloc, teclado, historial, temas, safe areas y recursos offline; verificar los escenarios en 360×640, 390×844 y 1280×720 con Chromium del executor configurado.
- [x] 5.3 Ejecutar con el executor configurado `npm run test`, `npm run build` y `npm run e2e` (o `npm run check` como comprobación agregada); verificar que las pruebas unitarias, integración y E2E reales pasan y que se auditan las solicitudes remotas.
- [x] 5.4 Generar evidencia gráfica comparativa con `home-mobile.html` y `classic-mobile.html`, incluyendo capturas por viewport/tema/estado, ausencia de scroll del documento y scroll interno del historial; verificar que el reporte, manifiesto, scripts y diferencias justificadas quedan retenidos como artefactos reproducibles de CI/PR.
- [x] 5.5 Ejecutar una revisión final contra proposal, specs y design, retirando estilos o rutas sustituidos sólo con evidencia de obsolescencia; verificar que no se modificaron reglas de `game-core`, protocolo online, estadísticas durables ni referencias versionadas.
