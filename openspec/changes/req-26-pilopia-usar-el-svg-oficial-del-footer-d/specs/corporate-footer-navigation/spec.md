# Spec Delta

## MODIFIED Requirements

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
