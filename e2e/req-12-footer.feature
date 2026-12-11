Característica: Footer corporativo de Pilopia

  Escenario: El footer público expone navegación institucional localmente verificable
    Dado un navegador real en Inicio, menú o resultados
    Cuando se inspecciona el footer sin activar sus enlaces
    Entonces se observan logo local, firma, propiedad con año actual, crédito separado y los cinco href contractuales
    Y no se generan solicitudes externas automáticas

  Escenario: Una partida activa no recibe intrusión corporativa
    Dado un jugador en una partida individual con progreso local representativo
    Cuando se inspecciona el viewport móvil o escritorio
    Entonces no existe footer ni llamada corporativa superpuesta, los controles siguen visibles y no hay scroll general
