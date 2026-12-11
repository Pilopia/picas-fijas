# Preparación de despliegue PF-10

Este documento describe una preparación de candidato; no ejecuta DNS, reverse proxy, Docker del propietario, GitHub Pages ni cambios de secretos.

## Orden y configuración

1. Construir el frontend estático con `npm run build --workspace=@picas-fijas/web` y publicar el contenido de `apps/web/dist/web/browser` bajo el `basePath` elegido.
2. La entrega nueva usa Pilopia API para REST/WSS. Este change no sirve ni configura un contenedor, proxy, DNS o credenciales del backend legado; esas instrucciones quedan retiradas del procedimiento PF-10.
3. En GitHub Pages configurar el base path y el fallback SPA/PWA según el propietario. Mantener `manifest.webmanifest`, `ngsw-config.json` y `offline.html` dentro del mismo path.

## Rollback y límites

Conservar el artefacto anterior y, si una publicación requiere rollback, detener el candidato y reactivar el artefacto anterior mediante el procedimiento autorizado por el propietario. PF-10 no añade migraciones ni datos durables. El backend legado era de instancia única en memoria: cualquier interrupción de una partida en curso se trata como interrupción técnica neutral, nunca como derrota o abandono; el juego local no depende del backend.

PF-10 no ordena borrar recursos compartidos, volúmenes, datos, credenciales, DNS ni configuraciones de otros servicios. La retirada documental de contenedor, proxy y credenciales sólo identifica lo que el operador deberá revisar fuera de este change; no ejecuta ninguna operación.

La validación del propietario y la autorización explícita de publicación siguen pendientes. Ningún comando de este documento modifica infraestructura real.
