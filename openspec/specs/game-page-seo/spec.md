# game-page-seo Specification

## Purpose
Definir el contenido de metadata y fallback que identifica la publicación de Picas y Fijas en Pilopia.

## Requirements

### Requirement: Picas y Fijas expone metadatos canónicos de Pilopia
El HTML compilado SHALL declarar title y description propios, canonical `https://pilopia.com/picas-fijas/`, robots index/follow, etiquetas sociales y VideoGame JSON-LD coherente con Picas y Fijas bajo Pilopia, sin referencias corporativas visibles o metadatos históricos a Beastie Studio.

#### Scenario: HTML de producción
- **WHEN** se inspecciona el artefacto Angular compilado
- **THEN** se encuentra metadata única de Pilopia sin la antigua marca Beastie y schema JSON válido.

### Requirement: El contenido del juego se descubre sin JavaScript
El shell SHALL exponer heading y descripción accesibles sin ejecución de JavaScript y SHALL conservar el montaje de la aplicación.

#### Scenario: Rastreo estático
- **WHEN** un crawler lee el HTML inicial
- **THEN** puede identificar Picas y Fijas como videojuego y navegar a catálogo y juego sin depender de ejecutar el bundle.

### Requirement: La publicación admite zoom y nombres accesibles coherentes
La página SHALL permitir el zoom nativo del navegador móvil, mantener contraste WCAG en sus etiquetas y hacer que el nombre accesible del CTA incluya su texto visible.

#### Scenario: Accesibilidad móvil
- **WHEN** Lighthouse inspecciona la vista inicial del juego
- **THEN** el viewport no deshabilita el zoom, el CTA expone su texto visible y los rótulos cumplen contraste mínimo de 4.5:1.
