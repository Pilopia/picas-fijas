# Spec Delta

## MODIFIED Requirements

### Requirement: Temas y recursos locales

La UI SHALL ofrecer tema claro y oscuro, conservar la preferencia tras recargar, usar CSS/SVG y recursos locales, y SHALL funcionar sin PrimeNG, CDN, fuentes remotas ni ilustraciones remotas en runtime. El logo corporativo del footer SHALL servirse desde el SVG local canónico de Pilopia. Las fuentes Fredoka, Quicksand y Outfit SHALL servirse desde el paquete local de la aplicación, y los iconos de control SHALL proceder de SVG locales. Las pantallas de duelo y carrera contra la máquina SHALL conservar controles, reloj e historial interno visibles en los viewports aplicables.

#### Scenario: Preferencia de tema persistente

- **WHEN** el usuario cambia entre tema claro y oscuro, recarga la aplicación y vuelve a abrirla
- **THEN** la interfaz conserva el tema elegido y todos los estados visibles mantienen contraste y etiquetas comprensibles

#### Scenario: Recursos visuales locales
- **WHEN** se carga la aplicación en navegador o como PWA instalada
- **THEN** Fredoka, Quicksand, Outfit e iconos de reloj, notas, ajustes, salir, borrar, trofeo y pistas se resuelven desde recursos empaquetados localmente, sin solicitudes de Google Fonts, CDN u otra fuente remota

#### Scenario: Partida contra máquina sin scroll general
- **WHEN** se muestra un duelo o carrera contra la máquina con historial extenso
- **THEN** controles y reloj permanecen visibles y sólo el historial tiene desplazamiento interno

#### Scenario: Footer usa recursos locales

- **WHEN** se carga una vista pública que muestra el footer
- **THEN** el logo y sus estilos se resuelven localmente sin solicitudes a pilopia.com, silverman.pro ni otros sitios externos

### Requirement: Evidencia UI reproducible

Verify SHALL ejecutar checks reales de navegador con el executor configurado, comparando referencia e implementación en estados, tema y viewport aplicables, incluido el footer corporativo; SHALL conservar capturas, videos sólo cuando sean reproducibles, diferencias justificadas, reporte, scripts y manifiesto, con artefactos pesados ubicados y retenidos en CI/PR.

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

#### Scenario: Evidencia de footer corporativo

- **WHEN** Playwright verifica Inicio, menú y resultados en los viewports aplicables
- **THEN** evidencia la presencia, enlaces, foco, contraste y ausencia de intrusión del footer sin navegación externa
