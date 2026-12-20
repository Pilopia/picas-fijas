# corporate-footer-navigation Specification

## Purpose
Define el footer corporativo de Pilopia y su navegación institucional localmente verificable, preservando la identidad y la experiencia del juego fuera de ese límite visual.

## Requirements

### Requirement: Footer corporativo y propiedad de Pilopia

La aplicación SHALL mostrar en Inicio, menú y resultados cuando corresponda un footer compacto y responsive con fondo `#1E1B18`, logo local Pilopia en contraste, la firma «Juegos hechos con cariño.», «© 2026 Pilopia. Todos los derechos reservados.» con año actual automático y el crédito separado «Desarrollado por Silverio Bernal» enlazado a `https://www.silverman.pro/`. El crédito SHALL estar separado de la propiedad de Pilopia.

#### Scenario: Footer visible en vistas apropiadas

- **WHEN** un usuario abre Inicio, menú o resultados
- **THEN** ve el footer corporativo con logo, firma, propiedad con año actual y crédito separado, sin alterar la identidad propia del juego fuera del footer

### Requirement: Navegación institucional mediante enlaces normales

El footer SHALL exponer enlaces normales con href exactos: inicio `https://pilopia.com/`, «Colabora con Pilopia» `https://pilopia.com/apoyanos/`, privacidad `https://pilopia.com/privacidad/`, términos `https://pilopia.com/terminos/` y crédito de desarrollo `https://www.silverman.pro/`. Los enlaces SHALL requerir navegación voluntaria y no abrir sitios externos automáticamente, cargar recursos externos ni ejecutar solicitudes API hacia ellos.

#### Scenario: Enlaces del footer conservan sus destinos

- **WHEN** un usuario inspecciona los enlaces del footer
- **THEN** cada href coincide con el destino institucional correspondiente y no existe carga o solicitud externa automática

### Requirement: Recurso canónico y accesibilidad del footer

El logo SHALL reutilizar exactamente el SVG local `apps/web/src/assets/pilopia-logo-dark.svg` cuyos bytes son idénticos al SVG oficial del footer del portal Pilopia fijado al commit `ddaa7e73e893e65a28759b380166adc68dd5b796` (blob Git `aadcb04d72b69449660b60fab32ce7e45e5ed8ee`, `viewBox="0 0 204 56"`), servido desde el propio juego y sin solicitarse al portal en tiempo de juego. El footer SHALL usar texto claro `#FFF8F4`, contraste legible, foco visible y adaptación responsive en tema claro u oscuro, sin ocultar controles.

#### Scenario: SVG local exacto

- **WHEN** se compara el recurso usado por el footer con el recurso canónico de la solicitud
- **THEN** el archivo local coincide exactamente y no se solicita al portal ni se genera una marca alternativa

#### Scenario: Navegación accesible y responsive

- **WHEN** el usuario navega por teclado en cualquier tamaño y tema
- **THEN** los textos y el logo son legibles, cada enlace tiene foco visible y el layout no oculta controles

#### Scenario: Bytes oficiales del logo del portal

- **WHEN** se calcula el blob Git del archivo local con `git hash-object apps/web/src/assets/pilopia-logo-dark.svg`
- **THEN** el resultado es `aadcb04d72b69449660b60fab32ce7e45e5ed8ee` y la imagen se resuelve desde la ruta local con nombre accesible «Pilopia»

#### Scenario: Disposición del footer conservada

- **WHEN** se inspecciona el footer en vistas de 360 px y 1280 px
- **THEN** el logo es legible sin recorte, deformación ni desbordamiento, y los enlaces, los textos y el orden del resto del footer no cambian

### Requirement: Partida activa sin intrusión corporativa

Durante una partida activa en móvil o escritorio el footer SHALL conservar el espacio de controles, no introducir scroll general, no mostrar llamadas a apoyar superpuestas ni en el flujo de respuesta, y no solicitar pagos, publicidad, registro o donaciones.

#### Scenario: Partida activa conserva sus controles

- **WHEN** el usuario juega una partida activa en un viewport móvil
- **THEN** mantiene sus controles y flujo de respuesta sin scroll general ni llamada corporativa superpuesta

### Requirement: Compatibilidad y límites de integración

La actualización SHALL conservar progreso local, reglas, audios, datos, PWA, SEO, rutas de recursos bajo el prefijo del juego y funcionamiento existente. SHALL sustituir sólo referencias corporativas visibles y metadatos históricos a Beastie Studio por Pilopia; no SHALL renombrar identificadores de almacenamiento, paquetes o recursos históricos cuando afecte compatibilidad, ni integrar pagos, publicidad, registro o donaciones.

#### Scenario: Actualización conserva el estado local

- **WHEN** un usuario con progreso local actualiza la aplicación
- **THEN** conserva su progreso y reglas, y la aplicación no incorpora integraciones no solicitadas
