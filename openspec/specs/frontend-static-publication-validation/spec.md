# frontend-static-publication-validation Specification

## Purpose
Define la validación local, reproducible y segura del frontend estático publicado bajo `/picas-fijas/`, incluyendo el artefacto PWA, la continuidad local y la reconexión simulada sin tocar servicios externos.

## Requirements

### Requirement: Configuración estática y promoción controladas

El repositorio SHALL conservar un único workflow de construcción y staging `.github/workflows/deploy-pages.yml` que construya `@picas-fijas/web` con `--base-href /picas-fijas/`, publique `apps/web/dist/web/browser` como artefacto del run, cree `404.html` y `.nojekyll`, y configure `assets/runtime-config.js` con `PICAS_WS_URL` sin consultar ni cambiar el endpoint remoto; ningún otro workflow SHALL compilar el sitio. La publicación en GitHub Pages SHALL realizarse únicamente desde `.github/workflows/promote-pages.yml`, que reutiliza el artefacto ya validado sin reconstruirlo.

#### Scenario: Artefacto estático con base, fallback y configuración

- **WHEN** se inspecciona la salida construida por `deploy-pages.yml`
- **THEN** la base es `/picas-fijas/`, la salida es `apps/web/dist/web/browser`, existen `404.html` y `.nojekyll`, y `assets/runtime-config.js` configura `PICAS_WS_URL` sin consultar ni cambiar el endpoint remoto

#### Scenario: Workflow de construcción y staging único

- **WHEN** se inspecciona la configuración de publicación del repositorio
- **THEN** existe un único workflow que compila el sitio y ningún otro workflow ejecuta una compilación del sitio

#### Scenario: Promoción sin reconstrucción

- **WHEN** se fusiona un PR `doc-close-*` en `main`
- **THEN** sólo `promote-pages.yml` publica en GitHub Pages usando el artefacto `picas-fijas-pages-<SHA>` ya validado, sin ejecutar una nueva compilación ni tocar el endpoint remoto

### Requirement: Artefacto local funcional y aislado

El artefacto construido SHALL poder servirse localmente bajo `/picas-fijas/`; SHALL cargar sus recursos, manifest y service worker/fallback PWA, permitir abrir y finalizar una partida individual, conservar el historial tras recargar y aislar los datos de IndexedDB del origen de prueba, sin requerir solicitudes públicas o producción.

#### Scenario: Carga, juego y recarga bajo base path
- **WHEN** el executor configurado sirve el artefacto sintético bajo `/picas-fijas/`, abre la aplicación, juega individualmente y recarga
- **THEN** los recursos y rutas se resuelven bajo esa base, el manifest y la PWA son accesibles, la partida termina y el historial esperado permanece disponible

#### Scenario: Aislamiento de almacenamiento
- **WHEN** se ejecutan dos contextos locales con orígenes o perfiles de prueba independientes
- **THEN** el historial y las bases IndexedDB de un contexto no aparecen en el otro ni se transmiten a un endpoint externo

### Requirement: Reconexión con transporte local o simulado

El frontend SHALL conservar el comportamiento de sala y reconexión cuando la prueba inyecta un WebSocket local o simulado, sin abrir conexiones al endpoint remoto ni convertir una interrupción sintética en una victoria o derrota ficticia.

#### Scenario: Reconexión de sala simulada
- **WHEN** una prueba entra en una sala sintética, interrumpe el WebSocket local o simulado y lo restablece dentro de la gracia configurada
- **THEN** la interfaz muestra reconexión, conserva el estado permitido de la sala y continúa sin revelar secretos ni consultar el endpoint remoto

### Requirement: Guard de despliegue y límites de evidencia

La validación SHALL demostrar con un evento sintético de pull request que el job `deploy` existente no se ejecuta, y todas las comprobaciones SHALL usar únicamente el repositorio, navegador, servidor local, contratos simulados y datos sintéticos; SHALL declarar explícitamente la ausencia de consultas a sitios públicos, otros repositorios, Drive, servidores, DNS, producción e infraestructura real.

#### Scenario: Pull request no despliega
- **WHEN** se evalúa el workflow con `github.event_name` igual a `pull_request`
- **THEN** el job `deploy` queda omitido y sólo puede validarse el artefacto de build según el guard existente

#### Scenario: Evidencia completamente local
- **WHEN** se prepara la entrega del cambio con OpenSpec, Gherkin, pruebas automatizadas locales y el PR del repositorio
- **THEN** no se navegan ni prueban sitios o APIs públicos, no se consultan otros repositorios, Drive, servidores ni DNS, no se despliega, no se ejecutan pruebas contra producción y no se exige evidencia productiva
