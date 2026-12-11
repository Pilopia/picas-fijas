# Proposal

## Why

Picas y Fijas necesita una presencia corporativa coherente de Pilopia en sus vistas públicas, con navegación institucional explícita y crédito de desarrollo separado de la propiedad del producto. El cambio responde a esa necesidad sin alterar la identidad visual del juego, sus reglas, progreso local, audio, datos ni funcionamiento durante una partida.

## What Changes

- Añadir un footer corporativo compacto y responsive a Inicio, menú y resultados cuando corresponda, con fondo `#1E1B18`, logo SVG local canónico, firma, propiedad con año automático y crédito separado a Silverio Bernal.
- Exponer enlaces normales a inicio, colaboración, privacidad, términos y crédito de desarrollo, sin navegación automática, cargas remotas ni llamadas API a esos sitios.
- Sustituir referencias corporativas visibles y metadatos históricos de Beastie Studio por Pilopia, preservando identificadores históricos de almacenamiento, paquetes y recursos cuando cambiarlos afecte compatibilidad.
- Mantener accesibilidad, foco visible, contraste, adaptación móvil y ausencia de espacio/scroll adicional en la partida activa.
- Incorporar exactamente el recurso local `apps/web/src/assets/pilopia-logo-dark.svg` proporcionado por la solicitud.
- Actualizar la documentación de UX y recursos para registrar el footer corporativo, y verificar visual y funcionalmente mediante Playwright local sin acceso externo ni despliegue.

## Capabilities

### New Capabilities

- `corporate-footer-navigation`: Footer corporativo Pilopia, navegación institucional, crédito de desarrollo, recurso SVG local y restricciones de accesibilidad/partida activa.

### Modified Capabilities

- `initial-game-shell`: El shell público incorpora el footer corporativo en las vistas apropiadas sin cambiar las modalidades ni los accesos del juego.
- `game-page-seo`: Las referencias visibles y metadatos históricos de marca se alinean con Pilopia conservando el SEO y la canonical del juego.
- `visual-system-and-evidence`: El nuevo recurso local y la verificación del footer quedan cubiertos por la política de recursos locales, accesibilidad y evidencia de navegador.

## Impact

El alcance de implementación queda limitado a `apps/web/src/app/app.component.ts`, estilos del cliente, documentación UX/recursos y el nuevo SVG bajo `apps/web/src/assets`. No se introducen APIs, pagos, publicidad, registro, donaciones, dependencias externas ni cambios de persistencia; se requieren checks locales de build, tests y Playwright con evidencia observable.
