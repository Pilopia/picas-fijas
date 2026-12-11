# Matriz Gherkin ejecutable de req-5-pilopia-p1-integrar-frontend-con-api-com.

Característica: Integración del frontend con Pilopia API

  Escenario: Configuración objetivo y continuidad offline
    Dado el navegador cargando el frontend local
    Cuando se inspecciona runtime-config.js y se pierde la red
    Entonces sólo aparecen las URLs api.pilopia.com y la partida local continúa
    Y el check ejecutable es "expone sólo la configuración de producción y permite jugar offline"

  Escenario: Privacidad y reconexión de sala privada
    Dado una pantalla de sala humana en un viewport móvil
    Cuando se abre el estado de reconexión
    Entonces la credencial privada no se comparte y el reloj competitivo permanece pausado
    Y el check ejecutable es "mantiene privacidad y estado de reconexión de una sala privada"

  Escenario: Búsqueda pública neutral
    Dado una partida humana iniciada desde el frontend local
    Cuando se solicita y cancela una búsqueda compatible
    Entonces se muestra que la partida contra La máquina continúa sin interrupción
    Y el check ejecutable es "muestra búsqueda pública compatible y conserva la partida contra la máquina"
