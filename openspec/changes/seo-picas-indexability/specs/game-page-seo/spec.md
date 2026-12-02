## Purpose

Definir el contenido de metadata y fallback que identifica la publicación de Picas y Fijas en Pilopia.

## ADDED Requirements

### Requirement: Picas y Fijas expone metadatos canónicos de Pilopia
El HTML compilado SHALL declarar title y description propios, canonical `https://pilopia.com/picas-fijas/`, robots index/follow, etiquetas sociales y VideoGame JSON-LD coherente con el juego.

#### Scenario: HTML de producción
- **WHEN** se inspecciona el artefacto Angular compilado
- **THEN** se encuentra metadata única de Pilopia sin la antigua marca Beastie y schema JSON válido.

### Requirement: El contenido del juego se descubre sin JavaScript
El shell SHALL exponer heading y descripción accesibles sin ejecución de JavaScript y SHALL conservar el montaje de la aplicación.

#### Scenario: Rastreo estático
- **WHEN** un crawler lee el HTML inicial
- **THEN** puede identificar Picas y Fijas como videojuego y navegar a catálogo y juego sin depender de ejecutar el bundle.
