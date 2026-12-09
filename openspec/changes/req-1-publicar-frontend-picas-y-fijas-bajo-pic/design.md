# Design

## Context

El workflow existente ya construye el workspace web con base `/picas-fijas/`, prepara el artefacto de Pages y separa el job `deploy` mediante una condición para `main` fuera de pull requests. La aplicación ya contiene manifest, service worker, `offline.html`, runtime config, historial local y cliente WebSocket. La propuesta y `specs/frontend-static-publication-validation/spec.md` definen el contrato que debe probarse; este diseño organiza su verificación sin cambiar esos componentes durante la planificación.

## Goals / Non-Goals

**Goals:**

- Convertir la validación de publicación en comprobaciones deterministas del workflow, del artefacto servido bajo `/picas-fijas/` y de la PWA.
- Usar el executor configurado de Playwright para navegación real, recarga, IndexedDB, rutas, manifest y reconexión simulada, con resultados observables.
- Mantener contratos WebSocket locales/sintéticos y separar contextos de almacenamiento para probar aislamiento.
- Conservar evidencia reproducible y sanitizada, suficiente para un PR, sin afirmar ejecución de pruebas no realizadas.

**Non-Goals:**

- Cambiar el workflow, crear otro workflow, modificar Angular, migrar la API o alterar el backend.
- Consultar el endpoint WSS remoto, sitios públicos, DNS, otros repositorios o infraestructura real.
- Desplegar Pages, probar producción o convertir una futura validación productiva en requisito de este cambio.

## Decisions

1. **Reusar el workflow existente como contrato.** Se inspeccionarán sus rutas, flags y condición del job `deploy`; no se añadirá una segunda ruta de publicación. Esto evita divergencia entre el candidato y la configuración ya aprobada. La alternativa descartada es duplicar el workflow para pruebas, porque haría ambiguo cuál artefacto es publicable.

2. **Servir el build local con el mismo base path.** La verificación arrancará un servidor estático local apuntando a `apps/web/dist/web/browser` y expondrá `/picas-fijas/`, incluyendo el fallback necesario para navegación SPA/PWA. El executor comprobará recursos relativos, manifest, service worker, recarga y juego. La alternativa descartada es inspeccionar sólo archivos, porque no detecta errores de rutas relativos ni comportamiento de navegador.

3. **Simular el transporte antes de probar reconexión.** El escenario de sala usará un WebSocket local o un stub inyectado en el contexto del navegador, con mensajes y desconexión sintéticos. La URL remota permanecerá vacía o no enrutable en la prueba. La alternativa descartada es conectar al backend compartido, porque violaría el límite de evidencia local y podría mezclar estado externo.

4. **Aislar datos mediante contextos independientes.** Playwright creará contextos/perfiles separados y verificará que IndexedDB, historial y preferencias no cruzan entre ellos. El reporte registrará nombres de contexto, rutas locales y resultados, nunca datos sensibles. La alternativa descartada es limpiar una única base entre casos, porque no demuestra aislamiento de origen.

5. **Evaluar el guard como condición de workflow.** La prueba leerá el YAML y evaluará un evento sintético `pull_request` para comprobar que `deploy` no es elegible; el build puede validarse sin publicar. La alternativa descartada es disparar GitHub Actions real, porque no es necesario y ampliaría la superficie externa.

6. **Evidencia local y ejecutable por el executor configurado.** Las tareas de navegador, viewport, asincronía y reconexión se asignarán al executor Playwright declarado por el repositorio. Operador y `human_validation` sólo recibirán resultados y decisiones humanas que realmente no sean automatizables; no se les delegará la navegación.

## Risks / Trade-offs

- [Risk] El servidor local podría no reproducir exactamente el hosting de Pages → Mitigation: conservar el mismo `base-href`, directorio de salida, fallback y comprobaciones de recursos; documentar cualquier diferencia observable.
- [Risk] Un stub WebSocket podría ocultar una regresión del protocolo real → Mitigation: validar estados y mensajes contra el contrato local existente, limitar la afirmación a reconexión sintética y reservar integración remota para otro cambio autorizado.
- [Risk] El service worker puede conservar cachés entre casos → Mitigation: usar contextos aislados, versiones/scope explícitos y registrar limpieza o perfil nuevo por caso.
- [Risk] La condición YAML puede cambiar sin que la prueba lo detecte si se hardcodea la expectativa → Mitigation: inspeccionar el workflow versionado y reportar la expresión evaluada junto con el resultado del evento sintético.

## Migration Plan

No hay migración ni despliegue. En Apply se añadirán o ajustarán sólo las comprobaciones locales y su evidencia; si fallan, se conserva el workflow y se corrige el candidato dentro del mismo Change. Rollback consiste en retirar las pruebas/evidencia añadidas, sin tocar datos, backend ni infraestructura.

## Open Questions

Ninguna: el request fija la ruta publicada, los artefactos requeridos, el transporte simulado y los límites de evidencia.
