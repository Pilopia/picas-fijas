# Spec Delta

## MODIFIED Requirements

### Requirement: Shell de inicio y modalidades

Al navegar al inicio, la aplicación SHALL mostrar la identidad Pilopia, exactamente estas cinco modalidades: individual clásico, duelo máquina, carrera máquina, duelo humano 1v1 y carrera humana 1v1, y el footer corporativo definido por `corporate-footer-navigation` cuando la vista lo permita. En viewport móvil las modalidades SHALL presentarse como tarjetas verticales interactivas, legibles y táctiles, cada una con nombre, descripción, iconografía temática y una acción `Jugar`, sin forzar scroll horizontal comprimido. El shell SHALL mantener accesos secundarios visibles para dificultad, tutorial, récords/estadísticas y ajustes.

#### Scenario: Inicio muestra el catálogo aprobado

- **WHEN** un usuario abre la ruta de inicio en móvil o escritorio
- **THEN** ve el shell de Pilopia y exactamente cinco opciones de modalidad con esos nombres y sin modalidades adicionales

#### Scenario: Catálogo móvil táctil
- **WHEN** un usuario abre el inicio en un viewport menor de 760px
- **THEN** ve las cinco modalidades en tarjetas verticales accionables, con descripción y botón `Jugar`, sin scroll horizontal ni controles cortados

#### Scenario: Accesos secundarios del inicio
- **WHEN** un usuario consulta el shell inicial
- **THEN** puede identificar y abrir dificultad, tutorial, récords/estadísticas y ajustes sin tener que entrar primero en una modalidad

#### Scenario: Footer corporativo del inicio

- **WHEN** un usuario consulta el shell inicial
- **THEN** puede identificar el footer corporativo compacto sin perder acceso a las modalidades ni a los accesos secundarios
