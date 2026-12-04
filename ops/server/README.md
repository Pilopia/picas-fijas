# Despliegue del backend de Picas y Fijas

El workflow `deploy-api.yml` construye una imagen de API etiquetada con el SHA del commit y la publica en `ghcr.io/pilopia/picas-fijas-api`. Los PR ejecutan las pruebas de la API; los pushes a `main` construyen y publican la imagen. El despliegue al servidor requiere ejecución manual del workflow y confirmación explícita.

## Preparación del servidor

- Instalar `picas-fijas.conf` como `/etc/container-apps/picas-fijas.conf`, propietario `root:root`, modo `0600`.
- Instalar el Compose aprobado en `/opt/apps/picas-fijas/compose.yaml`, propietario `root:root`.
- Crear `/etc/container-apps/picas-fijas.env` desde `picas-fijas.env.example`, propietario `root:root`, modo `0600`; configurar ahí los orígenes web permitidos.
- Registrar un runner del repositorio Pilopia con la etiqueta `picas-fijas-deploy`. Su usuario solo puede invocar el wrapper `deploy-container-app picas-fijas` mediante `sudo`.

## Primera activación

La API actual es un contenedor independiente llamado `picas-fijas-api`. En el primer despliegue, el wrapper descarga y valida la imagen antes de detener el contenedor legado. Luego inicia Compose y espera el healthcheck. Si el arranque falla, detiene el candidato y vuelve a iniciar el contenedor legado. Una activación satisfactoria conserva el contenedor legado detenido para permitir inspección; los siguientes despliegues usan el rollback por SHA de Compose.

El servicio conserva el puerto `8099` y no cambia DNS ni reverse proxy. La API guarda las salas online en memoria, por lo que una activación interrumpe las partidas en curso.
