# Spec Delta

## MODIFIED Requirements

### Requirement: Temas y recursos locales

La UI SHALL ofrecer tema claro y oscuro, conservar la preferencia tras recargar, usar CSS/SVG y recursos locales, y SHALL funcionar sin PrimeNG, CDN, fuentes remotas ni ilustraciones remotas en runtime. Las fuentes Fredoka, Quicksand y Outfit SHALL servirse desde el paquete local de la aplicación, y los iconos de control SHALL proceder de SVG locales. Las pantallas de duelo y carrera contra la máquina SHALL conservar controles, reloj e historial interno visibles en los viewports aplicables.

#### Scenario: Preferencia de tema persistente

- **WHEN** el usuario cambia entre tema claro y oscuro, recarga la aplicación y vuelve a abrirla
- **THEN** la interfaz conserva el tema elegido y todos los estados visibles mantienen contraste y etiquetas comprensibles

#### Scenario: Recursos visuales locales

- **WHEN** se carga la aplicación en navegador o como PWA instalada
- **THEN** Fredoka, Quicksand, Outfit e iconos de reloj, notas, ajustes, salir, borrar, trofeo y pistas se resuelven desde recursos empaquetados localmente, sin solicitudes de Google Fonts, CDN u otra fuente remota

#### Scenario: Partida contra máquina sin scroll general

- **WHEN** se muestra un duelo o carrera contra la máquina con historial extenso
- **THEN** controles y reloj permanecen visibles y sólo el historial tiene desplazamiento interno

### Requirement: Procedencia visual y fallback

Durante design y verify se SHALL consultar por ID las pantallas aprobadas del proyecto Stitch `7461201299918295899`, incluyendo `home-mobile.html` (`1b0e461f4c614b87bb38919c75f0fa64`) y `classic-mobile.html` (`33843df735c643be803a75a306f180e6`), además de las referencias ya aprobadas para los estados aplicables; se SHALL registrar procedencia, estado de consulta y snapshot reproducible. Si Stitch no está disponible, se SHALL registrar `status: fallback_applied` y `blocking: false`, usar los HTML locales versionados como contingencia completa y no introducir Stitch como dependencia de runtime. PRODUCT-BASELINE SHALL prevalecer; los estados sin referencia explícita SHALL derivarse sin cambiar la identidad.

#### Scenario: Referencia Stitch disponible

- **WHEN** la integración Stitch recupera una pantalla aprobada
- **THEN** el cambio registra el ID, procedencia y snapshot reproducible, y compara la implementación con esa pantalla sin editarla ni regenerarla

#### Scenario: Referencia Stitch inaccesible

- **WHEN** la consulta por ID falla durante propose, design o verify
- **THEN** se registra el fallo, se usa el HTML versionado de `assets/references/` como respaldo y se declara bloqueo únicamente si no permite justificar la equivalencia visual; ante cobertura suficiente del fallback, la verificación no se bloquea

#### Scenario: Referencias de duelo y carrera disponibles

- **WHEN** se consultan las pantallas aprobadas de duelo y carrera contra la máquina
- **THEN** se registran sus IDs, procedencia y snapshots reproducibles para comparar la implementación sin editar ni regenerar las referencias

#### Scenario: Referencias online registradas

- **WHEN** se diseña o verifica una pantalla de sala privada online
- **THEN** se registra el ID exacto correspondiente, su snapshot y su estado de procedencia, o el fallback local con `blocking: false`

#### Scenario: Referencias locales de estadísticas, ajustes y resultados

- **WHEN** se diseña o verifica una pantalla de estadísticas, ajustes o resultados
- **THEN** se usa el ID exacto aprobado, se conserva su snapshot y se registra la procedencia Stitch o el fallback local con `status: fallback_applied` y `blocking: false`

### Requirement: Evidencia UI reproducible

Verify SHALL ejecutar checks reales de navegador con el executor configurado, comparando referencia e implementación en estados, tema y viewport aplicables; SHALL conservar capturas, videos sólo cuando sean reproducibles, diferencias justificadas, reporte, scripts y manifiesto, con artefactos pesados ubicados y retenidos en CI/PR. La cobertura SHALL incluir 360×640, 390×844 y 1280×720, la ausencia de scroll del documento durante partidas y la interacción táctil observable.

#### Scenario: Verificación visual trazable

- **WHEN** se verifica la UI en 360×640, 390×844 y 1280×720 según corresponda
- **THEN** existe evidencia por pantalla, estado, viewport y tema; las partidas no tienen scroll general y el historial usa scroll interno con controles visibles

#### Scenario: Evidencia de estados contra máquina

- **WHEN** se verifica el duelo, la carrera activa y el resultado final contra la máquina
- **THEN** cada estado tiene captura comparativa anotada, manifiesto, reporte y diferencias justificadas trazables en Git y en el PR

#### Scenario: Evidencia de estados online

- **WHEN** se verifica creación, unión, espera, duelo, carrera y resultado online en un navegador real
- **THEN** cada pantalla aplicable tiene captura comparativa PNG anotada, estado, tema, viewport, script, manifiesto y resultado trazable en Git y PR

#### Scenario: Comparación con referencias Party

- **WHEN** se verifica el inicio y la partida clásica en los viewports móviles contractuales
- **THEN** existe evidencia gráfica observable de la implementación comparada con `home-mobile.html` y `classic-mobile.html`, con diferencias justificadas y resultado trazable

### Requirement: Evidencia accesible y offline de PF-09

Durante propose/design/verify se SHALL registrar la procedencia de `offline.html`, `settings.html`, `classic-mobile.html`, `classic-desktop.html` y `results.html` del proyecto Stitch `7461201299918295899`; si la integración no está disponible, SHALL registrar `status: fallback_applied`, `blocking: false`, el error y el snapshot HTML local correspondiente. Verify SHALL ejecutar Playwright real con estados offline, ajustes, partida clásica y resultado, temas y viewports aplicables, y SHALL conservar capturas PNG comparativas anotadas, manifiesto, scripts, reporte y diferencias justificadas.

#### Scenario: Stitch disponible o fallback reproducible

- **WHEN** propose o design intenta recuperar una pantalla por su ID exacto
- **THEN** se registra el ID, procedencia y snapshot recuperado, o el error junto con `status: fallback_applied` y `blocking: false` usando el HTML versionado, sin editar ni regenerar la referencia

#### Scenario: Verificación visual accesible y offline

- **WHEN** verify compara la implementación en 360×640, 390×844 y 1280×720 según corresponda
- **THEN** existe evidencia trazable por pantalla, estado, tema y viewport, con foco, contraste, etiquetas, ausencia de scroll general durante partidas y diferencias justificadas
