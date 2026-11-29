# Spec Delta

## MODIFIED Requirements

### Requirement: Recursos audiovisuales locales y licenciados

La aplicación SHALL incluir efectos originales y locales para teclas, validación, picas/fijas, ganar/perder y oferta, sin música; SHALL incluir iconos PWA/favicon e ilustraciones propias SVG/CSS; y SHALL publicar licencia y manifiesto de procedencia sin solicitar audio, imagen, fuente o CDN remoto durante el uso. Las tipografías Fredoka, Quicksand y Outfit y los iconos de control SHALL estar empaquetados localmente.

#### Scenario: Reproducir efectos locales

- **WHEN** el usuario pulsa una tecla, valida un intento, recibe picas/fijas, gana, pierde o recibe una oferta
- **THEN** se reproduce el efecto local correspondiente, o nada si mute está activo, sin bloquear la interacción ni cargar un recurso remoto

#### Scenario: Auditar recursos y licencia

- **WHEN** se inspecciona el manifiesto, la licencia y las solicitudes de una sesión offline
- **THEN** cada recurso audiovisual, fuente e icono tiene procedencia local documentada y no existe una solicitud requerida a CDN, fuente, audio o imagen remota

### Requirement: Interacción accesible y no bloqueante

Todos los controles y estados interactivos SHALL tener nombre accesible, foco visible y uso por teclado; la información SHALL estar disponible sin depender sólo del color; los indicadores de picas/fijas SHALL estar etiquetados como P/F; las microanimaciones y celebraciones SHALL respetar `prefers-reduced-motion`; y la vibración SHALL ser opcional. Los campos de entrada SHALL usar un tamaño tipográfico mínimo de 16px para evitar auto-zoom en iOS, y los controles táctiles SHALL permanecer utilizables dentro de las safe areas.

#### Scenario: Navegación por teclado y lector de pantalla

- **WHEN** una persona recorre cualquier vista con teclado o lector de pantalla
- **THEN** puede identificar y operar cada control mediante su nombre accesible, observa foco visible y recibe el estado sin depender únicamente del color

#### Scenario: Reduced motion y vibración

- **WHEN** reduced-motion está activo o la vibración está desactivada
- **THEN** las animaciones se reducen o eliminan y no se invoca vibración, manteniendo disponibles las mismas acciones y estados

#### Scenario: Interacción iPhone sin auto-zoom ni cortes

- **WHEN** una persona enfoca una entrada u opera la aplicación en iPhone 13 o un viewport con safe areas
- **THEN** la página no fuerza zoom, el viewport usa la configuración contractual, las entradas conservan al menos 16px y ningún control, tarjeta o borde de teclado queda cortado lateralmente

### Requirement: Funcionalidad local completa sin red

Tras la primera carga, los tres modos locales, el tutorial, estadísticas, preferencias y sonidos SHALL funcionar sin red; la interfaz SHALL conservar sus estados locales y no SHALL exigir backend para iniciar, jugar, consultar o finalizar una partida local. Durante una partida el cronómetro SHALL actualizarse continuamente cada segundo mientras esté activa y SHALL detenerse al ganar, perder, resolver o abandonar. El bloc de deducción SHALL conservar por sesión el estado independiente de cada dígito de 0 a 9, ciclando entre neutro, descartado y confirmado, sin alterar la validación del motor.

#### Scenario: Jugar todos los modos locales offline

- **WHEN** se corta internet después de la primera carga y se inicia cada uno de los tres modos locales
- **THEN** cada modo permite jugar y finalizar, el tutorial y las estadísticas son consultables, y la sesión no solicita un recurso remoto obligatorio

#### Scenario: Cronómetro continuo de partida

- **WHEN** el usuario inicia una partida y transcurre el tiempo sin pulsar botones
- **THEN** el tiempo visible se incrementa continuamente en formato legible con una resolución de un segundo, y deja de incrementarse al completarse la partida, abandonarla o resolverla

#### Scenario: Bloc táctil de deducción

- **WHEN** el jugador toca repetidamente cualquiera de los dígitos del 0 al 9
- **THEN** ese dígito cicla en orden entre estado neutro, descartado con marca de tachado y confirmado con indicador de fija, conserva su estado durante la sesión y no cambia el resultado de una validación

#### Scenario: Entrada y teclado táctiles

- **WHEN** el usuario ingresa o edita un código en un viewport móvil
- **THEN** los casilleros muestran una apariencia diferenciada y los botones del teclado tienen objetivos táctiles suficientes, respuesta activa y no quedan cortados

#### Scenario: Historial móvil contenido

- **WHEN** existen múltiples intentos en una partida en un viewport menor de 760px
- **THEN** el historial aparece bajo el área activa en un contenedor con desplazamiento interno, no genera scroll general de la ventana y la barra superior ofrece acceso rápido mediante una insignia o botón con el recuento

#### Scenario: Preferencias audiovisuales globales

- **WHEN** el usuario activa mute o reduced-motion en ajustes y navega por inicio, tutorial, juego, resultados y estadísticas sin conexión
- **THEN** la preferencia se respeta en todas las vistas y permanece activa tras recargar
