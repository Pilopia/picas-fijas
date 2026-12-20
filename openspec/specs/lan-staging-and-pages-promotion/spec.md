# lan-staging-and-pages-promotion Specification

## Purpose

Define el despliegue del sitio en el entorno LAN de Picas y Fijas tras cada merge a `main`, el smoke post-merge contra la URL servida, la conservación del artefacto exacto ligado al SHA y la promoción controlada de ese artefacto validado a GitHub Pages sin reconstruirlo.

## Requirements

### Requirement: Staging LAN en cada merge a main

Al fusionarse un PR de implementación en `main`, el pipeline SHALL compilar el sitio una sola vez con `--base-href /picas-fijas/`, SHALL desplegar exactamente esa salida en el entorno LAN `http://192.168.0.194:8102/` mediante el runner `self-hosted` `picas-fijas-deploy` y SHALL conservar el artefacto `picas-fijas-pages-<SHA>` ligado al SHA del merge; GitHub Pages SHALL permanecer sin modificarse durante este paso.

#### Scenario: Merge a main despliega staging LAN

- **WHEN** un merge a `main` ejecuta el workflow de staging en el runner `picas-fijas-deploy`
- **THEN** el sitio queda disponible en `http://192.168.0.194:8102/` y responde `http://192.168.0.194:8102/picas-fijas/` con la base `/picas-fijas/`

#### Scenario: Artefacto exacto conservado ligado al SHA

- **WHEN** termina la compilación de un push a `main`
- **THEN** se conserva el artefacto `picas-fijas-pages-<SHA>` con la salida exacta construida para ese SHA y GitHub Pages no se modifica todavía

#### Scenario: Pull request no despliega staging ni Pages

- **WHEN** el evento que dispara el workflow es `pull_request`
- **THEN** no se sube artefacto, no se ejecuta el job de staging en el runner `picas-fijas-deploy` y no se publica en GitHub Pages

### Requirement: Smoke post-merge contra la URL servida

El pipeline SHALL validar el artefacto desplegado en la LAN con `npm run test:e2e:staging` usando `PICAS_STAGING_URL=http://192.168.0.194:8102`: `/picas-fijas/` SHALL responder `200` con `<base href="/picas-fijas/">`, `assets/runtime-config.js` SHALL exponer `__PICAS_FIJAS_CONFIG__` y Chromium SHALL renderizar el cuerpo de la página sin errores de consola; un fallo del smoke SHALL impedir la promoción.

#### Scenario: Smoke de staging superado

- **WHEN** se ejecuta `npm run test:e2e:staging` contra `http://192.168.0.194:8102`
- **THEN** la raíz redirige a `/picas-fijas/`, el HTML servido declara la base `/picas-fijas/`, `runtime-config.js` está presente y la página renderiza en Chromium sin `pageerror`

#### Scenario: Smoke fallido bloquea la promoción

- **WHEN** el job de staging no termina con éxito para un SHA de `main`
- **THEN** `promote-pages.yml` no publica ese artefacto y la promoción termina con error

### Requirement: Promoción controlada a GitHub Pages en merge doc-close

Al fusionar en `main` un PR cuya rama de origen comienza con `doc-close`, `promote-pages.yml` SHALL resolver el SHA padre del merge, SHALL comprobar que el check `e2e-staging` terminó `success` para ese SHA y que existe un run exitoso de `deploy-pages.yml` para él, SHALL descargar `picas-fijas-pages-<SHA padre>` de ese run y SHALL publicarlo en GitHub Pages sin ejecutar una nueva compilación.

#### Scenario: Merge doc-close promueve el artefacto validado del padre

- **WHEN** se fusiona un PR `doc-close-*` en `main` con staging exitoso para el SHA padre del merge
- **THEN** `promote-pages.yml` descarga `picas-fijas-pages-<SHA padre>` y lo publica en GitHub Pages sin reconstruirlo

#### Scenario: Merge que no es doc-close no promueve

- **WHEN** el push a `main` proviene de un PR que no comienza con `doc-close` o de un commit directo
- **THEN** la promoción queda omitida y GitHub Pages conserva el artefacto publicado anterior

#### Scenario: Sin staging exitoso no se promueve

- **WHEN** no existe un check `e2e-staging` exitoso para el SHA candidato ni un run exitoso de `deploy-pages.yml` que contenga su artefacto
- **THEN** la promoción termina con error sin publicar nada en GitHub Pages

#### Scenario: Promoción manual de un SHA probado

- **WHEN** se ejecuta `promote-pages.yml` con `workflow_dispatch` indicando un SHA de `main` con staging exitoso
- **THEN** se publica exactamente `picas-fijas-pages-<SHA>` de ese SHA sin reconstruir
