import type { Content } from "./en";

const es: Content = {
  games: {
    "gothic-ii-complete-classic": {
      "status": "Introducción y menús",
      "headline": "Gothic II arranca con Vulkan y recupera el color de la introducción",
      "summary": "PPSA26050 v01.000.000 · El cargador resuelve las 1305 importaciones. Vulkan usa el sombreador del juego para alinear el color y el brillo en cada píxel.",
      "strengths": [
        "Los dos logotipos y la cinemática de una partida nueva se ven sin la copia en miniatura de la esquina superior izquierda."
      ],
      "limits": [
        "El primer diálogo con Xardas muestra texto sobre un fondo oscuro. Falta la escena 3D y queda por comprobar la jugabilidad."
      ],
      "performance": "Windows · RTX 3070 Ti · 1080p · Vulkan",
      "imageAlt": "Un grupo alrededor de una hoguera bajo una gran roca en la cinemática inicial"
    },
    "record-of-lodoss-war": {
      "status": "Playable · Completable",
      "headline": "El juego llega al laberinto con Vulkan tras corregir el inicio del audio",
      "summary": "PPSA05347 v01.000.001 · Entre dos envíos de audio, el mezclador permite que el hilo del juego en espera adquiera el mutex. Los bloqueos anidados se mantienen hasta la última liberación.",
      "strengths": [
        "Se comprobaron la pantalla de título, el inicio de la partida y el movimiento de Deedlit en la primera zona."
      ],
      "limits": [
        "Según el responsable del proyecto, el juego se puede completar. La prueba con la versión de desarrollo posterior a la 0.3.7 cubrió la primera zona."
      ],
      "performance": "Primer fotograma de Vulkan · 1,46–1,92 s · 8/8 · Windows · RTX 3070 Ti · 1080p · Vulkan",
      "imageAlt": "Deedlit en la primera zona con la barra de vida y el minimapa"
    },
    "severed-steel": {
      "status": "Playable · Completable",
      "headline": "La tasa de fotogramas casi se duplica en el tutorial de salto con Vulkan",
      "summary": "PPSA05106 v01.000.000 · Continue carga el tutorial de salto. La versión de desarrollo agrupa escrituras y evita borrar de nuevo las imágenes si su memoria sigue intacta.",
      "strengths": [
        "La interfaz del menú permanece visible sobre el vídeo de fondo. Se verificaron la dificultad, la introducción, la recarga del primer nivel y el movimiento con teclado."
      ],
      "limits": [
        "La prueba cubrió una escena con cámara fija y la opción -noraytracing. Los cambios llegaron a la rama main después de la versión 0.3.7."
      ],
      "performance": "La media subió de 11,00 a 21,55 FPS. Durante un minuto, las medias por intervalos de cinco segundos oscilaron entre 20,4 y 22,0 FPS. Windows · Ryzen 7 7700 · RTX 3070 Ti · 1080p · Vulkan · 3264×1836",
      "imageAlt": "Tutorial de salto de Severed Steel con una franja azul luminosa en la pared"
    },
    "astro-bot": {
      "status": "En juego · gráficos mejorados · FPS bajos",
      "headline": "Desenfoque del lugar del accidente corregido en el mismo proceso",
      "summary": "Los metadatos antiguos de borrado DCC eliminaban el resultado nítido de cómputo antes del bloom. Al activar, desactivar y reactivar su conservación en una misma ejecución Vulkan, el mundo se ve nítido, borroso y nítido de nuevo. Los efectos y las constantes de mezcla siguen activos. Pasan 606 pruebas GPU/Vulkan y 18 casos de GPU nativa.",
      "strengths": [
        "Los borrados RG16F DCC y la protección de texturas preparadas corrigen rutas de renderizado compartidas. Los shaders y efectos siguen activos.",
        "Superadas las pruebas nativas de conversión, sustitución por CPU y 64 configuraciones de sobrescritura completa de imágenes."
      ],
      "limits": [
        "Persisten 12 enlaces de almacenamiento sin resolver y unos 234,6 MiB de lecturas desde la GPU por fotograma. Las filas del perfil no muestran draws/dispatches rechazados ni cómputo no compatible. No se verifican niveles posteriores, corrección gráfica completa ni finalización."
      ],
      "performance": "Última escena del tutorial de movimiento: 5,33 FPS durante 30 segundos, cámara fija y animaciones de reposo. Sin mejora de velocidad demostrada ni nueva prueba de entrada de movimiento. Aviso de despertar con DualSense: 4,77 / 4,80 / 4,67 FPS con el arreglo activado/desactivado/activado, 30 segundos por intervalo. Es una corrección visual, no una aceleración ni una medición de movimiento libre. RTX 3070 Ti, Speed, perfil 1080p para la versión exacta; se mantienen HDR 2432×1368 y destinos finales 4K.",
      "imageAlt": "Primer tutorial de movimiento de ASTRO BOT con el mundo nítido, ASTRO y el marcador de objetivo"
    },
    "goat-simulator-3": {
      "status": "En juego · imagen invertida · FPS bajos",
      "headline": "Escena controlable de la granja alcanzada",
      "summary": "PPSA04158 v01.000.000: Con los archivos completos, la compilación de desarrollo existente supera la larga carga del mundo y la introducción del carro. Aparecen la cabra, la brújula y la misión Goat Castle; movimiento por teclado verificado.",
      "strengths": [
        "Funcionan los menús sin conexión, la creación del mundo y el movimiento. Se escriben partidas no vacías; responden la pausa y la rueda de gestos."
      ],
      "limits": [
        "La escena y el HUD siguen invertidos verticalmente tras cerrar la pausa; las transiciones duplican partes del cuadro. Persisten defectos de materiales, imágenes de almacenamiento 3D no compatibles y enlaces de recursos sin resolver. Audio, recarga de partidas, multijugador y finalización sin verificar."
      ],
      "performance": "Mediana de 1,8 FPS (1,7–1,8): 30 lecturas del contador de ventana durante 30,011 segundos sin movimiento. RTX 3070 Ti, salida 1080p, objetivos internos hasta 3200×1800, perfil Speed; cachés conservadas.",
      "imageAlt": "Escena controlable de Goat Simulator 3 en la granja con cabra, brújula y misión invertidas"
    },
    "minecraft-legends": {
      "status": "En juego · fallos gráficos graves",
      "headline": "Tutorial inicial alcanzado; movimiento verificado",
      "summary": "PPSA05510 v01.013.000: El renombrado real de archivos desbloquea la base de datos de la campaña. Un nuevo inicio de la compilación en desarrollo llega al héroe montado, los corazones de salud y el tutorial. El movimiento y los giros con teclado funcionan.",
      "strengths": [
        "Se verificaron el menú principal, la creación de campaña y la primera escena controlable del tutorial."
      ],
      "limits": [
        "Persisten colores e iluminación muy alterados, grandes zonas negras y texto incompleto. El inicio también registra errores de lectura de imágenes. No se verificaron la carga de partidas, la calidad del audio ni el juego completo."
      ],
      "performance": "No se realizó una medición prolongada de FPS en esta captura. RTX 3070 Ti, salida 1920×1080, perfil Speed; se conservaron las cachés existentes.",
      "imageAlt": "Tutorial de Minecraft Legends con héroe montado, corazones de salud, colores alterados y zonas negras"
    },
    "police-simulator-patrol-officers": {
      "status": "Intro/menú · fallos gráficos",
      "headline": "Creación de carrera y selección de distrito alcanzadas",
      "summary": "PPSA05831 v01.000.000: Funcionan el inicio, New Career y la confirmación del distrito. Un verde intenso corrompe el fondo del menú; la interfaz invertida y las copias recursivas dificultan elegir turno. No se verificó el juego en la calle.",
      "strengths": [
        "Se verificaron el control del menú con teclado y la creación del guardado de carrera."
      ],
      "limits": [
        "Corrupción gráfica grave; control en la calle, recarga del guardado y calidad sonora sin verificar."
      ],
      "performance": "Captura del menú: 16,3 FPS, lectura única. Selección de distrito corrupta: 8,2–9,9 FPS, mediana 9,2, 30 lecturas separadas por un segundo. RTX 3070 Ti, Speed, salida 1920×1080; objetivos internos hasta 2560×1440. No son FPS de juego.",
      "imageAlt": "Menú principal de Police Simulator con un fondo verde muy corrupto"
    },
    "monster-boy-and-the-cursed-kingdom": {
      "status": "En juego · fallos gráficos",
      "headline": "Primer nivel controlable alcanzado",
      "summary": "PPSA02787 v01.000.004: Tras corregir las consultas de puertos NGS2, las pulsaciones breves y los servicios de guardado, New Game guarda y carga el primer nivel. Se verificó el movimiento; persisten grandes polígonos negros.",
      "strengths": [
        "Funcionan el menú, la creación de partidas guardadas y el movimiento en el primer nivel."
      ],
      "limits": [
        "Defectos graves del fondo y del suelo; no se verificaron la partida completa, la recarga de la partida ni el sonido audible."
      ],
      "performance": "Primer nivel: 3,8–5,7 FPS, mediana 4,2; 30 lecturas del contador a intervalos de un segundo. RTX 3070 Ti, 1920×1080, Speed. Había compilación simultánea; no es una medición aislada.",
      "imageAlt": "Primer nivel de Monster Boy con interfaz, personaje, cabaña y polígonos negros"
    },
    "oxide-room-104": {
      "status": "Introducción · aviso GET UP · controles sin verificar",
      "headline": "Superada la pantalla negra tras Cruz con renderizado sin ray tracing",
      "summary": "PPSA07653 v01.000.000, compilación en desarrollo del 29 de octubre: el ejecutor selecciona -noraytracing de Unreal mediante un archivo de comandos virtual. Los archivos instalados no cambian; el inicio normal supera el bloqueo gráfico reproducido.",
      "strengths": [
        "La comparación llega a la introducción animada, los subtítulos y el aviso GET UP: más de 2.600 fotogramas sin detención de la cola ni fallo del invitado.",
        "Las capturas de memoria acotadas para punteros FLAT corrigen los primeros fallos de cómputo. Pasan las 326 pruebas GPU y las pruebas del archivo de comandos en carpetas y archivos comprimidos."
      ],
      "limits": [
        "El trazado de rayos completo aún falla en llamadas dinámicas de shaders y en la preparación BVH. No se han verificado el control del personaje, la progresión posterior, la corrección gráfica ni la calidad del sonido audible."
      ],
      "performance": "Muestras diagnósticas de la escena exigente: unos 0,6–0,7 s por fotograma, no un benchmark controlado de juego. RTX 3070 Ti, Vulkan, salida 1920×1080; objetivos internos hasta 3840×2160. Las capturas y la compilación afectaron partes de la prueba.",
      "imageAlt": "Logotipo de OXIDE Room 104 con GET UP y Options; imagen final exportada, no prueba del control del personaje"
    },
    "medieval-dynasty": {
      "status": "Menú principal · imagen invertida verticalmente",
      "headline": "El menú aparece, pero su imagen y texto están invertidos.",
      "summary": "PPSA07933 v01.413.001: El ejecutable llega al menú principal. Fondo, logotipo y opciones están invertidos verticalmente. Cruz automática no abre ningún nivel durante la prueba; juego sin verificar.",
      "strengths": [
        "Aparecen New Game, Load Game, Settings y Credits; no se registró guest fault."
      ],
      "limits": [
        "38 de 50 informes GPU contienen 72 enlaces storage sin resolver. Se desconoce su relación con la inversión. Navegación manual sin verificar.",
        "No se comprobaron los controles manuales, la calidad del audio, las partidas guardadas, la finalización ni la estabilidad prolongada."
      ],
      "performance": "Menú: mediana 32,3 FPS (28,8–33,2), 30 lecturas en 29,763 s. Destino interno máximo 1920×1080. No es una prueba de juego. Compilación en desarrollo del 11 de octubre; RTX 3070 Ti, salida 1920×1080, perfil Speed. Cachés conservadas y pulsaciones automáticas de Cruz activadas. El juego controla la resolución interna.",
      "imageAlt": "Menú de Medieval Dynasty con pueblo nevado, logotipo y texto invertidos verticalmente"
    },
    "charons-staircase": {
      "status": "Primera escena 3D · controles sin verificar",
      "headline": "La introducción ilustrada llega a la carretera del bosque.",
      "summary": "PPSA06603 v01.000.000: El ejecutable alcanza la primera carretera en 3D. Un fotograma de transición tarda 32,342 s, con 26,810 s en fallos de caché de pipelines gráficos. La escena se muestra; control y jugabilidad sin verificar.",
      "strengths": [
        "Se ven texto, árboles, iluminación y destellos; no se registró guest fault."
      ],
      "limits": [
        "63 de 64 informes GPU indican enlaces storage sin resolver, normalmente 72. No se ha aislado su efecto visual ni verificado la iluminación.",
        "No se comprobaron los controles manuales, la calidad del audio, las partidas guardadas, la finalización ni la estabilidad prolongada."
      ],
      "performance": "Bosque: mediana 9,1 FPS (8,0–9,3), 30 lecturas en 29,852 s. Cruz automática activa; destino interno máximo 3456×1944. No representa todo el juego. Compilación en desarrollo del 11 de octubre; RTX 3070 Ti, salida 1920×1080, perfil Speed. Cachés conservadas y pulsaciones automáticas de Cruz activadas. El juego controla la resolución interna.",
      "imageAlt": "Carretera inicial de Charon’s Staircase con árboles oscuros, luz intensa y destellos"
    },
    "pac-man-world-re-pac": {
      "status": "Introducción · título y condiciones",
      "headline": "Se alcanzan el vídeo y el título; el vídeo presenta colores incorrectos.",
      "summary": "PPSA06399 v01.000.002: El ejecutable inicializa Unity y llega al título y a las condiciones tras el vídeo inicial. Sus colores están muy distorsionados. Cruz automática alterna las pantallas iniciales; el juego no está verificado.",
      "strengths": [
        "Los 180 informes de fallos GPU tienen contadores en cero; no se registró guest fault."
      ],
      "limits": [
        "Los contadores en cero no prueban que los gráficos sean correctos. No se probó ningún nivel ni el control del personaje.",
        "No se comprobaron los controles manuales, la calidad del audio, las partidas guardadas, la finalización ni la estabilidad prolongada."
      ],
      "performance": "Transiciones iniciales: mediana de 9,55 FPS, 5,9–14,1 en 30 lecturas durante 29,927 s. Hubo actividad simultánea del lanzador; no es una prueba de escena fija ni de juego. Compilación en desarrollo del 11 de octubre; RTX 3070 Ti, salida 1920×1080, perfil Speed. Cachés conservadas y pulsaciones automáticas de Cruz activadas. El juego controla la resolución interna.",
      "imageAlt": "Logotipo PAC-MAN WORLD Re-PAC y aviso de Cruz sobre una isla oscura"
    },
    "keywe": {
      "status": "Playable · Completable",
      "headline": "Corregida la creación de partidas; se alcanza el tutorial inicial.",
      "summary": "Compilación en desarrollo del 30 de octubre, Vulkan: se corrigió la consulta de disponibilidad de la memoria de guardado y se añadió el módulo Dialogs.prx del juego a la carga diferida de complementos Unity. El panel vacío e inactivo se corrige sin parches específicos del juego.",
      "strengths": [
        "Playable · Completable, confirmado por el responsable del proyecto el 30 de octubre de 2026.",
        "La partida nueva se escribe en disco y sigue disponible tras reiniciar. La prueba llega al tutorial de la oficina postal con ambos kiwis e indicaciones de movimiento y salto."
      ],
      "limits": [
        "Esta prueba de desarrollo verifica la creación y recarga de partidas y el tutorial inicial. No repite una partida completa ni evalúa dos mandos o la calidad del audio."
      ],
      "performance": "RTX 3070 Ti, 1920×1080, Vulkan. El límite de diagnóstico de 30 FPS no es una medición ni una prueba prolongada de rendimiento.",
      "imageAlt": "Tutorial de KeyWe en la oficina postal con dos kiwis y comandos de movimiento, salto e impulso"
    },
    "super-woden-gp": {
      "status": "Menú principal · renderizado mejorado · jugabilidad sin verificar",
      "headline": "Texto del mapa restaurado en DirectX 12",
      "summary": "Compilación de desarrollo del 30 de octubre: las transferencias DMA_DATA ausentes dejaban los atlas de fuentes llenos de 0xCD. Su implementación restaura las etiquetas del mapa, los créditos y el texto INFO, incluidos los acentos franceses. Pasan las 48 pruebas D3D12 y las pruebas nativas de GPU. La repetición de 72,4 segundos llega al mapa sin fallos ni rechazos registrados; las carreras siguen sin verificarse.",
      "strengths": [
        "Las copias GPU aplican el volteo vertical antes de dibujar la interfaz posterior. Los dibujos a pantalla completa con búferes de vértices conservan la proyección y las UV del shader invitado.",
        "Pasan las 267 pruebas Vulkan y las comprobaciones nativas de renderizado. El último recorrido automatizado tiene contadores GPU-gap a cero y ningún fallo del invitado."
      ],
      "limits": [
        "Vulkan: La memoria sigue creciendo: una prueba anterior llegó a unos 15 GB; la final se limitó a 90 segundos y 8 GiB. No se ha demostrado la causa del bloqueo del PC.",
        "Carreras, controles manuales, calidad de audio, guardado y finalización sin verificar. No se confirma la corrección de los colores de las banderas."
      ],
      "performance": "DirectX 12, RTX 3070 Ti, 1920×1080. El límite diagnóstico de 30 FPS no es un resultado medido ni una prueba de carreras. Las pruebas anteriores de Vulkan aparecen por separado más abajo.",
      "imageAlt": "Mapa de Super Woden GP en DirectX 12 con etiquetas francesas, créditos y texto INFO legibles"
    },
    "arcade-spirits-the-new-challengers": {
      "status": "Menú principal · vídeo inicial · juego sin verificar",
      "headline": "Inicio corregido; mediana de 252,9 FPS en el menú principal.",
      "summary": "Compilación de desarrollo del 11 de octubre, PPSA06409 v01.000.000: cinco importaciones scePthreadSem ausentes usan ahora semáforos contadores reales y esperas del planificador. Python/Ren’Py se inicializa y el runner firmado muestra el menú principal. Un segundo arranque con Cross automático selecciona START y llega al vídeo inicial con subtítulos.",
      "strengths": [
        "START, LOAD, PREFS, PRIZES y ABOUT aparecen sobre la imagen del título; la repetición alcanza la introducción de Fist of Discomfort 2 Pro Tour.",
        "Los 517 informes de omisiones GPU del menú y los 278 de la repetición marcan cero, sin fallos del invitado ni rechazos de imágenes muestreadas."
      ],
      "limits": [
        "La navegación manual por el menú y el juego siguen sin verificarse: las pulsaciones breves de la herramienta de interfaz no aparecieron en los diagnósticos Pad.",
        "No se han probado la calidad del audio, la recuperación de partidas, la finalización ni la estabilidad prolongada. Cero omisiones reportadas no garantiza las escenas posteriores."
      ],
      "performance": "Menú: mediana de 252,9 FPS, rango de 221,1–272,3 FPS en 30 lecturas del contador de ventana a intervalos de un segundo, durante 29,939 segundos, con entrada automática desactivada. RTX 3070 Ti, salida solicitada de 1920×1080, objetivo interno de 3840×2160. La captura de la introducción muestra 200,3 FPS, una observación aislada. No son pruebas de rendimiento del juego ni una comparación antes/después.",
      "imageAlt": "Menú principal de Arcade Spirits con START, LOAD, PREFS, PRIZES y ABOUT sobre la imagen del título"
    },
    "arkanoid-eternal-battle": {
      "status": "Playable · Completable (Vulkan)",
      "headline": "Juego completo confirmado en Vulkan con buen rendimiento.",
      "summary": "7 de noviembre de 2026: el responsable del proyecto confirma que Arkanoid: Eternal Battle es totalmente jugable y se puede completar en Vulkan, con buenos FPS. PPSA06328 v01.002.000. Esto actualiza el resultado anterior limitado al menú; no se ha realizado una nueva partida completa automatizada.",
      "strengths": [
        "Juego completo confirmado en Vulkan con buen rendimiento."
      ],
      "limits": [
        "Este estado corresponde a Vulkan. Los resultados de DirectX 12 se registran por separado; el multijugador en línea no se ha vuelto a verificar."
      ],
      "performance": "El responsable informa de buenos FPS en el juego; no hay una nueva medición numérica. Medición histórica del menú Vulkan del 11 de octubre: Menú: mediana de 45,6 FPS, rango de 43,5–46,6 FPS en 30 lecturas del contador de ventana a intervalos de un segundo, durante 29,962 segundos. Las pulsaciones automáticas de Cross siguieron activas. Pantalla de título: 138–149 FPS observados, sin una medición de duración fija. RTX 3070 Ti, salida solicitada de 1920×1080, objetivo interno de 3840×2160. Son datos del menú, no del juego ni de una comparación antes/después.",
      "imageAlt": "Vulkan · 2026-10-11: Menú de modos de Arkanoid con las tarjetas Retro, Eternal Battle y Versus; contador a 45,2 FPS"
    },
    "raiden-iv-mikado-remix": {
      "status": "Playable · Completable",
      "headline": "Primer nivel, efectos audibles y menor coste de renderizado.",
      "summary": "Compilación en desarrollo del 17 de octubre: el grupo NGS2 admite 1024 voces de muestreo y la voz maestra. La decodificación ATRAC9 y la lectura de audio en memoria recuperan los efectos. Los pases compatibles y los descriptores de texturas reducen el trabajo del controlador.",
      "strengths": [
        "El primer nivel OverKill muestra la nave, enemigos, balas, terreno y HUD; se comprobaron la muerte y la continuación.",
        "El usuario confirma los sonidos de los botones. Los fotogramas revisados no registran fallos de dibujo o despacho ni operaciones de cómputo no compatibles."
      ],
      "limits": [
        "Playable · Completable es la clasificación asignada por el responsable del proyecto. Esta prueba no verifica completar el juego ni la estabilidad prolongada.",
        "La prueba de octubre reveló problemas con la música de fondo. La nueva prueba solo mide los FPS."
      ],
      "performance": "Raiden IV promedió 127,56 FPS en 1.800 fotogramas de la fase 1-1 sin límite de FPS en Windows a 1080p con una RTX 3070 Ti. El tramo más lento de 60 fotogramas bajó a 87,72 FPS, por debajo de 120 FPS.",
      "imageAlt": "Raiden IV con la nave, formación enemiga, balas y HUD; puntuación 14000"
    },
    "dead-cells": {
      "status": "Menú principal · primer nivel visible · jugabilidad sin verificar",
      "headline": "Se ven la primera sala, el personaje y el HUD; la música del menú ya produce una señal.",
      "summary": "Compilación de desarrollo del 11 de octubre, PPSA15552 v01.005.000: tras añadir ocho importaciones NGS2, dos correcciones comunes restauran el nivel visible y los datos de la música del menú. Las copias de pantalla completa respetan ahora la mezcla y conservan la escena iluminada. Las voces del sampler NGS2 personalizado aceptan formato, bloques y tono en lugar de mezclar silencio.",
      "strengths": [
        "Se ven la sala de los Aposentos de los Prisioneros, el personaje, el arma, el consejo del tutorial y el HUD.",
        "Los 101 informes periódicos registran cero fallos de draw/dispatch; la repetición no rechaza image_sample con InvalidStorageBinding."
      ],
      "limits": [
        "Pulsaciones automáticas de Cross iniciaron la partida; combate, progreso, guardado y sesiones largas no están probados.",
        "El audio del menú solo se confirma mediante niveles de mezcla, no por escucha. Las matrices de audio espacial y el panorama de canales siguen incompletos."
      ],
      "performance": "Siete lecturas del contador de ventana en la sala inicial: 59,2–68,1 FPS, incluidos 62,5 FPS durante la captura; no es una mediana de un intervalo fijo. Lecturas anteriores del menú: 71–72 FPS. RTX 3070 Ti, preajuste Speed y salida 1080p solicitada.",
      "imageAlt": "Dead Cells en los Aposentos de los Prisioneros con sala iluminada, personaje, tutorial y HUD"
    },
    "little-nightmares-enhanced-edition": {
      "status": "En juego · renderizado incompleto",
      "headline": "Guardar y cargar funciona; 3,73–4,46 FPS en la primera habitación.",
      "summary": "3 de octubre, PPSA10737 v01.004.000: las escrituras asíncronas conservan el progreso y un nuevo proceso carga la primera habitación al continuar. HTILE, las lecturas inmediatas de GPU agrupadas y cuatro hilos de copia reducen el coste de renderizado. Aún no se alcanzan 5 FPS.",
      "strengths": [
        "Verificados Nueva partida, movimiento, seguimiento de cámara y encendedor.",
        "Se escriben partidas no vacías y se cargan tras reiniciar el emulador."
      ],
      "limits": [
        "Persisten la iluminación oscura, los materiales reflectantes incorrectos y shaders FLAT/de intersección de rayos sin soporte.",
        "Fallos intermitentes del gestor de memoria pueden interrumpir el arranque; completar el juego y la estabilidad prolongada no están verificados."
      ],
      "performance": "Compilación actual con valores predeterminados: 4,46 FPS junto a la maleta y 3,73 FPS tras avanzar a la derecha, 30 segundos sin pausa por muestra. RTX 3070 Ti, salida 1080p, preset Speed y modo Performance del juego; resolución interna controlada por el juego. Los 2,16 FPS anteriores no se midieron en la misma posición. No se alcanzan 5 FPS.",
      "imageAlt": "Six junto a la maleta en la primera habitación; persisten iluminación oscura y materiales reflectantes incorrectos"
    },
    "gta-iii-definitive-edition": {
      "status": "En juego · movimiento verificado",
      "headline": "Inicio sin caché desde el lanzador verificado; reflejos verdes corregidos.",
      "summary": "Versión de desarrollo del 10 de octubre, PPSA03527 v1.007: el ejecutable instalado y firmado llega automáticamente al menú tras los dos vídeos de inicio, sin las cachés del emulador. Give Me Liberty muestra al personaje, el coche, el puente, el HUD y el minimapa. El orden correcto de las escrituras de búferes e imágenes elimina el relleno verde observado en los reflejos; el análisis compartido de shaders reduce el trabajo repetido de CPU.",
      "strengths": [
        "El lanzador real llega al menú sin caché y sin saltar los vídeos; una partida nueva carga la primera misión.",
        "Se han verificado el movimiento con teclado y los cambios de dirección."
      ],
      "limits": [
        "La escena inicial no registra errores de dibujo ni de despacho de cómputo, ni enlaces de recursos de almacenamiento sin resolver; los shaders posteriores y los demás defectos visuales no se han revisado por completo.",
        "El 11 de octubre se notificaron sombras de coches y objetos que siguen al personaje y sombras duplicadas del personaje. Su reproducción y corrección están pendientes. También se investiga una llamada rechazada durante la inicialización con solo un shader de vértices.",
        "No se han verificado la finalización del juego, la estabilidad prolongada, la recuperación de partidas ni la corrección del audio."
      ],
      "performance": "Mediciones del 10–11 de octubre en la posición inicial: 7,37 FPS con el ejecutable instalado tras iniciar sin caché y 8,27 FPS tras indexar el análisis escalar de uniformes. Cada intervalo dura 30 segundos sin pausa. Una muestra posterior de 7,10 FPS con movimiento del usuario se excluye de la comparación con cámara fija. Performance, Bloom/Motion Blur desactivados, Classic Lighting activado; salida 1080p, resolución interna controlada por el juego. El tráfico y la hora varían. Los cambios posteriores del índice de búferes y las claves compactas de variantes esperan una medición sin intervención; todavía no se han confirmado 10 FPS.",
      "imageAlt": "Personaje y coche de GTA III en Callahan Bridge tras verificar el inicio sin caché desde el lanzador y corregir los reflejos"
    },
    "subnautica-below-zero": {
      "status": "Jugable · Se puede completar",
      "headline": "Una partida nueva llega a la zona inicial; se verificaron la cámara y el movimiento.",
      "summary": "Repetición del 3 de octubre, PPSA02457 v1.022.125: el ejecutable instalado restaura la partida Survival y muestra el lugar nevado del accidente y el HUD. Se mide la versión actual tras los cambios compartidos del renderizador para GTA III; esta prueba no añade correcciones nuevas.",
      "strengths": [
        "Verificados: partida nueva, introducción, mundo, cámara y desplazamiento."
      ],
      "limits": [
        "Persisten iluminación oscura, defectos gráficos y pausas largas.",
        "El recorrido completo, la corrección del audio y la estabilidad prolongada siguen sin verificarse."
      ],
      "performance": "Nuevo proceso, mismo ejecutable y partida Survival: menú a 15,50 FPS; dos mediciones de 30 segundos sin pausa y con cámara fija a 12,70 y 8,50 FPS, 10,60 FPS combinados. Salida 1080p, Speed, cachés calientes. No hubo una parada de diez segundos en estos intervalos, pero persisten retrasos más cortos. El inicio anterior dio 9,52 FPS de media. Es variación entre pruebas, no una nueva optimización; no se alcanzan los 30 FPS.",
      "imageAlt": "Lugar nevado del accidente y HUD de supervivencia de Subnautica: Below Zero en la medición del 3 de octubre"
    },

    "terminator-2d-no-fate": {
      status: "Jugable · Completable",
      headline: "Terminado sin ningún problema reportado.",
      summary:
        "El responsable del proyecto completó este juego. Fondos, personajes, HUD, texturas y colores salen como se pretendía, y desde la confirmación del 8 de septiembre es el título de referencia más estable del proyecto.",
      strengths: [
        "Una partida completa sin defectos reportados.",
        "El alfa de las texturas, el orden de canales y el muestreo sRGB conservan el balance de color previsto.",
        "HUD y arte de personajes se dibujan con limpieza de principio a fin.",
      ],
      limits: [
        "Los tiempos por fotograma siguen variando con la escena en vez de mantenerse fijos.",
      ],
      performance:
        "Ya en caliente, los fotogramas de arranque caen entre 22 y 65 ms en el equipo de referencia.",
      imageAlt:
        "Terminator 2D: No Fate, partida con el personaje, el HUD y una escena desértica, renderizada por PS5PCEM",
    },

    "asterix-obelix-slap-them-all": {
      status: "Jugable · Completable",
      headline: "Terminado de principio a fin, con intro e interfaz correctas.",
      summary:
        "Partida completa confirmada. El juego y la interfaz se dibujan del lado correcto, y la intro se reproduce. La composición final a pantalla completa se queda en la GPU, y la salida conserva la orientación de la ventana invitada sin copiar un fotograma a través de la memoria del anfitrión.",
      strengths: [
        "Partida completa confirmada por el responsable.",
        "El vídeo de intro se reproduce, y juego e interfaz están correctamente orientados.",
        "Una sesión de desarrollo de 3.000 presentaciones acabó sin un solo envío rechazado.",
      ],
      limits: [
        "El coste por fotograma depende de la densidad de la escena en vez de estar fijado.",
      ],
      performance: "Prueba de desarrollo del 9 de octubre: mediana de 46,45 → 162,20 FPS en la escena inicial inmóvil, muestras del contador de ventana de 30 segundos, salida 1080p, RTX 3070 Ti. Niveles posteriores sin medir.",
      imageAlt:
        "Asterix & Obelix: Slap Them All!, partida en un bosque con el HUD y un cartel GO, renderizada por PS5PCEM",
    },

    "cat-quest-iii": {
      status: "Jugable · Completable",
      headline:
        "Terminado, con menús, diálogos y relieve de la isla bien dibujados.",
      summary:
        "Partida completa confirmada. Menús, cartas de aventura, diálogos, relieve de la isla y colores son correctos en las escenas capturadas. Hizo falta corregir la orientación del mundo, las pasadas de solo plantilla, la correspondencia de interpolantes AGC y el orden de canales en la salida.",
      strengths: [
        "Partida completa confirmada por el responsable.",
        "La lista de idiomas conserva su texto y lo recorta dentro de su panel en vez de quedar cubierta.",
        "La selección de aventura muestra el arte de las ranuras, las etiquetas, los botones de añadir y las flechas de desplazamiento.",
      ],
      limits: [
        "El límite que queda es la tasa de fotogramas en la isla inicial, no la corrección del render.",
      ],
      performance:
        "Las muestras de la isla inicial tienen una mediana de 124 ms, alrededor de 8 FPS, frente a unos 148 ms antes del trabajo de optimización.",
      imageAlt:
        "Cat Quest III, partida en la isla con el HUD, montañas y mar azul, renderizada por PS5PCEM",
    },

    "dreaming-sarah": {
      status: "Jugable · Completable (Vulkan)",
      headline: "Jugable con Vulkan; DirectX 12 ya llega al menú principal.",
      summary:
        "Compilación de desarrollo del 7 de noviembre: DirectX 12 dibuja el menú principal tras corregir el rechazo de rectángulos de tipo 17. La partida, el control del personaje y los FPS con DirectX siguen sin verificar. El estado jugable/completable y las mediciones anteriores corresponden a Vulkan. La compilación de desarrollo del 10 de octubre carga rangos de vértices comprobados en lugar de búferes de sprites sobredimensionados. Las transferencias bajan de unos 78 a 4,9 MiB por fotograma inicial. Se verifican movimiento, salto y la siguiente pantalla de plataformas; se conserva el informe anterior de finalización.",
      strengths: [
        "Partida completa confirmada por el responsable.",
        "Inicio, 60 segundos: mediana 198.25 FPS, intervalo 187.8–203.2. Tras despertar: 197.25 FPS; siguiente pantalla: 144.35 FPS (30 segundos cada una).",
        "Título animado, escenas del mundo y PNJ se dibujan todos correctamente.",
      ],
      limits: [
        "Muestras del contador de ventana en RTX 3070 Ti con salida 1080p y audio activo; no demuestran un mínimo para todo el juego.",
        "La carga exigió restaurar eboot.bin y sce_module/libc.prx desde las copias que dejó el parcheador de eboot de la propia copia, que había truncado ambos.",
      ],
      performance:
        "Vulkan, 2026-10-10: Inicio, 60 segundos: mediana 198.25 FPS, intervalo 187.8–203.2. Tras despertar: 197.25 FPS; siguiente pantalla: 144.35 FPS (30 segundos cada una).",
      imageAlt:
        "Bosque inicial de Dreaming Sarah tras limitar la carga de vértices",
    },

    "jurassic-park-classic-games-collection": {
      status: "Jugable · Completable",
      headline:
        "Inicio restaurado; primer nivel verificado de nuevo.",
      summary:
        "El juego vuelve a iniciar con el commit de desarrollo a3d371e. La prueba del 8 de octubre de 2026 completó dos inicios, llegó al primer nivel y confirmó que el mapa responde al teclado. Se conserva el informe anterior del desarrollador que confirma una partida completada.",
      strengths: [
        "La versión de desarrollo del 8 de octubre construye el atlas de fuentes y llega al primer nivel.",
        "Partida completa confirmada por el responsable.",
        "La selección muestra carátulas, flechas de navegación y una vista previa animada.",
        "El render de arranque, el logotipo del título y la petición de confirmación son correctos.",
      ],
      limits: [
        "Recorrer las vistas previas de vídeo una y otra vez puede agotar un grupo de descriptores de AvPlayer, tras lo cual las vistas posteriores se congelan.",
        "El coste por fotograma varía según el juego de la colección y el hardware.",
      ],
      performance:
        "Las mediciones anteriores de las pantallas de título y selección rondaban los 27 y 33 ms por fotograma. La prueba del 8 de octubre verificó el inicio y el primer nivel; no se realizó un nuevo benchmark de FPS.",
      imageAlt:
        "Primer nivel de Jurassic Park en las puertas del parque tras corregir el inicio del atlas de fuentes, renderizado por PS5PCEM",
    },

    "jets-n-guns-2": {
      "status": "Jugable · Completable",
      "headline": "Terminado, con niveles, HUD, puntuación y parallax todos correctos.",
      "summary": "La música y los efectos usan ahora flujos de salida independientes. La corrección de desarrollo del 9 de octubre también conserva el orden PCM al recuperarse de una cola vacía y es posterior a 0.3.4. El desarrollador confirmó una partida completa el 15 de septiembre.",
      "strengths": [
        "Partida completa confirmada por el responsable.",
        "Niveles, HUD, puntuación, enemigos y capas de parallax se dibujan todos correctamente.",
        "La música y los efectos ya no compiten por un dispositivo de salida."
      ],
      "limits": [
        "La grabación final del menú de 30 segundos conserva un intervalo silencioso de 30 ms; su causa no está determinada.",
        "Superadas las pruebas breves de audio en menú y combate; no se midieron la latencia total ni la estabilidad prolongada."
      ],
      "performance": "El contador en combate mostró 35,7–45,8 FPS el 9 de octubre. Los antiguos 11–14 FPS corresponden a otra versión y escena; no es una comparación controlada de rendimiento. DirectX 12, 7 de noviembre: menú a 1.22 FPS durante 32.801 s; jugabilidad sin nueva verificación.",
      "imageAlt": "Combate en Pirate Base durante la prueba de audio del 9 de octubre"
    },

    "the-precinct": {
      status: "Menú de título, películas de intro y un primer fotograma en el motor",
      headline:
        "Reproduce las dos películas de intro, dibuja el menú de título y entra en la carga en frío del mundo.",
      summary:
        "El grafo invitado completo de seis imágenes se enlaza, los complementos de Unity arrancan, y las dos películas de intro observadas se reproducen como vídeo 4K sincronizado con sonido estéreo de 48 kHz. El arte del título y una confirmación NEW GAME legible se dibujan, y mantener Triángulo inicia la carga del mundo. Una sesión anterior protegida produjo el primer fotograma de juego verificado en el motor.",
      strengths: [
        "Las dos películas de intro se reproducen como vídeo 3840×2160 sincronizado con sonido estéreo de 48 kHz.",
        "El arte completo del título en 1920×1080 y una confirmación NEW GAME legible se dibujan.",
        "La entrega de excepciones a un hilo objetivo completa el apretón de manos de parada global de Unity.",
      ],
      limits: [
        "La primera transición al mundo sigue tardando minutos: traducción de shaders en el primer uso, compilación de pipelines por el controlador, envío sincrónico y preparación de recursos cuestan todos caro.",
        "Se retiró un apaño del compilador propio de este título a favor de la ruta general de shaders, así que la transición necesita una validación nueva de principio a fin antes de afirmar nada sobre jugabilidad.",
      ],
      performance:
        "El fotograma de carga del mundo mide ahora 2,1 s frente a 5,1 s, desde que la recuperación de descriptores dejó de repetir el prólogo de cada kernel por cada recurso que nombra.",
      imageAlt:
        "The Precinct, menú de título con la confirmación NEW GAME, renderizado por PS5PCEM",
    },

    "ghost-of-yotei": {
      status:
        "Reproducción de intro · avisos de bonus · calibración de brillo · llega a escenas de juego · no jugable",
      headline:
        "Los menús y el árbol se muestran, con defectos visibles y una tasa de imágenes muy baja.",
      summary:
        "Se muestran carga, avisos de bonificación, calibración de brillo y árbol con ajustes. Pruebas anteriores llegaron a una cinemática incompleta después del árbol. La repetición del 13 de octubre mide 1,27 FPS en árbol/ajustes; persisten defectos gráficos y pausas largas de compilación. Esta investigación no llegó al control del personaje.",
      strengths: [
        "Las películas de intro van a unos 30 FPS nativos, con el sonido empezando a la par que la pista.",
        "El indicador de carga, los avisos de bonus y la pantalla de calibración con la imagen del lobo, el deslizador y el aviso se dibujan todos.",
        "Escenas 3D tardías, incluida la del árbol, llegan a la pantalla con la música del menú audible.",
      ],
      limits: [
        "El control del personaje sigue sin verificarse.",
        "Persisten rayas brillantes, iluminación incompleta y vinculaciones de recursos sin resolver.",
        "La compilación inicial, las grandes transferencias y el alto uso de memoria ralentizan las transiciones.",
        "El bloqueo previo de BVH sigue abierto; la sincronización adicional de las capturas impide confirmar estabilidad en ejecuciones normales.",
      ],
      performance:
        "13 de octubre: 38 fotogramas presentados en 30,001 segundos (1,27 FPS), árbol/ajustes, RTX 3070 Ti, salida 1080p. Un fotograma con compilación inicial tarda 461,2 segundos, de los cuales 433,5 corresponden a crear pipelines gráficos y de cómputo. Son intervalos distintos, no una comparación controlada. No se ha medido una mejora de FPS con el último cambio de memoria.",
      imageAlt:
        "Aviso Digital Deluxe Bonus de Ghost of Yōtei, renderizado por PS5PCEM",
    },

    "quake-ii-2023": {
      status: "Jugable · Completable",
      headline: "Terminado, con iluminación, modelos y armas restaurados.",
      summary:
        "Confirmado jugable el 16 de septiembre de 2026 y revisado el 25 de septiembre como PPSA09477 v1.003. La iluminación de los niveles, las texturas, las armas y los PNJ están visibles: el mundo oscuro y los modelos ausentes de compilaciones anteriores quedan resueltos en la partida observada. Menús, HUD y mando funcionan todos.",
      strengths: [
        "Partida completa confirmada por el responsable, con el render revisado después.",
        "Iluminación, texturas, armas y modelos de PNJ aparecen; los defectos anteriores de mundo oscuro y geometría ausente han desaparecido.",
        "Menús, HUD y entrada de mando se comportan correctamente.",
      ],
      limits: [
        "Los combates cargados siguen muy por debajo de los picos, así que las cifras altas no son un suelo.",
        "El trabajo de rendimiento continúa.",
      ],
      performance:
        "El responsable informa de picos de 60–70 FPS en escenas ligeras, mientras los combates cargados siguen notablemente más lentos. La reutilización de búferes y los borrados por GPU redujeron el coste de las transferencias.",
      imageAlt:
        "Quake II, partida con un nivel iluminado, enemigos visibles y el arma del jugador, renderizada por PS5PCEM",
    },

    reanimal: {
      status: "Menú de título animado en 4K, con etiquetas incompletas",
      headline:
        "Reproduce la secuencia del logotipo y sostiene el grafo de render del menú de título animado.",
      summary:
        "Los módulos nativos y de firmware observados se resuelven, la secuencia del logotipo de la compañía se reproduce, y el menú de título animado en 3840×2160 sigue dibujándose. El fondo con la boya, el logotipo, los reflejos del agua y el aviso SELECT están visibles; las etiquetas de las opciones del menú, no.",
      strengths: [
        "La secuencia del logotipo de la compañía se reproduce y el menú de título animado en 4K se sostiene.",
        "Los búferes intermedios estrechos de la interfaz de Unity ya no sustituyen a la salida completa.",
        "Los atlas de fuentes R8 dinámicos invalidan correctamente las imágenes muestreadas obsoletas.",
      ],
      limits: [
        "Las etiquetas centrales del menú quedan reducidas a pequeñas marcas rojas, así que la navegación y el paso al juego no están verificados.",
        "Rendimiento y estabilidad en sesiones largas no están medidos, y no se afirma jugabilidad.",
      ],
      imageAlt:
        "Menú de título animado de REANIMAL con etiquetas incompletas, renderizado por PS5PCEM",
    },

    "ritas-rewind": {
      status: "Jugable · Completable",
      headline:
        "Terminado, desde la secuencia de la distribuidora hasta el juego en el Command Center.",
      summary:
        "Confirmado jugable el 24 de septiembre de 2026. La secuencia de la distribuidora, el menú de título y el juego se dibujan y responden al mando; la captura muestra al Ranger rojo en la fase de entrenamiento del Command Center con HUD, barra de vida, objetivos e indicaciones de botones.",
      strengths: [
        "Partida completa confirmada por el responsable.",
        "Las fibras cooperativas nativas conservan intactas las pilas invitadas suspendidas.",
        "La implementación exacta de V_SAD_U32, V_MUL_HI_I32 y V_CVT_FLR_I32_F32 eliminó el shader de diagnóstico de reserva.",
      ],
      limits: [
        "La composición CRT invitada exacta sigue produciendo ruido en el equipo de referencia, así que una ruta de reserva muy ajustada por firma de shader escala la escena 4× en RGBA8 antes del posprocesado.",
      ],
      performance:
        "La intro mantiene unos 13–20 ms por fotograma. Los fotogramas densos tras el menú, de unas 255 llamadas de dibujo, cuestan cerca de 470 ms, sobre todo por la preparación repetida de búferes invitados.",
      imageAlt:
        "Mighty Morphin Power Rangers: Rita's Rewind, partida con el Ranger rojo en el Command Center, renderizada por PS5PCEM",
    },

    "big-helmet-heroes": {
      status: "El menú principal y el tutorial se dibujan · jugabilidad sin verificar",
      headline:
        "Llega a un menú principal correcto y a una escena de tutorial, con fotogramas de un solo dígito.",
      summary:
        "El título pasa de su intro a un menú principal bien dibujado con modelos de personajes, texturas, iluminación y colores, y de ahí a una escena de tutorial. Las correcciones cubrieron el direccionamiento de texturas Gen5 de una sola muestra, los destinos de render en capas y el orden de canales en la salida. El juego en sí no está verificado.",
      strengths: [
        "Un menú principal correcto con modelos, texturas, iluminación y colores.",
        "La escena de tutorial se dibuja tras corregir los bloqueos de arranque y de carga.",
        "La salida es un 1080p limpio, aunque los destinos internos pueden ser mayores.",
      ],
      limits: [
        "Jugabilidad, recuperación de partidas guardadas y estabilidad en sesiones largas están todas sin verificar.",
        "Quedan artefactos visuales, y las copias, la preparación de recursos y las esperas de GPU siguen siendo caras.",
        "No se alcanzan 15 FPS estables en el menú.",
      ],
      performance: "Mediana del menú: 9,4 FPS (9,0–9,5), antes 4,9 FPS; 45 muestras del contador de ventana a intervalos de un segundo tras el calentamiento. RTX 3070 Ti, salida 1080p, resolución interna controlada por el juego. Todas las muestras quedan por debajo de 15 FPS. Tutorial no medido de nuevo.",
      imageAlt: "Menú de Big Helmet Heroes con personajes, textos legibles y hierba naranja densa",
    },

    "tetris-effect-connected": {
      status:
        "Logotipos de desarrolladores · pantalla de licencia legible · selección del modo Journey · juego sin verificar",
      headline:
        "Logotipos, pantalla de licencia y selección de Journey se dibujan, mucho más rápido que antes.",
      summary:
        "Verificado el 24 de septiembre de 2026 con PPSA07923 v2.000.022. Una composición traducida sustituyó los antiguos reemplazos 4K especulativos, y las páginas de licencia y menú ya se dibujan sin la interfaz duplicada ni la costura vertical de compilaciones anteriores. Ambas pantallas además salieron bastante más baratas.",
      strengths: [
        "La pantalla de licencia y los menús se dibujan sin interfaz duplicada ni frontera vertical de escena.",
        "Publicar rellenos lineales de metadatos, con borrados DCC R11G11B10 y RGB10A2, eliminó las copias de interfaz acumuladas.",
        "Un perfil de 128 destinos conserva el conjunto de trabajo de unos 100 adjuntos en vez de saturar una caché menor.",
      ],
      limits: [
        "Elementos oscuros de la interfaz y un enlace de textura de cómputo sin resolver siguen abiertos.",
        "La reproducción de vídeo posterior falla en el decodificador H.264 invitado.",
        "La estabilidad en sesiones largas y la jugabilidad no están establecidas.",
      ],
      performance:
        "La mediana de los fotogramas de licencia bajó de 235 ms a 159 ms, de unos 4,3 a 6,3 FPS. Los fotogramas muestreados de Journey bajaron de 1127–1276 ms a 318–396 ms.",
      imageAlt:
        "Un fotograma temprano de partículas de Tetris Effect, renderizado por PS5PCEM",
    },

    "propagation-paradise-hotel": {
      status:
        "Monta su paquete, abre el archivo de shaders, envía el primer búfer de comandos",
      headline: "Completa el arranque de Unreal hasta su primer envío.",
      summary:
        "El paquete de Unreal de 8,8 GiB se monta, el arranque de ICU y de la configuración se completa, el archivo global de shaders precompilado se abre, se crean los shaders AGC y se envía el primer búfer de comandos. No se afirma nada sobre un fotograma presentado.",
      strengths: [
        "El paquete de Unreal de 8,8 GiB se monta y el arranque del motor se completa.",
        "El archivo global de shaders precompilado se abre y se crean los shaders AGC.",
        "El primer búfer de comandos llega al envío.",
      ],
      limits: [
        "La etapa es anterior a los constructores de paquetes de sincronización actuales y necesita una sesión nueva.",
        "La salida VR no tiene puente a unas gafas en el anfitrión, así que no hay nada a lo que presentar.",
      ],
    },

    "pistol-whip": {
      status: "Carga sus módulos VR y luego los archivos de Unity",
      headline: "Llega hasta la carga de los archivos de datos de Unity.",
      summary:
        "El complemento nativo de PS VR2 y el módulo Burst se cargan ambos, y el título empieza a cargar sus archivos de datos de Unity. Todo lo que viene después depende de un soporte de VR que el proyecto ha aplazado a propósito.",
      strengths: [
        "El complemento nativo de PS VR2 y el módulo Burst se cargan correctamente.",
        "Empieza la carga de los archivos de datos de Unity.",
      ],
      limits: [
        "El soporte de gafas, seguimiento, mandos y OpenXR en el anfitrión está aplazado a propósito.",
      ],
    },
  },

  history: {
    "jets-d3d12-performance-20261107": {
      "title": "DirectX 12: menos lecturas de vuelta, menú a 1.22 FPS",
      "summary": "La compilación en desarrollo del 7 de noviembre conserva el orden de dibujo entre comandos acquire de GPU, usa copias paralelas y amplía la caché de superficies. El menú registra 1.22 FPS (40 imágenes / 32.801 s), frente a los 0.7–0.8 FPS observados antes. La salida sigue siendo 3840×2160. Pasan las 51 pruebas D3D12 y las pruebas nativas de GPU. Las transferencias y expulsiones de caché siguen limitando el rendimiento; la jugabilidad en DirectX no está verificada. El estado jugable y completable corresponde a Vulkan.",
      "imageAlt": "DirectX 12: menos lecturas de vuelta, menú a 1.22 FPS"
    },
    "dreaming-sarah-d3d12-startup-20261107": {
      "title": "DirectX 12: inicio corregido y menú principal verificado",
      "summary": "Compilación de desarrollo del 7 de noviembre: DirectX 12 dibuja el menú principal tras corregir el rechazo de rectángulos de tipo 17. La partida, el control del personaje y los FPS con DirectX siguen sin verificar. El estado jugable/completable y las mediciones anteriores corresponden a Vulkan. Superados los 51 tests de D3D12 y toda la batería nativa de GPU; se conservan el cuarto vértice del shader invitado y sus atributos.",
      "imageAlt": "Menú principal de Dreaming Sarah renderizado con DirectX 12 tras corregir los rectángulos"
    },
    "arkanoid-d3d12-startup-20261107": {
      "title": "DirectX 12: inicio y menú restaurados",
      "summary": "Compilación de desarrollo del 7 de noviembre: LOD explícito, filtros anisotrópicos min/mag compatibles y texturas BC7 nativas corrigen las interrupciones del inicio. DirectX 12 muestra la pantalla de título y la selección de modo. Pasan las 51 pruebas D3D12 y toda la batería GPU, incluidas 544 comparaciones de filtrado. Jugabilidad, finalización y audio en DirectX siguen sin verificar; Playable · Completable corresponde a Vulkan. El menú sigue siendo muy lento; es una corrección del inicio, no un resultado de rendimiento.",
      "imageAlt": "Captura DirectX 12: selección de modo de Arkanoid con los gráficos restaurados"
    },
    "arkanoid-vulkan-playthrough-20261107": {
      "title": "Vulkan: jugable y completable",
      "summary": "7 de noviembre de 2026: el responsable del proyecto confirma que Arkanoid: Eternal Battle es totalmente jugable y se puede completar en Vulkan, con buenos FPS. PPSA06328 v01.002.000. Esto actualiza el resultado anterior limitado al menú; no se ha realizado una nueva partida completa automatizada."
    },
    "big-helmet-heroes-d3d12-startup-20261105": {
      title: "DirectX 12: corregidos dos bloqueos de inicio",
      summary: "La compilación de desarrollo del 5 de noviembre ejecuta operaciones de imágenes en shaders de cómputo y admite salida SDR empaquetada de 10 bits. Big Helmet Heroes presenta el primer fotograma negro y luego se detiene por los metadatos de borrado rápido CMASK no compatibles. Aún no llega al menú ni al juego; no se ha demostrado una mejora de FPS. Pasan los 50 tests D3D12 y la prueba nativa completa de GPU. El resultado anterior de Vulkan no cambia.",
    },
    "jets-d3d12-startup-20261105": {
      "title": "Inicio corregido en DirectX 12",
      "summary": "La compilación en desarrollo del 5 de noviembre corrige MissingDepthTarget en el primer dibujo de color al respetar los formatos de profundidad/stencil desactivados. DirectX 12 nativo llega al menú principal animado; pasan las 50 pruebas y la suite completa de GPU. En 149,6 segundos se alcanza el fotograma registrado 108; el renderizado sigue siendo lento. No se verificaron jugabilidad, calidad de audio ni finalización en DirectX. Playable · Completable sigue siendo el resultado de Vulkan.",
      "imageAlt": "Menú principal de Jets 'n' Guns 2 en DirectX 12 tras corregir el inicio"
    },
    "astro-bot-dcc-movement-20261101": {
      "title": "Vulkan: tutorial de movimiento nítido, 5,33 FPS",
      "summary": "La misma ejecución reconoce la sacudida del DualSense y llega al tutorial de movimiento en tercera persona con el marcador de objetivo. El responsable también observa corregido el desenfoque en la ventana del juego. Con cámara fija se registran 160 fotogramas en 30,000633 segundos: 5,33 FPS. La imagen sigue nítida. Tres muestras del perfil no muestran draws/dispatches rechazados ni cómputo no compatible; quedan 12 enlaces de almacenamiento sin resolver y 234,6 MiB de lecturas GPU por fotograma. No es una comparación de aceleración ni una nueva verificación de entrada de movimiento.",
      "imageAlt": "Primer tutorial de movimiento de ASTRO BOT con el mundo nítido, ASTRO y el marcador de objetivo"
    },
    "astro-bot-compute-dcc-20261101": {
      "title": "Desenfoque del lugar del accidente corregido en el mismo proceso",
      "summary": "Los metadatos antiguos de borrado DCC eliminaban el resultado nítido de cómputo antes del bloom. Al activar, desactivar y reactivar su conservación en una misma ejecución Vulkan, el mundo se ve nítido, borroso y nítido de nuevo. Los efectos y las constantes de mezcla siguen activos. Pasan 606 pruebas GPU/Vulkan y 18 casos de GPU nativa. Aviso de despertar con DualSense: 4,77 / 4,80 / 4,67 FPS con el arreglo activado/desactivado/activado, 30 segundos por intervalo. Es una corrección visual, no una aceleración ni una medición de movimiento libre. RTX 3070 Ti, Speed, perfil 1080p para la versión exacta; se mantienen HDR 2432×1368 y destinos finales 4K. Persisten 12 enlaces de almacenamiento sin resolver y unos 255,9 MiB de lecturas desde la GPU por fotograma. Las filas del perfil no muestran draws/dispatches rechazados ni cómputo no compatible. No se verifican niveles posteriores, corrección gráfica completa ni finalización.",
      "imageAlt": "Lugar del accidente de ASTRO BOT nítido con el aviso de DualSense tras restaurar la conservación DCC"
    },
    "astro-bot-blend-constants-20261101": {
      "title": "Vulkan: conservar la escena al aplicar bloom",
      "summary": "El paso de bloom pedía una constante de mezcla de destino de 0,9, pero Vulkan usaba cero y descartaba la escena nítida. Ahora el renderizador transmite las cuatro constantes del juego y reutiliza las canalizaciones cuando cambian. Los efectos siguen activos. Pasan las 605 pruebas GPU/Vulkan y las comprobaciones nativas de GPU. Falta comparar la imagen en el lugar del accidente; no se afirma una mejora de FPS. Seguimiento: las constantes de mezcla por sí solas no eliminaron el desenfoque. También se identificaron borrados DCC obsoletos; la entrada de cómputo/DCC documenta esa corrección."
    },
    "astro-bot-uniform-samplers-20261101": {
      "title": "Vulkan: resolución de samplers condicionales",
      "summary": "Un sampler sin resolver provocaba el rechazo de un draw en el lugar del accidente. Ahora se demuestra la elección de ramas uniformes con las entradas actuales del shader, sin adivinar samplers ni omitir draws. Pasan los 603 tests GPU/Vulkan y la compilación; la reproducción privada del shader resuelve el sampler. El nuevo ejecutable llega al título. La imagen y el rendimiento en el lugar del accidente aún no están verificados; no se afirma que el desenfoque esté corregido."
    },
    "astro-bot-crash-site-copies-20261101": {
      "title": "Vulkan: control en la zona del accidente y coste de transferencias",
      "summary": "Se confirmó el control tras agitar el DualSense y mover el stick izquierdo. Cuatro intervalos de juego sin movimiento dieron 4,67–5,16 FPS; agrupar las transferencias de finalización no demostró una mejora en el juego. Persisten un desenfoque intenso, un draw fallido por fotograma perfilado y 12 enlaces de almacenamiento sin resolver. Las copias CPU grandes y contiguas usan el grupo de trabajadores existente; se conservan las rutas de un participante y de filas con relleno. Pasan las 601 pruebas GPU/Vulkan. Acelerar copias aisladas no demuestra más FPS. La comparación del título ya calentado dio 12,67 frente a 12,69–12,71 FPS, sin mejora global significativa demostrada. Una comparación posterior en el mismo proceso, con la ayuda de movimiento visible, midió 5,51 / 5,56 / 5,56 / 5,44 FPS (desactivado/activado/activado/desactivado), aproximadamente +1,4 % en esa serie. Las lecturas desde la GPU siguieron en 234,6 MiB por fotograma.",
      "imageAlt": "ASTRO controlable en la zona del accidente; persiste el desenfoque de la escena"
    },
    "astro-bot-linear-readbacks-20261101": {
      "title": "Vulkan: lecturas de imágenes agrupadas, +0,95 % en el título",
      "summary": "Los resultados independientes comparten una transferencia GPU antes de señalar su finalización. Las pruebas nativas con tres imágenes reducen los envíos de 4 a 2 conservando los datos de CPU; las regiones solapadas mantienen la ruta anterior. Pasan los 271 tests Vulkan. Cuatro intervalos de 45 segundos repiten 11,71 FPS sin agrupación y 11,82 con ella. Persisten el volumen leído y 12 enlaces de almacenamiento sin resolver. Aún no se ha medido una mejora durante el juego.",
      "imageAlt": "Pantalla de título de ASTRO BOT tras agrupar lecturas de imágenes lineales"
    },
    "astro-bot-1080p-title-20261101": {
      "title": "Perfil 1080p verificado: comparación de la pantalla de título",
      "summary": "Para el ejecutable exacto PPSA21564 v01.018.000, SHA-256 y 13 comprobaciones de bytes protegen el parche 1080p en memoria; los archivos del juego no cambian. RTX 3070 Ti, Vulkan: 11,10 → 11,63 FPS en 90 segundos y 11,05 → 11,43 FPS en otros 60 (+3,5–4,8 %). Persisten algunos destinos de 2432×1368 y 4K. 18 pruebas superadas.",
      "imageAlt": "Pantalla de título de ASTRO BOT con el perfil 1080p verificado"
    },
    "astro-bot-1080p-wakeup-20261101": {
      "title": "Aviso para despertar en el lugar del choque: 4,63 FPS",
      "summary": "La prueba con parche llega al aviso de DualSense: 278 fotogramas / 60,0004 s = 4,63 FPS. Los tramos de introducción dan 9,92 y 7,50 FPS. No hay una medición equivalente sin parche para estas escenas; el control libre no se ha confirmado en esta prueba. Persisten transferencias elevadas, desenfoque y avisos de sampler. La mejora del título no demuestra una mejora durante el juego.",
      "imageAlt": "Escena desenfocada del despertar de ASTRO BOT con el aviso de DualSense"
    },
    "keywe-save-slots-20261030": {
      "title": "Corregida la creación de partidas; se alcanza el tutorial inicial.",
      "summary": "Compilación en desarrollo del 30 de octubre, Vulkan: se corrigió la consulta de disponibilidad de la memoria de guardado y se añadió el módulo Dialogs.prx del juego a la carga diferida de complementos Unity. El panel vacío e inactivo se corrige sin parches específicos del juego. La partida nueva se escribe en disco y sigue disponible tras reiniciar. La prueba llega al tutorial de la oficina postal con ambos kiwis e indicaciones de movimiento y salto. Playable · Completable, confirmado por el responsable del proyecto el 30 de octubre de 2026.",
      "imageAlt": "Tutorial de KeyWe en la oficina postal con dos kiwis y comandos de movimiento, salto e impulso"
    },
    "super-woden-gp-d3d12-fonts-20261030": {
      "title": "Texto del mapa restaurado en DirectX 12",
      "summary": "Compilación de desarrollo del 30 de octubre: las transferencias DMA_DATA ausentes dejaban los atlas de fuentes llenos de 0xCD. Su implementación restaura las etiquetas del mapa, los créditos y el texto INFO, incluidos los acentos franceses. Pasan las 48 pruebas D3D12 y las pruebas nativas de GPU. La repetición de 72,4 segundos llega al mapa sin fallos ni rechazos registrados; las carreras siguen sin verificarse.",
      "imageAlt": "Mapa de Super Woden GP en DirectX 12 con etiquetas francesas, créditos y texto INFO legibles"
    },
    "super-woden-gp-d3d12-startup-20261030": {
      "title": "DirectX 12 llega al mapa después de los logotipos",
      "summary": "La compilación en desarrollo del 30 de octubre añade destinos y texturas RGBA16F, valores predeterminados de hardware para entradas de fragmento, texturas 3D y muestreo R16_UNORM. Con RTX 3070 Ti a 1920×1080, una prueba de 120,6 segundos con entrada programada llega al mapa sin las interrupciones anteriores; el supervisor finaliza la prueba. El máximo muestreado de memoria privada es de 4.227 MiB. Pasan las 46 pruebas D3D12 y las comprobaciones GPU, incluidas 1.360 comparaciones de texturas volumétricas. Varias etiquetas siguen siendo rectángulos sólidos. El límite diagnóstico de 30 FPS no es una medición; las carreras, la calidad del audio y la estabilidad prolongada siguen sin verificar.",
      "imageAlt": "Mapa de Super Woden GP capturado por el renderizador DirectX 12: se ven los iconos, pero varias etiquetas son rectángulos sólidos"
    },
    "super-woden-gp-ui-orientation-20261029": {
      "title": "Dos correcciones Vulkan restauran la orientación de la interfaz",
      "summary": "Las copias GPU aplican el volteo Y de inmediato; los dibujos a pantalla completa con búferes de vértices ejecutan el shader invitado. El mapa capturado muestra la orientación corregida. Pasan 267 pruebas Vulkan y las comprobaciones de renderizado; sigue pendiente el crecimiento de memoria. Compilación de desarrollo.",
      "imageAlt": "Mapa de Super Woden GP con rótulos, iconos, créditos y línea INFO correctamente orientados"
    },
    "super-woden-gp-dealer-check-20261029": {
      "title": "Concesionario capturado en la misma prueba automatizada",
      "summary": "La misma prueba limitada llega al concesionario con BUY/EXIT y las estadísticas correctamente orientados. Es una captura del renderizador, no una prueba de carreras. El límite de diagnóstico de 30 FPS no es un benchmark; controles manuales, audio y guardado sin verificar.",
      "imageAlt": "Concesionario de Super Woden GP con un coche azul y BUY, EXIT y estadísticas correctamente orientados"
    },
    "oxide-room-104-raster-startup-20261029": {
      "title": "Superada la pantalla negra tras Cruz con renderizado sin ray tracing",
      "summary": "PPSA07653 v01.000.000, compilación en desarrollo del 29 de octubre: el ejecutor selecciona -noraytracing de Unreal mediante un archivo de comandos virtual. Los archivos instalados no cambian; el inicio normal supera el bloqueo gráfico reproducido. La comparación llega a la introducción animada, los subtítulos y el aviso GET UP: más de 2.600 fotogramas sin detención de la cola ni fallo del invitado. El trazado de rayos completo aún falla en llamadas dinámicas de shaders y en la preparación BVH. No se han verificado el control del personaje, la progresión posterior, la corrección gráfica ni la calidad del sonido audible.",
      "imageAlt": "Logotipo de OXIDE Room 104 con GET UP y Options; imagen final exportada, no prueba del control del personaje"
    },
    "quake2-d3d12-cubemaps-20261029": {
      title: "DirectX 12: matrices de texturas, niveles mip y filtrado anisotrópico",
      summary: "La compilación en desarrollo corrige la recuperación de descriptores de vértices mediante SCC y añade matrices cúbicas/2D, cadenas mip, atributos planos y filtrado anisotrópico en el shader. Pasan las 324 pruebas de GPU, 44 de D3D12 y las comprobaciones nativas de GPU, incluidas 280 comparaciones de fotogramas completos para cadenas mip y 128 para anisotropía. La captura muestra el aviso inicial; la demostración automática y los FPS durante el juego en D3D12 aún no se han verificado.",
      imageAlt: "Advertencia de fotosensibilidad de Quake II en DirectX 12 nativo; captura de inicio, no de juego",
    },
    "quake2-d3d12-mrt-20261029": {
      title: "DirectX 12: descompresión de profundidad y destinos mixtos",
      summary: "La compilación en desarrollo procesa el pase observado de descompresión de profundidad con exportación nula y admite hasta ocho destinos de color simultáneos con RGBA8 UNORM/SNORM y RG16 float. Pasan las 41 pruebas de D3D12 y las pruebas de GPU, incluidas la mezcla independiente y una sola actualización de profundidad/stencil. La demo automática de Quake II aún requiere verificación completa; no hay FPS de juego confirmados en D3D12. Los resultados de jugabilidad y las capturas anteriores corresponden a Vulkan.",
    },
    "quake2-d3d12-indirect-bias-20261029": {
      title: "DirectX 12: dibujo indirecto y sesgo de profundidad de sombras",
      summary: "La compilación en desarrollo del 29 de octubre incorpora dibujo indirecto con contador y sesgo fraccionario de profundidad de sombras para Quake II. Pasan las 39 pruebas unitarias de D3D12 y todas las pruebas de GPU. La ejecución llega ahora a MissingAttachment al descomprimir la profundidad. El menú, la demostración automática y los FPS en DirectX 12 siguen sin verificarse. Los resultados jugables y las capturas anteriores corresponden a Vulkan.",
    },
    "astro-bot-rgb-mask-performance-20261024": {
      "title": "La conservación exacta de alfa acelera una pasada HDR",
      "summary": "Una pasada RGBA16F que escribe solo RGB en NVIDIA baja de 161,45 a 3,59 ms en una reproducción aislada. La copia y restauración mediante enteros en la GPU preservan todos los bits de alfa, los efectos y la resolución. Pasan las 267 pruebas de Vulkan y la comprobación de todos los valores alfa de 16 bits. Comparación de la pantalla inicial en el mismo proceso: 11,55 FPS antes y 12,20–12,35 FPS con la optimización, activada por defecto en el nuevo ejecutable. Falta una medición comparable durante el juego; estas cifras no son FPS de gameplay."
    },
    "astro-bot-texture-min-lod-20261024": {
      "title": "La corrección de texturas elimina defectos de la cinemática inicial",
      "summary": "Image MIN_LOD impide ahora muestrear niveles de textura que el juego aún no ha cargado. Desaparecen el ruido de color en los paneles y el resplandor arcoíris excesivo en las tomas iniciales repetidas; el responsable confirma la corrección visual. Pasan las 266 pruebas Vulkan y ocho casos GPU nativos. Se añaden capturas de antes y después de esta compilación en desarrollo. Cinemática inicial: 327 fotogramas / 30,0001754 s = 10,90 FPS. Jugabilidad anterior: 6,97 FPS en otra escena/compilación; no es una comparación directa de rendimiento. RTX 3070 Ti, Vulkan, salida 1080p y scanout 4K controlado por el juego. Compilación en desarrollo.",
      "imageAlt": "Interior de la nave de ASTRO BOT tras corregir las texturas, con paneles y superficies de robots limpios"
    },
    "astro-bot-compute-loops-20261024": {
      "title": "Truncamiento del bucle de partículas reproducido de forma aislada",
      "summary": "Una carga Vulkan reconstruida se detiene en 2340 de 4000 iteraciones con el límite de 65 536 bloques. Límites finitos mayores producen resultados completos e idénticos byte a byte. El límite compute general pasa a 1 048 576 visitas de bloque, con error explícito si se agota; las pruebas GPU incluyen un bucle amplio de 5550 iteraciones. La cinemática intermedia conserva defectos de color y materiales. Falta repetir la prueba jugable de la compilación final; no se afirman nuevos FPS ni una corrección gráfica completa.",
      "imageAlt": "Cinemática intermedia de ASTRO BOT con robots, paneles con ruido y brillo de color excesivo"
    },
    "astro-bot-graphics-20261024": {
      "title": "Control confirmado, arreglos gráficos y dos capturas nuevas",
      "summary": "Los borrados RG16F DCC y el arreglo de propiedad del caché conservan las texturas preparadas. El responsable informa de gráficos corregidos tras reiniciar. La introducción alcanza 8,87 FPS en 266 fotogramas durante 30 segundos; los anteriores 6,97 FPS corresponden a otra escena. Pasan las pruebas GPU nativas y 64 configuraciones de sobrescritura. Los contadores de errores y recursos sin resolver están a cero en los fotogramas examinados; sigue pendiente revisar de nuevo el lugar del accidente. Una captura posterior de la cinemática aún muestra superficies con manchas y artefactos de color; los gráficos no están totalmente corregidos.",
      "imageAlt": "Introducción espacial de ASTRO BOT con planeta y asteroides tras los arreglos gráficos"
    },
    "gothic-ii-vulkan-20261215": {
      "title": "Gothic II arranca con Vulkan y recupera el color de la introducción",
      "summary": "Los dos logotipos y la cinemática de una partida nueva se ven sin la copia en miniatura de la esquina superior izquierda. El primer diálogo con Xardas muestra texto sobre un fondo oscuro. Falta la escena 3D y queda por comprobar la jugabilidad.",
      "imageAlt": "Un grupo alrededor de una hoguera bajo una gran roca en la cinemática inicial"
    },
    "record-of-lodoss-war-vulkan-20261213": {
      "title": "El juego llega al laberinto con Vulkan tras corregir el inicio del audio",
      "summary": "Se comprobaron la pantalla de título, el inicio de la partida y el movimiento de Deedlit en la primera zona. Primer fotograma de Vulkan · 1,46–1,92 s · 8/8. Según el responsable del proyecto, el juego se puede completar. La prueba con la versión de desarrollo posterior a la 0.3.7 cubrió la primera zona.",
      "imageAlt": "Deedlit en la primera zona con la barra de vida y el minimapa"
    },
    "severed-steel-vulkan-20261213": {
      "title": "La tasa de fotogramas casi se duplica en el tutorial de salto con Vulkan",
      "summary": "La media subió de 11,00 a 21,55 FPS. Durante un minuto, las medias por intervalos de cinco segundos oscilaron entre 20,4 y 22,0 FPS. La prueba cubrió una escena con cámara fija y la opción -noraytracing. Los cambios llegaron a la rama main después de la versión 0.3.7.",
      "imageAlt": "Tutorial de salto de Severed Steel con una franja azul luminosa en la pared"
    },
    "raiden-iv-release-20261212": {
      "title": "Raiden IV · Vulkan · 0.3.7",
      "summary": "Raiden IV promedió 127,56 FPS en 1.800 fotogramas de la fase 1-1 sin límite de FPS en Windows a 1080p con una RTX 3070 Ti. El tramo más lento de 60 fotogramas bajó a 87,72 FPS, por debajo de 120 FPS."
    },
    "severed-steel-exposure-20261021": {
      "title": "Corregido el parpadeo de fotogramas negros en el primer nivel",
      "summary": "Los datos de exposición de la GPU llegan ahora a la memoria de la CPU antes de la señal de finalización; el usuario confirma que el parpadeo desapareció. También se corrigen el borrado del búfer de velocidad, el recorte de la posición final de los vértices y las vistas de profundidad en array de una capa. Última medición sin movimiento: 261 fotogramas / 30,0004 s = 8,70 FPS. RTX 3070 Ti, Vulkan, Speed, cachés conservadas, salida 1920×1080; destinos internos de hasta 3264×1836. No demuestra una mejora de velocidad. Compilación en desarrollo; pruebas pausadas tras esta comprobación. La corrección completa de los gráficos sigue sin verificarse. El trazado de rayos no está implementado; aún hace falta el parámetro local -noraytracing. Un primer candidato falló al asignar memoria; no se han alcanzado 13 FPS.",
      "imageAlt": "Severed Steel, Trash Compactor tras corregir la visibilidad de la exposición, con objetivo e indicación de movimiento"
    },
    "severed-steel-gameplay-20261021": {
      "title": "Recarga del nivel y prueba de movimiento",
      "summary": "Continue vuelve a cargar Trash Compactor; el movimiento con teclado funciona. Seis lecturas inmóviles: 9,2–10,1 FPS, media 9,75. La repetición no registra fallos del invitado ni dispatch rechazados, pero persisten defectos visuales. La captura sin editar muestra 8,3 FPS después de la medición; no se ha comprobado completar el juego.",
      "imageAlt": "Severed Steel: Trash Compactor con objetivo, indicación de movimiento y fallos gráficos oscuros y moteados"
    },
    "severed-steel-menu-20261020": {
      "title": "Interfaz restaurada; arranque sin trazado de rayos",
      "summary": "El shader RT original falla con InvalidScalarCall y después vence la espera del hilo de renderizado. Añadir -noraytracing al ue4commandline.txt existente evita localmente esa ruta. El tamaño scratch del encabezado del shader y la presentación de vídeo corregida acompañan la restauración de New Game y dificultad. No se afirma soporte completo de RT.",
      "imageAlt": "Severed Steel: selección de dificultad de New Game con textos legibles y botón Play"
    },
    "raiden-iv-audio-rendering-20261017": {
      "title": "Clasificación Playable, audio parcialmente corregido y nueva captura",
      "imageAlt": "Raiden IV con la nave, formación enemiga, balas y HUD; puntuación 14000",
      "summary": "El responsable asigna Playable · Completable. Mejoran las voces NGS2, efectos ATRAC9, pases y descriptores. Un tramo del primer nivel promedia 39,75 FPS en 1193 fotogramas; combates posteriores rondan 18–22 FPS. La música de fondo sigue fallando y completar el juego no está verificado. Captura directa del renderizador."
    },
    "astro-bot-storage-readbacks-20261016": {
      "title": "Menos copias; el título promedia 20.07 FPS",
      "summary": "El renderizador evita 26,125 MiB de copias obsoletas por fotograma; la búsqueda de colas evita unas 117 comprobaciones repetidas de punteros. La medición continua alcanza 20.07 FPS en 2640 fotogramas, con bloques de 60 entre 18.39 y 21.68. Pasan 680 pruebas HLE, 274 de Vulkan y 64 configuraciones nativas de sobrescritura. Persisten doce enlaces de recursos sin resolver y defectos en las cinemáticas; no se ha verificado el control del personaje.",
      "imageAlt": "Título animado de ASTRO BOT tras los cambios en copias de memoria y búsqueda de colas"
    },
    "astro-bot-resource-walks-20261016": {
      "title": "Preparación de recursos actualizada: media de 17,83 FPS en el título",
      "summary": "Las referencias a datos de shaders, las claves compactas, las huellas de contenido y las máscaras de escritura de bucles reducen trabajo de CPU. Omitir operaciones escalares inertes en CPU da 17,85 → 17,88 FPS, una diferencia no concluyente. La prueba final de 2640 fotogramas promedia 17,83 FPS; pasan 582 pruebas GPU/Vulkan y cinco pruebas nativas. Persisten doce enlaces de recursos sin resolver y defectos en cinemáticas; 20 FPS y el control del personaje siguen sin confirmarse.",
      "imageAlt": "Título animado de ASTRO BOT tras los cambios en recorridos de recursos y comprobaciones de contenido"
    },
    "astro-bot-resource-costs-20261015": {
      "title": "Menor coste de CPU; media de 18,05 FPS en el título",
      "summary": "Las lecturas contiguas de texturas, la menor inicialización temporal y las cachés de análisis estático reducen trabajo de CPU. La nueva consulta de GPU da 17,78 → 18,02 FPS en la comparación; 2640 fotogramas continuos confirman 18,05 FPS de media. Pasan 573 pruebas GPU/Vulkan y la validación nativa. Persisten doce enlaces de recursos sin resolver y defectos en cinemáticas; el control del personaje no está verificado.",
      "imageAlt": "Pantalla de título animada de ASTRO BOT con logotipo e indicación de botón tras optimizar los recursos"
    },
    "astro-bot-uniform-scan-20261015": {
      "title": "Menos lecturas en el análisis de ramas",
      "summary": "Revisión de AnyPS5/KytyPS5: se omiten 49 lecturas de CPU innecesarias por fotograma y se reutilizan índices de instrucciones de textura compute. Comparación posterior: 14,95 frente a 14,91 FPS, 660 fotogramas por modo; sin mejora demostrada, no se alcanzan 25 FPS. Pasan 560 pruebas GPU/Vulkan y la validación nativa; quedan 12 enlaces de almacenamiento sin resolver. La especialización de ramas gráficas uniformes redujo los FPS y sigue desactivada.",
      "imageAlt": "Título de ASTRO BOT durante la validación de lecturas y texturas"
    },
    "astro-bot-entry-scalars-20261015": {
      "title": "Reutilizar lecturas escalares verificadas",
      "summary": "Revisados AnyPS5 y KytyPS5; se evita preparar de nuevo los búferes de lecturas escalares de entrada verificadas. Título: 14,92 frente a 15,02 FPS, 660 fotogramas por modo; sin mejora medida, no se alcanzan 25 FPS. Se evitan unas 411 preparaciones por fotograma. Pasan 558 pruebas GPU/Vulkan y la validación gráfica nativa.",
      "imageAlt": "Título de ASTRO BOT tras validar lecturas escalares"
    },
    "astro-bot-descriptor-semantics-20261014": {
      "title": "Lecturas escalares y descriptores divididos",
      "summary": "La revisión de AnyPS5 permitió corregir campos escalares no utilizados y descriptores de textura acotados formados por varias cargas. Título: 14.97 FPS en 660 fotogramas. Pasan 556 pruebas GPU/Vulkan y las pruebas nativas; diez fallos RDNA2 también existen en la versión base. Nueva captura; 25 FPS y control del personaje sin confirmar.",
      "imageAlt": "Título de ASTRO BOT tras corregir los descriptores"
    },
    "astro-bot-draw-capture-20261014": {
      "title": "Captura de datos y comparación de caché",
      "summary": "Título: 15,33 frente a 15,22 FPS, 660 fotogramas por ajuste. Los datos que no pueden reutilizarse ya no se copian ni calculan su hash. Una caché mayor no mejora los FPS; se conserva el límite anterior. Pasan 553 pruebas y las comprobaciones de Vulkan. Nueva captura; 25 FPS y control del personaje sin confirmar.",
      "imageAlt": "Título de ASTRO BOT tras optimizar la captura de datos"
    },
    "astro-bot-storage-layouts-20261014": {
      "title": "Memoria de texturas y límites exactos de bucles",
      "summary": "Comparación del título: 14.48 frente a 14.26 FPS, 660 fotogramas por ajuste. La conversión GPU conserva el relleno; las escrituras completas verificadas evitan cargas. El análisis escalar compartido respeta límites exactos de instrucciones. Pasan 551 pruebas y las comprobaciones nativas de Vulkan. Nueva captura; 25 FPS y control del personaje sin confirmar.",
      "imageAlt": "Pantalla inicial de ASTRO BOT tras cambios de memoria de texturas"
    },
    "astro-bot-static-analysis-20261014": {
      "title": "Análisis estático y texturas de 8/16 bits",
      "summary": "Comparación del título: 14.25 frente a 14.19 FPS, 660 fotogramas por ajuste. Se reutiliza el análisis de llamadas/NGG y se reducen consultas de búferes y esperas Vulkan. Transformaciones GPU de 8/16 bits verificadas; las cargas storage más lentas siguen desactivadas. Pasan 548 pruebas. Nueva captura; 25 FPS y control del personaje no confirmados.",
      "imageAlt": "Pantalla inicial de ASTRO BOT tras los cambios de análisis estático"
    },
    "astro-bot-scalar-merges-20261014": {
      "title": "Análisis escalar y finalización en cola",
      "summary": "Comparación equilibrada del título: 13.79 frente a 13.43 FPS, 660 fotogramas por ajuste. Menos análisis repetido de shaders, búferes modificados indexados, esperas satisfechas en cola y copias grandes más rápidas. Pasan 542 pruebas GPU/Vulkan. Nueva captura inicial; no se alcanzan 25 FPS ni se verifica el control del personaje.",
      "imageAlt": "Pantalla inicial de ASTRO BOT tras optimizar el análisis escalar"
    },
    "astro-bot-bounded-recording-20261014": {
      "title": "Registro limitado y comprobación exacta de memoria",
      "summary": "El límite de registro de comandos de 250 μs elevó la comparación equilibrada del título de 11.69 a 12.43 FPS. Los cambios posteriores de memoria dieron 12.55 frente a 12.49 FPS: sin mejora adicional demostrada, pero evitan 26,125 MiB de hashing redundante por fotograma. Pasan 537 pruebas GPU/Vulkan y 64 configuraciones de sobrescritura. Nueva captura inicial; no se verifican 25 FPS ni el control del personaje.",
      "imageAlt": "Pantalla inicial de ASTRO BOT tras limitar el registro de comandos"
    },
    "astro-bot-scalar-checkpoints-20261014": {
      "title": "Instantáneas y cargas escalares más pequeñas",
      "summary": "Las instantáneas de registros ocupan la mitad y conservan el seguimiento de dependencias. Las cargas escalares escriben solo los valores usados por el shader. Pasan 535/535 pruebas GPU/Vulkan; las pruebas nativas usan búferes con valores no nulos y comprueban entradas cambiantes, bucles, píxeles y preparación paralela/compartida. La pantalla de título alcanzó 11,62 FPS en 1.320 fotogramas. La comparación equilibrada de cargas midió 11,79 frente a 11,69 FPS, 660 fotogramas por ajuste: solo un 0,9 % de diferencia observada. Sin captura nueva ni prueba de control del personaje; no se alcanzan 25 FPS."
    },
    "astro-bot-cpu-baselines-20261014": {
      "title": "Menos copias de imágenes en CPU",
      "summary": "Las sumas de comprobación de texeles sustituyen las copias retenidas; la lectura verificada de memoria invitada evita la copia temporal. Comparaciones del título: 11,19 frente a 10,83 FPS para las sumas y 11,51 frente a 11,36 FPS para lectura directa, 660 fotogramas por opción. Cada paso elimina una copia de CPU de 26,125 MiB por fotograma. Pasaron 32 configuraciones nativas con relleno, nuevas escrituras de CPU, sumas no disponibles, cancelaciones y alternativas; también la publicación de mips. Sin nueva captura ni verificación visual o del control. Aún no se alcanzan 25 FPS."
    },
    "astro-bot-relative-moves-20261014": {
      "title": "Accesos indirectos a registros de shaders",
      "summary": "Los movimientos indexados por M0 conservan ahora lecturas y escrituras indirectas, máscaras de ejecución y bucles. Pasaron 128 comprobaciones en GPU y 534/534 pruebas GPU/Vulkan. La animación inicial con la caché preparada midió 10,85 FPS en 1320 fotogramas, similar a la compilación anterior. El registro no mostró nuevos fallos de dibujo o despacho. Sin nueva captura ni verificación visual o del control; aún no se alcanzan los 25 FPS."
    },
    "astro-bot-full-stores-20261014": {
      "title": "Sobrescritura completa de imágenes verificada",
      "summary": "Un análisis conservador del shader evita cargar píxeles antiguos de salida y conserva el relleno, las escrituras posteriores de CPU y la recuperación tras cancelar la preparación. Pasan las pruebas GPU con comandos inmediatos y agrupados, y 532 pruebas GPU/Vulkan. Comparación del título: 9,45 FPS activado frente a 9,36 desactivado, 660 fotogramas por opción, evitando 25,38 MiB de cargas por fotograma. La primera comparación de lectura de superficies anteriores dio 9,64 frente a 9,67 FPS, sin omitir ninguna lectura. No se alcanzan 25 FPS; no hay nueva captura ni confirmación del control del personaje. Al incluir superficies con DCC bajo las mismas comprobaciones, la comparación final alcanza 10,95 frente a 9,68 FPS (660 fotogramas por ajuste, aproximadamente un 13,1% más), evitando una lectura de superficie por fotograma. Las pruebas nativas también conservan los metadatos DCC."
    },
    "astro-bot-native-layouts-20261014": {
      "title": "Transferencias nativas de imágenes: precisión y FPS",
      "summary": "Las pruebas GPU conservan los texeles, el relleno y las escrituras más recientes de la CPU. Las lecturas exactas de buffers conservan las zonas ya publicadas; los lotes de finalización reutilizan las copias anticipadas válidas. Pasan 259/259 pruebas Vulkan. Fases comparables del título: 9,42 FPS con transferencias nativas frente a 9,55 con CPU; tras corregir la lectura anticipada, 9,50 frente a 9,55 FPS. Estas transferencias experimentales siguen desactivadas por defecto. Las lecturas exactas de rangos internos no se utilizaron en su medición. No se alcanzan los 25 FPS; no hay nueva captura ni confirmación del control del personaje."
    },
    "astro-bot-gds-publication-20261014": {
      "title": "Orden de GDS y nuevas mediciones de la secuencia inicial",
      "summary": "Las capturas diferidas de GDS conservan los contadores tras reinicios posteriores; las transferencias agrupadas y la sobrescritura completa de imágenes superan las pruebas nativas. La secuencia inicial con caché caliente registra 9,20–9,65 FPS durante 20 segundos. Las comparaciones con los cambios activados y desactivados siguen en torno a 9–10 FPS, sin mejora confirmada. Pasan 256/256 pruebas Vulkan. Las vistas incompatibles aún causan unos 20 MiB de lectura de objetivos de renderizado por fotograma. No hay nueva captura ni comprobación del control: la automatización de ventanas no estaba disponible. No se alcanza la meta de 25–30 FPS."
    },
    "astro-bot-performance-20261014": {
      "title": "Optimización del renderizado: mediciones del título y la multitud",
      "summary": "Compilación en desarrollo del 14 de octubre: unos 9–10 FPS en el título con cachés calientes; 46 cuadros en 10 segundos (4,60 FPS) en la multitud. Los estados de comandos compartidos, el análisis acotado de recursos, la recuperación de caché y las transferencias nativas GPU reducen costes. Pasan 272/272 pruebas GPU y 256/256 Vulkan. La última transferencia 2D storage-to-color pasa pruebas nativas, pero aún no tiene medición en el juego. Persisten defectos gráficos, el control del personaje no está verificado y no se alcanzan los 25–30 FPS. Sin captura nueva; la imagen es del 13 de octubre."
    },
    "astro-bot-lighting-20261013": {
      "title": "La sincronización de waves elimina las franjas de iluminación",
      "summary": "Las ramas escalares de toda la wave y las barreras LDS convergentes corrigen las franjas repetidas. Se corrigen los límites BVH y punteros opacos a nodos hijos; las capturas PSR v9 opcionales completan la consulta con un límite de 16 384 bloques. Las muestras posteriores no registran fallos draw/dispatch, pero se rechazaron cuatro programas antes de activar el modo. Persisten superficies oscuras/con manchas; jugabilidad y mejora sostenida de FPS sin verificar.",
      "imageAlt": "Cinemática de llegada de ASTRO BOT con una pequeña nave y otra estrellada; persisten superficies oscuras y con manchas"
    },
    "astro-bot-startup-20261013": {
      "title": "Correcciones de inicio y de la corrupción verde",
      "summary": "Las correcciones JSON, APR, fuentes y shaders permiten llegar a la cinemática de diagnóstico con alias locales de fuentes y propagación acústica desactivada. La corrección SDWA elimina la fuerte corrupción verde; esta primera prueba aún rechaza cuatro programas de cómputo BVH. No se confirmó el control del personaje.",
      "imageAlt": "Cinemática de llegada de ASTRO BOT con una pequeña nave y otra estrellada; persisten superficies oscuras y con manchas"
    },
    "yotei-renderer-followup-20261013": {
      "title": "Mejoras generales del renderizador y repeticiones completas de cómputo",
      "summary": "Compilación en desarrollo del 13 de octubre: la secuencia del árbol y ajustes presenta 38 fotogramas en 30,001 segundos (1,27 FPS). Se reducen comandos de estado Vulkan y copias de capas repetidos, se indexan metadatos de shaders, se compactan shaders grandes de instantáneas y se libera capacidad sobrante de fotogramas en RAM. Pasan las pruebas nativas; dos repeticiones completas reproducen byte a byte los 26 y 25 búferes vinculados. Persisten rayas, iluminación defectuosa, transferencias grandes y compilación inicial lenta. El bloqueo anterior de recorrido BVH sigue sin resolverse: las capturas añaden sincronización. Las pruebas se detuvieron con poca memoria disponible en Windows. No se verificaron control del personaje ni mejora de FPS; el último cambio de memoria aún no se midió en el juego.",
      "imageAlt": ""
    },
    "goat-simulator-3-gameplay-20261013": {
      "title": "Primera captura de juego en la granja y medición de FPS",
      "summary": "PPSA04158 v01.000.000: Con los archivos completos, la compilación de desarrollo existente supera la larga carga del mundo y la introducción del carro. Aparecen la cabra, la brújula y la misión Goat Castle; movimiento por teclado verificado. Mediana de 1,8 FPS (1,7–1,8): 30 lecturas del contador de ventana durante 30,011 segundos sin movimiento. RTX 3070 Ti, salida 1080p, objetivos internos hasta 3200×1800, perfil Speed; cachés conservadas. La escena y el HUD siguen invertidos verticalmente tras cerrar la pausa; las transiciones duplican partes del cuadro. Persisten defectos de materiales, imágenes de almacenamiento 3D no compatibles y enlaces de recursos sin resolver. Audio, recarga de partidas, multijugador y finalización sin verificar.",
      "imageAlt": "Escena controlable de Goat Simulator 3 en la granja con cabra, brújula y misión invertidas"
    },
    "minecraft-legends-gameplay-20261013": {
      "title": "Corrección de la base de campaña y primera captura de juego",
      "summary": "Las operaciones rename reales sustituyen los errores de función no admitida y permiten que LevelDB cree CURRENT. Pasan las 653 pruebas HLE. El nuevo intento llega al tutorial controlable, pero persisten fallos gráficos y de texto graves. Compilación en desarrollo, sin confirmar una partida completa.",
      "imageAlt": "Tutorial de Minecraft Legends con héroe montado, corazones de salud, colores alterados y zonas negras"
    },
    "police-simulator-career-20261012": {
      "title": "Creación de carrera y selección de distrito alcanzadas",
      "summary": "PPSA05831 v01.000.000: Funcionan el inicio, New Career y la confirmación del distrito. Un verde intenso corrompe el fondo del menú; la interfaz invertida y las copias recursivas dificultan elegir turno. No se verificó el juego en la calle.",
      "imageAlt": "Menú principal de Police Simulator con un fondo verde muy corrupto"
    },
    "monster-boy-gameplay-20261012": {
      "title": "Primer nivel controlable alcanzado",
      "summary": "PPSA02787 v01.000.004: Tras corregir las consultas de puertos NGS2, las pulsaciones breves y los servicios de guardado, New Game guarda y carga el primer nivel. Se verificó el movimiento; persisten grandes polígonos negros.",
      "imageAlt": "Primer nivel de Monster Boy con interfaz, personaje, cabaña y polígonos negros"
    },
    "oxide-room-104-startup-20261011": {
      "title": "Aparece el aviso de guardado; después fallan shaders y la cola.",
      "summary": "PPSA07653 v01.000.000: Dos inicios pasan el enlazado. Cruz automática lleva a una pantalla negra con errores FLAT, IMAGE_BVH_INTERSECT_RAY, InvalidScalarCall y DMA_DATA. La repetición solo con teclado muestra el aviso de guardado. Juego sin verificar.",
      "imageAlt": "Aviso de guardado de Oxide Room 104 con icono blanco y Cruz OK sobre fondo rojo oscuro"
    },
    "medieval-dynasty-startup-20261011": {
      "title": "El menú aparece, pero su imagen y texto están invertidos.",
      "summary": "PPSA07933 v01.413.001: El ejecutable llega al menú principal. Fondo, logotipo y opciones están invertidos verticalmente. Cruz automática no abre ningún nivel durante la prueba; juego sin verificar.",
      "imageAlt": "Menú de Medieval Dynasty con pueblo nevado, logotipo y texto invertidos verticalmente"
    },
    "charons-staircase-startup-20261011": {
      "title": "La introducción ilustrada llega a la carretera del bosque.",
      "summary": "PPSA06603 v01.000.000: El ejecutable alcanza la primera carretera en 3D. Un fotograma de transición tarda 32,342 s, con 26,810 s en fallos de caché de pipelines gráficos. La escena se muestra; control y jugabilidad sin verificar.",
      "imageAlt": "Carretera inicial de Charon’s Staircase con árboles oscuros, luz intensa y destellos"
    },
    "pac-man-world-re-pac-startup-20261011": {
      "title": "Se alcanzan el vídeo y el título; el vídeo presenta colores incorrectos.",
      "summary": "PPSA06399 v01.000.002: El ejecutable inicializa Unity y llega al título y a las condiciones tras el vídeo inicial. Sus colores están muy distorsionados. Cruz automática alterna las pantallas iniciales; el juego no está verificado.",
      "imageAlt": "Logotipo PAC-MAN WORLD Re-PAC y aviso de Cruz sobre una isla oscura"
    },
    "keywe-pthread-audio3d": {
      "title": "El estado de cancelación de hilos y Audio3d desbloquean el inicio",
      "summary": "Se implementaron el estado de cancelación por hilo, la devolución del valor anterior y la validación de argumentos, además de siete API Audio3d con colas PCM propias, posición/ganancia y mezcla estéreo simultánea. Pasan las 635 pruebas HLE. Se llega a la selección de partida, pero persiste una pantalla negra posterior. Audio espacial completo y gameplay no confirmados. Compilación en desarrollo.",
      "imageAlt": "Panel SAVE SLOT de KeyWe con tres espacios vacíos e indicaciones Select/Delete sobre fondo negro"
    },
    "super-woden-gp-pthread-cleanup": {
      "title": "Los manejadores de limpieza de hilos desbloquean el inicio de Unity",
      "summary": "Se implementaron __pthread_cleanup_push_imp y __pthread_cleanup_pop_imp con una lista LIFO por hilo invitado en la memoria aportada por quien llama. Pop retira la entrada antes del callback; pthread_exit ejecuta los manejadores restantes antes de los destructores TLS. Pasan las 627 pruebas HLE. Una tercera ejecución llega al menú del mapa con entradas Cross/Down automáticas. La captura muestra 71,8 FPS, pero persisten textos invertidos y colores incorrectos en las banderas. Carreras sin probar. Compilación de desarrollo.",
      "imageAlt": "Menú principal del mapa de Super Woden GP tras corregir el inicio, con textos todavía invertidos"
    },
    "arcade-spirits-pthread-semaphores": {
      "title": "Los semáforos contadores pthread desbloquean el inicio y la introducción",
      "summary": "Implementados scePthreadSemInit, Wait, Trywait, Post y Destroy sobre el almacén común de semáforos. Las esperas suspenden el hilo y consumen señales; Post reserva una señal antes de despertar a su destinatario. La espera no bloqueante sin señales, el desbordamiento, los identificadores obsoletos y la destrucción con hilos en espera devuelven errores. Pasan las 625 pruebas HLE. El runner recompilado y firmado llega al menú con una mediana de 252,9 FPS en 30 lecturas; una repetición con Cross automático abre el vídeo inicial con subtítulos legibles. Controles manuales, juego y calidad del audio sin verificar. Compilación de desarrollo.",
      "imageAlt": "Vídeo inicial de Fist of Discomfort 2 Pro Tour en Arcade Spirits con subtítulos legibles; contador a 200,3 FPS"
    },
    "arkanoid-fiber-startup": {
      "title": "Inicio con fibras corregido y grandes atlas del menú restaurados",
      "summary": "Implementados sceFiberGetInfo, sceFiberRename, pthread_mutexattr_setpshared privado del proceso y fsync real, compartido con sceKernelFsync. Las pilas HLE propias de cada fibra evitan desbordamientos; la migración sincronizada permite reanudar tareas de carga en otro hilo. Un límite independiente de 512 MiB para transferir imágenes muestreadas admite los atlas BC7 de 16K sin aumentar los límites del framebuffer. Pasan las 623 pruebas HLE y 244 pruebas Vulkan; el runner recompilado y firmado alcanza el título y el menú de modos en arranques repetidos. Mediana del menú: 45,6 FPS en 30 lecturas. Juego sin verificar; compilación de desarrollo.",
      "imageAlt": "Imagen del título de Arkanoid: Eternal Battle restaurada con el aviso START; contador a 138,0 FPS"
    },
    "raiden-iv-startup-depth": {
      "title": "Inicio corregido; el borrado de profundidad restaura el primer nivel",
      "summary": "El cargador distingue los metadatos de versión de biblioteca de las tablas dinámicas en lugar de leer un segmento ausente de 39 bytes. Se implementan consultas de archivos y racks NGS2 y la caché de fuentes; las texturas empaquetadas de 16 bits usan el orden de canales correcto. Publicar en Vulkan los borrados completos del plano de profundidad elimina el nivel negro. La prueba final con entrada automática llega al primer nivel con disparos y enemigos visibles. Pasan las 921 pruebas del cargador, HLE y Vulkan y dos pruebas nativas de borrado en GPU. Es una compilación de desarrollo; la reproducción ATRAC9 del sampler, la cancelación de hilos activos y la jugabilidad completa siguen incompletas.",
      "imageAlt": "Primer nivel de Raiden IV con la nave disparando, enemigos, terreno e interfaz; puntuación 4090"
    },
    "dead-cells-level-menu-audio": {
      "title": "Corregidas la composición de la escena y las voces del sampler personalizado",
      "summary": "Un atajo de copia ignoraba la mezcla y sustituía la escena iluminada por una imagen emisiva negra. Limitarlo a la mezcla de reemplazo restaura el nivel y el personaje. El rack NGS2 personalizado (0x4001) acepta ahora formato, bloques y tono; la mezcla del menú pasa del silencio a un pico cercano a 0,12 de escala completa. Falta confirmar la música escuchándola. Siete lecturas en la sala inicial abarcan 59,2–68,1 FPS; combate, progreso y guardado no se probaron.",
      "imageAlt": "Dead Cells en los Aposentos de los Prisioneros con sala iluminada, personaje, tutorial y HUD"
    },
    "dead-cells-ngs2-link": {
      "title": "Las funciones de audio NGS2 permiten a Dead Cells enlazarse y llegar al juego",
      "summary": "La versión de desarrollo del 11 de octubre implementa ocho funciones de libSceNgs2 que Dead Cells necesita para enlazarse: la creación del sistema de audio y los racks en un búfer del juego, y las funciones de geometría de audio 3D — base del oyente, atenuación por distancia, cono, efecto Doppler y panoramización entre altavoces. Cada llamada observada tiene éxito. El menú principal se dibuja correctamente, a 71–72 FPS según el contador de ventana; en el juego aparecen el HUD y el consejo del tutorial, pero el nivel y el personaje están oscuros. El menú principal no tiene sonido; el juego sí.",
      "imageAlt": "Menú principal de Dead Cells con la ilustración de la actualización Clean Cut"
    },
    "sarah-bounded-vertex-uploads": {
      "title": "Los rangos de vértices comprobados eliminan cargas excesivas",
      "summary": "La compilación de desarrollo del 10 de octubre carga rangos de vértices comprobados en lugar de búferes de sprites sobredimensionados. Las transferencias bajan de unos 78 a 4,9 MiB por fotograma inicial. Se verifican movimiento, salto y la siguiente pantalla de plataformas; se conserva el informe anterior de finalización. Inicio, 60 segundos: mediana 198.25 FPS, intervalo 187.8–203.2. Tras despertar: 197.25 FPS; siguiente pantalla: 144.35 FPS (30 segundos cada una). Muestras del contador de ventana en RTX 3070 Ti con salida 1080p y audio activo; no demuestran un mínimo para todo el juego.",
      "imageAlt": "Bosque inicial de Dreaming Sarah tras limitar la carga de vértices"
    },
    "subnautica-acm-convolution": {
      "title": "La reverberación ACM corrige el audio tardío y corrupto",
      "summary": "ACM calcula ahora la reverberación por convolución y rechaza la espera del primer lote inválido. Antes FMOD mezclaba un búfer sin escribir, causando chasquidos, NaN y silencio prolongado. Dos arranques nuevos producen PCM válido en 11–13 segundos; el responsable confirma sonido claro. Se retira la explicación anterior sobre Options. Pasan las 606 pruebas HLE. Los cortes breves, los defectos gráficos y el objetivo de 30 FPS siguen pendientes.",
      "imageAlt": "Menú de Subnautica durante la prueba de audio ACM"
    },
    "asterix-msaa-depth-passes": {
      "title": "La corrección de profundidad y plantilla MSAA acelera el bosque inicial",
      "summary": "La compilación de desarrollo del 9 de octubre conserva el número de muestras en las pasadas de profundidad y plantilla, restaura las máscaras y elimina cuatro lecturas accidentales de imagen completa por fotograma. La mediana del contador FPS en la escena inicial inmóvil sube de 46,45 a 162,20 en muestras de 30 segundos, con RTX 3070 Ti y salida 1080p. Se vuelven a comprobar el movimiento y el primer encuentro con romanos. Pasan los 233 tests Vulkan y las pruebas nativas 2×/4×. Es una corrección compartida posterior a 0.3.4, no un mínimo para todos los niveles ni una nueva partida completa.",
      "imageAlt": "Astérix en el bosque inicial con indicadores verdes del HUD tras la corrección MSAA"
    },
    "quake2-raw-pcm-audio": {
      "title": "Los bloques PCM recuperan el sonido de Quake II",
      "summary": "La versión de desarrollo del 9 de octubre procesa PCM estéreo, comandos compactos y bloques NGS2 de 256 muestras. Una grabación de diez segundos de la demostración pasa del silencio total a tener sonido, sin bloques de 10 ms totalmente silenciosos. El enrutamiento y los efectos siguen incompletos. No es una nueva partida completa ni una prueba FPS; pasan las 602 pruebas HLE.",
      "imageAlt": "Demostración de Quake II durante la prueba de audio PCM"
    },
    "subnautica-audio-clock": {
      "title": "Reloj de audio corregido; sonido y FPS del menú comprobados",
      "summary": "Subnautica ya emitía sonido al confirmar la pantalla inicial. Se corrige la pérdida de tiempo fraccionario en la cola de un bloque. Pruebas separadas de 30 segundos muestran 14,4 FPS con sonido, 14,9 sin salida y 15,2 tras el cambio; los contadores no demuestran una mejora controlada. Persisten cortes breves en grabaciones largas.",
      "imageAlt": "Menú de Subnautica durante la prueba del reloj de audio"
    },
    "asterix-watched-video-buffers": {
      "title": "La introducción reutiliza correctamente los búferes de vídeo",
      "summary": "La corrección del 9 de octubre restaura el inicio con el seguimiento de páginas GPU activado. FFmpeg escribía directamente en páginas de vídeo protegidas tras cargar las texturas, bloqueando el tercer fotograma. Vídeo y audio usan ahora el búfer del sistema anfitrión antes de publicar escrituras supervisadas. La nueva prueba supera la introducción y llega a la partida. Pasan las 597 pruebas HLE. La corrección es posterior a 0.3.4; se mantiene el estado de partida completa confirmado anteriormente.",
      "imageAlt": "Partida de Asterix tras corregir los búferes de vídeo supervisados"
    },
    "jets-independent-audio-streams": {
      "title": "Flujos independientes para música y efectos; nueva prueba de audio",
      "summary": "En una captura de audio de 20 segundos del menú, los bloques silenciosos de 10 ms bajaron del 92,25 % con 0.3.4 a cero tras la corrección. Dos intervalos de combate activo de 13 segundos tampoco contienen esos bloques. Las grabaciones completas incluyen silencio en transiciones y tras morir. Los flujos independientes sustituyen los cambios de dispositivo y la recuperación respeta el orden PCM en la cola activa. Pasaron las 596 pruebas HLE. Es una corrección posterior a 0.3.4, no otra partida completa ni una comparación controlada de FPS.",
      "imageAlt": "Combate en Pirate Base durante la prueba de audio del 9 de octubre"
    },
    "jurassic-font-atlas-startup": {
      "title": "Inicio del atlas de fuentes corregido; primer nivel alcanzado",
      "summary": "El commit de desarrollo a3d371e corrige la regresión de inicio introducida por Font HLE. La colección solicitaba U+007F al construir su atlas ImGui. Rechazar ese carácter ausente activaba la aserción CalcGlyphInfo y terminaba CarbonMainThread, mientras los demás hilos seguían esperando comandos AGC pendientes. Los caracteres ausentes ahora usan el glifo .notdef de la fuente. Ambos nuevos inicios superaron el punto de fallo; el primer nivel se renderizó y el mapa respondió al teclado. Pasaron las 569 pruebas HLE, incluidas las comprobaciones de métricas y renderizado de todo el rango Latin-1. Esta entrada documenta la repetición de la prueba de inicio y del primer nivel.",
      "imageAlt": "Primer nivel de Jurassic Park en las puertas del parque tras corregir el inicio del atlas de fuentes, renderizado por PS5PCEM"
    },
    "yotei-cache-memory": {
      "title": "Costes tras el árbol y menor memoria de caché",
      "summary": "La prueba llega a la cinemática 3D tras el árbol, con iluminación y superficies de personajes incompletas. El árbol mantiene 1,231 FPS; un intervalo posterior presenta dos imágenes en 30 segundos (0,067 FPS). De los 198 segundos de un fotograma de transición, 177 corresponden a crear pipelines. Otros fotogramas recargan 1,4–2,6 GiB de texturas. Las variantes de shaders comparten ahora los datos canónicos del programa; las grandes instantáneas de la caché del controlador en Windows usan un archivo temporal mapeado. Una prueba aislada de 256 MiB ahorra unos 256 MiB de memoria privada adicional con archivos idénticos. Pasan 21 pruebas de caché y tres de Vulkan. No se confirma una nueva mejora de FPS ni control del personaje.",
      "imageAlt": "Pausa sobre la cinemática incompleta tras el árbol"
    },
    "yotei-color-export-routing": {
      "title": "Máscaras de color y destinos de las salidas",
      "summary": "El renderizador respeta las máscaras de canales del shader y dirige las salidas compactas a las superficies correctas, incluso con huecos entre posiciones. Pasan seis pruebas Vulkan: conservación de píxeles, distintos formatos empaquetados y reutilización del pipeline tras cambiar la máscara. La mezcla en superficies UNORM empaquetadas activas sigue sin soporte. Las pruebas del compilador no demostraron una mejora útil y no se activaron en el juego. La prueba registra 1,231 FPS en el árbol y llega a la cinemática incompleta posterior; el control del personaje sigue sin confirmar.",
      "imageAlt": ""
    },
    "yotei-runtime-image-tables": {
      "title": "Tablas de texturas en ejecución y caché en disco recuperada",
      "summary": "Las tablas indirectas pequeñas guardan ahora las direcciones en datos de ejecución: mover texturas o cambiar colisiones de hash no exige por sí solo otro pipeline. Una prueba GPU verifica tres pasadas correctas con una compilación; pasan nueve comprobaciones Vulkan. El proceso volvió a guardar la caché tras eliminar copias de pruebas redundantes. Los fallos se notifican y se reintentan conservando la caché anterior. No se confirma una mejora de FPS ni control del personaje; siguen pendientes las franjas del árbol, la iluminación y la mezcla de colores empaquetados. La repetición presenta 37 fotogramas en 30,049 segundos en dificultad Medium (1,231 FPS), igual que la medición anterior junto al árbol.",
      "imageAlt": "Menú de dificultad Medium con tablas de texturas en ejecución; persisten las franjas brillantes del árbol"
    },
    "yotei-selected-flat-reads": {
      "title": "Menos lecturas y menor coste de compilación",
      "summary": "Las lecturas FLAT seleccionan primero el búfer, conservando solapamientos, direcciones no alineadas y avisos de error. El test controlado reduce la compilación de 46,55 a 39,36 segundos y el pico de memoria privada de 3,96 a 3,37 GB. Se descartó la variante con bucles más lenta. Las pruebas Vulkan pasan. No son FPS del juego; persisten las rayas y el renderizado incompleto, sin control del personaje confirmado. El runner instalado muestra 37 fotogramas en 30,046 segundos ante el árbol (1,231 FPS), sin mejora de FPS demostrada.",
      "imageAlt": "Árbol en la selección de dificultad; persisten las rayas verticales brillantes"
    },
    "yotei-compiler-memory-audit": {
      "title": "Compilación inicial y presión de memoria",
      "summary": "La inspección de hilos activos confirma que el controlador compila durante la pausa posterior al árbol. El módulo compute original tarda 59,47 segundos y alcanza 7,40 GB de memoria privada en una prueba aislada. Reutilizar su entrada de caché tarda 14 ms; se conserva una copia de la caché anterior para repetir el juego. La optimización de SPIR-V sin conexión no mejora sustancialmente este caso. Son mediciones del compilador, no FPS del juego. Persisten las franjas del árbol y las escenas posteriores incompletas; el control del personaje sigue sin confirmarse.",
      "imageAlt": ""
    },
    "yotei-compact-shader-analysis": {
      "title": "Menos memoria de shaders; 1,26 FPS junto al árbol",
      "summary": "El IR de diagnóstico sin uso se libera al ejecutar el flujo decodificado. Junto al árbol, los arrays adicionales de 648 análisis de shaders ocupan cero bytes; se conservan el código original y las instrucciones decodificadas. La prueba presenta 38 fotogramas en 30,044 segundos (1,26 FPS), dentro del intervalo anterior, sin demostrar una mejora repetible. Pasan cinco pruebas específicas y las pruebas nativas de imágenes y materiales de Vulkan. Persisten las franjas del árbol y no se confirma el control del personaje. Runner y PDB locales actualizados con copia de seguridad.",
      "imageAlt": ""
    },
    "yotei-sparse-regions-repeat": {
      "title": "Repetición junto al árbol: 1,23 FPS y límite de memoria",
      "summary": "El ejecutable local actualizado presenta 37 fotogramas en 30,043 segundos junto al árbol (1,23 FPS), sin mejora demostrada frente a los 1,26 FPS anteriores. Llega a una secuencia 3D incompleta, con compilaciones iniciales largas y mezcla de colores empaquetados no compatible. La protección de diagnóstico detiene la prueba tras 1158 segundos al acercarse al límite de memoria comprometida del sistema. El control del personaje sigue sin confirmar; la captura muestra fallos de materiales e iluminación.",
      "imageAlt": "Escena posterior al árbol con materiales e iluminación incompletos"
    },
    "yotei-sparse-material-regions": {
      "title": "Índices de materiales precisos y shaders más pequeños",
      "summary": "La repetición anterior junto al árbol registra 1,26 FPS; persisten las largas compilaciones iniciales y la escena oscura posterior. La búsqueda de texturas conserva ahora los índices posibles tras aplicar la máscara, sin incluir todos los registros intermedios. Las páginas capturadas contiguas comparten una región verificada. Un shader de fragmentos de prueba con una tabla amplia se reduce un 22,8 % con el mismo resultado; 12 pruebas de memoria y 26 de sampler superan la validación de Vulkan. La nueva prueba del juego continúa. Aún no se confirma una mejora de FPS ni el control del personaje.",
      "imageAlt": ""
    },
    "yotei-integer-material-flat-reads": {
      "title": "Índices enteros de materiales y lecturas de memoria verificadas",
      "summary": "La tabla capturada ahora resuelve 84 texturas 2D válidas en vez de 229 candidatos con imágenes de matriz falsas. La prueba del juego supera esa lectura y revela después una lectura FLAT no compatible. La nueva ruta con comprobación de direcciones supera diez casos Vulkan; también pasan 26 casos de samplers. La repetición anterior junto al árbol registra 1,16 FPS, sin mejora demostrada. La compilación inicial y la presión de memoria siguen provocando pausas largas. Persisten fallos de iluminación y el control del personaje no está confirmado.",
      "imageAlt": ""
    },
    "yotei-checked-material-samplers": {
      "title": "Sampler recuperado; persisten grandes pausas tras el árbol",
      "summary": "La prueba conjunta de sampler y caché registra 1,23 FPS en el árbol y cinco fotogramas en 60 segundos después (0,083 FPS). Es otro momento de la cinemática, por lo que no demuestra una mejora. Se supera el rechazo original del material; una consulta posterior de textura sigue sin soporte. Pasan los tests de índices con signo y 26 casos Vulkan. Persisten las franjas, la iluminación incompleta y la mezcla de color empaquetado sin implementar. No se alcanza el control del personaje. La compilación está aislada; el runner instalado no cambia.",
      "imageAlt": "Superficies incompletas de personajes después del árbol"
    },

    "yotei-material-pointer-checks": {
      "title": "Árbol a 1,30 FPS; punteros de materiales",
      "summary": "La repetición presenta 39 fotogramas en 30 segundos junto al árbol y solo cuatro en 60 segundos en la escena oscura. La iluminación y los personajes siguen incompletos; no se ha confirmado el control. La reproducción de datos del shader detecta ahora 60 descriptores de texturas. Diez pruebas Vulkan verifican las tablas de materiales y señalan los registros no compatibles seleccionados por el shader. La validación del arreglo en el juego sigue pendiente.",
      "imageAlt": "Personajes incompletos en la escena oscura posterior al árbol"
    },
    "yotei-color-content-generations": {
      "title": "Nuevo ensayo de color y ajustes de caché",
      "summary": "La variante UNORM mide 1,23 FPS en el árbol. Una escena posterior presenta un fotograma en 60 segundos durante una pausa larga; no es una tasa estable de juego. Persisten errores de iluminación, geometría y mezcla de colores. Los siguientes ajustes de caché y memoria superan siete grupos Vulkan y cinco pruebas del núcleo; su beneficio en el juego y el control del personaje no están confirmados.",
      "imageAlt": "Escena oscura después del árbol con defectos gráficos pendientes"
    },
    "yotei-color-transfer-memory": {
      "title": "Transferencias de color compartidas; árbol a 1,40 FPS",
      "summary": "Se eliminan los búferes de lectura individuales de los destinos de color. Brillo y árbol presentan 42 fotogramas en 30 segundos: unos 1,40 FPS frente a 1,26. El historial de caché difiere y no permite atribuir la mejora. Persisten las franjas; se alcanza la película ilustrada, sin confirmar el control del personaje.",
      "imageAlt": "Selección de dificultad junto al árbol; persisten las franjas"
    },
    "yotei-illustrated-movie-compilation": {
      "title": "Película ilustrada alcanzada; pausas de compilación",
      "summary": "El ejecutable actualizado supera el árbol y la cinemática oscura hasta la película ilustrada. El control del personaje sigue sin confirmarse. La repetición del árbol mantiene 1,26 FPS; la reutilización tras lecturas no aporta una mejora adicional de FPS demostrada. Un fotograma posterior tarda 239,4 segundos, incluidos 234,9 creando pipelines de cómputo. El aumento de la caché de texturas coincide con el cambio de escena y no demuestra una aceleración. Persisten los problemas de iluminación, franjas y un recurso de pixel shader ausente.",
      "imageAlt": "Película ilustrada tras el árbol y la cinemática oscura; control del personaje sin confirmar"
    },
    "yotei-post-tree-texture-reuse": {
      "title": "Escena tras el árbol: compilación y recarga de texturas",
      "summary": "La compilación combinada llega a una cinemática muy oscura tras la configuración. Un fotograma en frío tarda 59,3 segundos, incluidos 35,4 en crear pipelines gráficos. Reducir las cachés para limitar la memoria provoca varios GiB de cargas de texturas por fotograma. Una prueba Vulkan independiente confirma que las lecturas de storage images ya no invalidan las texturas muestreadas. Los FPS durante el juego y el control del personaje siguen sin confirmarse; persisten las franjas y un recurso de pixel shader sin resolver.",
      "imageAlt": "Cinemática muy oscura tras el árbol; control del personaje sin confirmar"
    },
    "yotei-array-layer-coherence": {
      "title": "Capas coherentes: vuelven los detalles del árbol",
      "summary": "El seguimiento de superficies de color se limita a las capas seleccionadas para evitar que las vecinas invaliden su contenido en la GPU. Los arrays compatibles actualizan las capas modificadas en la GPU. El árbol registra 1,23 FPS durante 30 segundos, frente a 1,03 del control, con distintas fases de animación e historial de caché. La corteza vuelve a verse, pero persisten las rayas brillantes. La carga posterior alcanza el límite de memoria; no se ha confirmado el control del personaje.",
      "imageAlt": "Corteza y ramas visibles con rayas verticales brillantes"
    },
    "yotei-candidate-visual-check": {
      "title": "Prueba del candidato: persisten las estelas del árbol",
      "summary": "La tercera prueba mide 1,30 FPS en el árbol con otros límites de caché, pero muestra más estelas. Restaurar el límite de destinos de renderizado no lo corrige visiblemente. El usuario cierra la prueba durante la preparación de la escena; no se confirma el juego tras la cinemática. No es una mejora de FPS verificada; el ejecutable instalado sigue siendo el de referencia hasta una comparación visual controlada.",
      "imageAlt": "Prueba del candidato: persisten las estelas del árbol"
    },
    "yotei-post-tree-dynamic-state": {
      "title": "Mediciones del árbol y reutilización de pipelines gráficos",
      "summary": "Antes del cambio, las mediciones del árbol dan 0,83–0,97 FPS. Dos intentos de continuar se detienen deliberadamente cerca del límite de memoria comprometida de Windows. El sesgo de profundidad y las referencias stencil dinámicos eliminan 61 variantes redundantes de una captura de 1.007 pipelines; las pruebas de GPU pasan. No demuestra una mejora de FPS durante el juego y las franjas luminosas persisten.",
      "imageAlt": "Árbol en la selección de dificultad con franjas verticales luminosas aún visibles"
    },
    "little-nightmares-saves-performance": {
      "title": "Guardado y carga verificados; 3,73–4,46 FPS en juego",
      "summary": "Las escrituras y el cambio de tamaño de archivos conservan datos reales; continuar tras reiniciar carga la primera habitación. Los cambios de HTILE, las lecturas de GPU agrupadas y cuatro hilos de copia dan 4,46 FPS junto a la maleta y 3,73 FPS tras moverse en muestras de 30 segundos. El ejecutable instalado coincide con el medido. Siguen pendientes los 5 FPS, los materiales correctos y un arranque fiable; el informe documenta shaders omitidos y fallos intermitentes de memoria.",
      "imageAlt": "Six junto a la maleta en la primera habitación; persisten iluminación oscura y materiales reflectantes incorrectos"
    },
    "little-nightmares-gameplay": {
      "title": "Se alcanza el juego: 2,16 FPS medidos",
      "summary": "Los anillos de cómputo nativos corrigen la detención repetible tras 510 fotogramas. La escritura diferida revela después un fallo MallocBinned3 al iniciar partida; una nueva prueba con escritura inmediata alcanza el control del personaje y 3540 fotogramas antes de detenerse voluntariamente. Dos muestras de 30 segundos dan 65 fotogramas cada una: 2,16 FPS combinados. El perfil activa la escritura inmediata. Persisten defectos gráficos y guardados vacíos.",
      "imageAlt": "Six con su mechero en la primera habitación; materiales e iluminación presentan defectos"
    },
    "little-nightmares-startup": {
      "title": "Título restaurado tras corregir el arranque y los descriptores",
      "summary": "Se corrigieron imports de Trinity e IPMI, eventos gráficos nativos y validación de dimensiones de dispatch. BITSET restaura el título y la configuración inicial. Dos arranques alcanzan el título; gameplay y estabilidad prolongada siguen sin verificarse. Una repetición finaliza tras esperar 120 segundos al hilo de renderizado durante la configuración inicial; la estabilidad no está confirmada.",
      "imageAlt": "Título de Little Nightmares Enhanced Edition e indicación Press X en PS5PCEM"
    },
    "subnautica-performance-repeat-2": {
      "title": "Segunda medición tras un nuevo inicio",
      "summary": "Nuevo proceso, mismo ejecutable y partida Survival: menú a 15,50 FPS; dos mediciones de 30 segundos sin pausa y con cámara fija a 12,70 y 8,50 FPS, 10,60 FPS combinados. Salida 1080p, Speed, cachés calientes. No hubo una parada de diez segundos en estos intervalos, pero persisten retrasos más cortos. El inicio anterior dio 9,52 FPS de media. Es variación entre pruebas, no una nueva optimización; no se alcanzan los 30 FPS.",
      "imageAlt": "Lugar nevado del accidente y HUD de supervivencia de Subnautica: Below Zero en la medición del 3 de octubre"
    },
    "subnautica-performance-repeat": {
      "title": "Nueva medición con el ejecutable actual",
      "summary": "Repetición del 3 de octubre, PPSA02457 v1.022.125: el ejecutable instalado restaura la partida Survival y muestra el lugar nevado del accidente y el HUD. Se mide la versión actual tras los cambios compartidos del renderizador para GTA III; esta prueba no añade correcciones nuevas. Menú principal: 14,67 FPS. Dos mediciones de 30 segundos, sin pausa y con cámara fija: 7,27 y 11,77 FPS; 9,52 FPS combinados. La primera incluye un bloqueo de 9,998 segundos. Salida 1080p, ajuste Speed, cachés calientes. La medición válida anterior fue de 7,93 FPS, pero no es una comparación controlada de mejora. No se alcanzan los 30 FPS.",
      "imageAlt": "Lugar nevado del accidente y HUD de supervivencia de Subnautica: Below Zero en la medición del 3 de octubre"
    },
    "gta3-startup-reflections": {
      "title": "Corregidos el final de los vídeos y la actualización de los reflejos verdes",
      "summary": "El lanzador real llega automáticamente al menú en 139 segundos sin las dos cachés activas del emulador. Los borrados pendientes de búferes e imágenes terminan antes de escribir las nuevas caras de los reflejos, eliminando el tinte verde y los reflejos verde neón observados. Las condiciones uniformes con valores actuales y límites comprobados retiran las referencias inactivas tanto de la preparación como de SPIR-V. La escena inicial probada no registra errores de dibujo/cómputo ni enlaces de almacenamiento sin resolver. Las consultas indexadas de recursos y las claves compactas de variantes reducen la preparación repetida. Una muestra fija inicial da 8,27 FPS; 10 FPS siguen sin confirmar. Las sombras móviles/duplicadas notificadas y una llamada rechazada con solo un shader de vértices al inicializar siguen en investigación.",
      "imageAlt": "Gameplay inicial de GTA III con el ejecutable instalado actualizado tras corregir el inicio y los reflejos"
    },
    "gta3-renderer-performance": {
      "title": "Correcciones de colores, reflejos y preparación de recursos",
      "summary": "El ejecutable instalado actualizado llega a Give Me Liberty con control del personaje. Las muestras en la posición inicial dan 8.10–8.97 FPS en modo Performance, con Bloom y Motion Blur desactivados y Classic Lighting activado. Análisis escalares compartidos, copias de texturas dentro de la GPU y menores costes auxiliares acompañan las correcciones gráficas. El informe recoge ajustes, muestras más lentas y límites; no se ha demostrado jugabilidad completa.",
      "imageAlt": "Personaje y coche de GTA III en Callahan Bridge tras corregir colores y reflejos"
    },
    "gta3-ngg-gameplay": {
      "title": "Exportaciones NGG corregidas; primera misión y movimiento verificados",
      "summary": "El ejecutable instalado llega a Give Me Liberty con mundo, personaje, vehículo, HUD y minimapa visibles. W mueve al personaje y D cambia su dirección. La corrección general de NGG restaura las 32 capas de corrección de color. La muestra mide 0,97 FPS; persisten sobreexposición verde, recursos ausentes, cierres y bloqueos intermitentes.",
      "imageAlt": "Personaje de GTA III corriendo hacia un coche en Callahan Bridge, con HUD y fuerte sobreexposición verde"
    },
    "gta3-ampr-startup": {
      "title": "Importaciones AMPR resueltas; pantalla de condiciones alcanzada",
      "summary": "Versión de desarrollo del 2 de octubre, PPSA03527 v1.007: se resuelven 13 importaciones AMPR ausentes. Dos procesos nuevos llegan a la pantalla legible de condiciones tras pulsar Cross para avanzar desde una pantalla inicialmente vacía. La pantalla de condiciones muestra unos 30 FPS. No se ha medido el rendimiento durante el juego. No se han verificado la jugabilidad, las partidas guardadas ni el audio. Persisten diagnósticos de shaders y emulación incompleta de esperas y contadores.",
      "imageAlt": "Pantalla de condiciones de Rockstar en GTA III, renderizada por PS5PCEM"
    },
    "gta3-pkg-extraction": {
      "title": "Alineación NAPS corregida; paquete extraído por completo",
      "summary": "Se extraen los 48 archivos, incluidos eboot.bin, seis módulos y dos archivos PAK. Coinciden las sumas de los dos índices PAK y pasan las 21 pruebas. El arranque se comprobó por separado."
    },
    "subnautica-startup": {
      title: "Caída al arrancar por una cabecera de shader mal leída",
      summary:
        "Las primeras sesiones se detenían en seco en la misma dirección invitada. El lector de shaders de Unity había tomado cuatro bytes de datos de malla como una longitud de cadena con signo y escrito un terminador en memoria no mapeada. Corregir el comportamiento de los descriptores de archivo que había detrás llevó al título más allá del arranque.",
    },
    "subnautica-menu-missing": {
      title: "El menú faltaba porque la inicialización del audio se quedaba colgada",
      summary:
        "El fondo animado ya corría, pero no aparecía ningún menú: la corrutina de inicialización de la plataforma se había detenido dentro de FMOD, dejando para siempre vacíos los servicios que espera la pantalla de inicio. Fueron las últimas mediciones de la época 4K antes del paso a 1080p nativo.",
      imageAlt:
        "Pantalla de título de Subnautica: Below Zero sin su menú, renderizada por PS5PCEM",
    },
    "subnautica-native-1080p": {
      title: "Salida 1080p nativa y preparación de recursos más barata",
      summary:
        "La presentación pasó a 1920×1080 nativo, y la ruta gráfica compartida dejó de copiar estructuras de instrucciones decodificadas durante la preparación de recursos y la interpretación escalar. Play, Options y Credits son legibles; los artefactos de agua e iluminación siguen ahí.",
      imageAlt:
        "Menú de Subnautica: Below Zero en 1080p nativo, renderizado por PS5PCEM",
    },
    "subnautica-menu-performance": {
      title: "Una tanda de recortes de CPU en la ruta de dibujo compartida",
      summary:
        "Preparación de índices, búsqueda de pipelines, instantáneas de registros escalares, sondeo de colas e inicialización del espacio de trabajo se abarataron uno a uno, todo sin condición propia de ningún título. El menú se quedó en torno a 17 FPS, aún lejos del objetivo de 30 FPS.",
      imageAlt:
        "Menú de Subnautica: Below Zero desde la compilación de desarrollo medida, renderizado por PS5PCEM",
    },
    "subnautica-new-game": {
      "title": "Una partida nueva llega a la zona inicial",
      "summary": "Compilación de desarrollo del 1 de octubre, PPSA02457 v1.022.125: Supervivencia carga el mundo, reproduce la introducción y muestra la zona nevada del accidente con su HUD. Las correcciones evitan escrituras GPU obsoletas sobre memoria CPU, lecturas repetidas de búferes liberados y el borrado del color por pases de profundidad. Esta prueba no incluyó una partida completa, recuperación de guardados ni verificación del audio.",
      "imageAlt": "Zona inicial nevada de Subnautica: Below Zero con HUD de supervivencia, capturada en PS5PCEM"
    },
    "subnautica-lighting-baseline": {
      "title": "Prueba de iluminación: la carga sigue siendo inestable",
      "summary": "Tres pruebas adicionales de la compilación anterior fallaron durante la carga o la transición al mundo, después de dos pruebas que sí llegaron al juego. Un hilo puede detenerse mientras el audio continúa y la ventana queda negra. El registro anterior confirma además que un mip de 1×1 actualizaba erróneamente la textura base de 512×512. Estos fallos se registran por separado del ensayo exitoso; la carga estable aún no está confirmada."
    },
    "subnautica-colour-mips": {
      "title": "Mips de color corregidos en la GPU",
      "summary": "La búsqueda de texturas residentes distingue ahora los niveles mip y las capas. Las pirámides de color completas pueden ensamblarse en la GPU. Una prueba RG32F de seis niveles verifica los valores, una reescritura en el mismo fotograma y el muestreo sin lecturas adicionales hacia la CPU ni nuevas cargas de texturas; pasan 128 pruebas específicas. El juego sigue fallando al cargar, incluso en modo síncrono y con 8192 entradas de caché. La mejora de FPS en el mundo y el resultado final de iluminación siguen sin verificar."
    },
    "subnautica-windows-stack": {
      "title": "Límites de pila de Windows corrigen el cierre al iniciar",
      "summary": "Un ejemplo mínimo terminaba con 0x40010006 al emitir diagnósticos de Windows desde la pila HLE. El cambio de pila actualiza sus límites y las salidas del código invitado restauran el estado HLE. Pasan las salidas ANSI/Unicode, 8 pruebas de pila y 9 del puente nativo. La compilación instalada inicia sin depurador ni redirección de TEMP y restaura la partida. Sin pausa: 7.93 FPS durante 30.02 segundos. No es una comparación controlada; 30 FPS, gráficos completamente correctos y estabilidad prolongada siguen sin confirmarse.",
      "imageAlt": "Subnautica: Below Zero — Windows stack-boundary fix, 2026-10-02"
    },
    "subnautica-resource-scratch": {
      "title": "Menos coste de recursos; aviso stencil localizado",
      "summary": "Las grandes tablas de texturas indirectas ya no ocupan la pila de las llamadas normales. La recuperación de punteros comparte un estado de registros inmutable e inicializa solo el rango necesario del mapa de bits. Pasan 72 pruebas y las comprobaciones Vulkan específicas. Un proceso nuevo restaura la partida: 11.96 FPS durante 30.01 segundos sin pausa. El clima y el calentamiento impiden una comparación controlada; no se alcanzan 30 FPS. El aviso restante corresponde a una pasada stencil sin escritura de color. La corrección gráfica completa y la estabilidad prolongada siguen sin verificarse. Otra traza muestra mapeos repetidos de 4 MiB bajo el bloqueo de memoria. Reutilizar páginas físicas ya comprometidas y eliminar consultas nativas duplicadas reduce un 18 % la mediana de la microprueba de mapeo; no se demuestra una mejora en el juego.",
      "imageAlt": "Subnautica: Below Zero — resource preparation build, 2026-10-02"
    },
    "subnautica-descriptor-unmap": {
      "title": "Reutilización de descriptores y fallos unmap más seguros",
      "summary": "Se reutilizan los arrays de descriptores: la pila baja de 753.720 a 56 bytes sin cambiar el lote Vulkan. Otra prueba corrige fallos unmap que dejaban páginas nativas retiradas marcadas como legibles. Pasan 154 pruebas de renderizador/índice, 29 de memoria y 60 de envío, además de Vulkan con 4352 vistas de texturas. La primera carga nueva restaura la partida; una escena fija sin pausa registra 12,03 FPS durante 30,01 segundos. El clima y el calentamiento impiden una comparación controlada. Un recurso escalar sigue sin resolverse. No se han verificado 30 FPS, carga fiable ni una partida completa.",
      "imageAlt": "Subnautica: Below Zero — unpaused 12.03 FPS sample, 2026-10-02"
    },
    "subnautica-read-lease": {
      "title": "Menor pila de dibujo y lecturas de memoria protegidas",
      "summary": "El almacenamiento escalar reutilizable reduce la pila de dibujo de 447.424 a 32.640 bytes. Otro fallo al calcular hashes revela una carrera entre comprobar y leer: las copias y hashes de GPU ahora retienen el mapeo hasta terminar. Pasan la prueba de liberación concurrente, 34 pruebas de memoria/búferes/índice y 60 de envío. El primer intento restaura el mundo guardado con 8,63 FPS durante 30,01 segundos sin pausa. El clima y el calentamiento impiden compararlo directamente con los 10,00 FPS anteriores. Una fuente de datos de shader sigue sin resolverse; no se confirman 30 FPS ni estabilidad prolongada. Un nuevo intento con el mismo ejecutable vuelve a fallar al cargar en hash + 0xf0. La prueba de lectura protegida pasa, pero este fallo observado no está corregido; se investiga el código que lo llama.",
      "imageAlt": "Subnautica: Below Zero — guest read lease build, 2026-10-02"
    },
    "subnautica-overlap-world": {
      "title": "Segunda recuperación y medición del solapamiento de búferes",
      "summary": "Un proceso nuevo vuelve a restaurar el mismo mundo guardado tras corregir la propiedad de los búferes. Las consultas indexadas mantienen el orden de escritura y el límite de 4096 búferes. Una comparación ABBA en pausa obtiene 11,93–12,23 FPS con recorrido lineal y 12,30–12,43 con índice; la pequeña diferencia no demuestra una mejora general. Otra medición sin pausa y con cámara fija cuenta 300 imágenes en 30,01 segundos: 10,00 FPS con clima y escarcha variables. Pasan 154 pruebas de backend/índice y cinco verificaciones Vulkan. Siguen pendientes los 30 FPS, la estabilidad prolongada y la corrección completa de los gráficos.",
      "imageAlt": "Subnautica: Below Zero — unpaused world, 2026-10-02"
    },
    "subnautica-save-recovery": {
      "title": "El mundo guardado carga tras corregir la propiedad de los búferes",
      "summary": "Una copia de 6 MiB desde la GPU se superponía a un objeto corrupto durante la carga. El caché ahora sigue la vida de cada asignación y rechaza resultados antiguos cuando se reutiliza una dirección. La primera prueba restaura el mundo nevado y permite caminar; todavía no demuestra estabilidad prolongada. Pasan 29 pruebas de memoria, 60 de envío de comandos y cuatro pruebas Vulkan específicas. Ampliar solo el caché dio 9,93 → 9,10 FPS en la misma escena pausada; el límite predeterminado no cambia. Aún no se alcanzan 30 FPS.",
      "imageAlt": "Subnautica: Below Zero — recovered world, 2026-10-02"
    },
    "subnautica-save-metadata": {
      "title": "Escritura y metadatos de guardado corregidos; la carga aún falla",
      "summary": "Guardar normalmente escribe y confirma un archivo de 213.388 bytes y vuelve al juego. Un proceso nuevo reconoce la partida con fecha y duración correctas, sin aviso de daños. Las correcciones generales abarcan las escrituras POSIX y la estructura completa de parámetros; pasan 52 pruebas de guardado y archivos. Al restaurar el mundo todavía aparece corrupción de memoria. Una comprobación independiente de búferes de comandos liberados pasa 60 pruebas; su relación con el fallo de carga no está demostrada."
    },
    "subnautica-vector-walk": {
      "title": "Menos trabajo de análisis CPU; la escena sigue a 7 FPS",
      "summary": "El análisis CPU de recursos evita interpretar operaciones puramente vectoriales, manteniendo las comprobaciones de dependencias y las instrucciones GPU. Otra corrección invalida ambas palabras de las máscaras vectoriales escritas. Pasan 71 pruebas escalares y nueve pruebas GPU. Los recorridos aislados tardan un 15–36 % menos; la última muestra de 30 segundos registra 7,00 FPS, sin una mejora comparativa controlada. Las copias, la preparación de recursos y los envíos siguen siendo costosos. El teclado ahora respeta el foco. Siguen pendientes los fallos de carga, una vinculación sin resolver y los 30 FPS.",
      "imageAlt": "Subnautica: Below Zero — 1920×1080 gameplay, 2026-10-02"
    },
    "subnautica-srgb-spans": {
      "title": "Corregida la escritura sRGB; las comprobaciones mip reutilizan sus rangos",
      "summary": "El G-buffer y la salida final capturados solicitaban sRGB pero usaban adjuntos UNORM, lo que oscurecía los colores al leerlos como sRGB. El renderizador ahora codifica las escrituras de color y conserva los bytes codificados al presentar la imagen. Una prueba GPU verifica el muestreo, el alfa y la salida con validación Vulkan; pasan 129 pruebas específicas. Las comprobaciones mip reutilizan sus rangos de memoria calculados. El informe recoge las pruebas en el juego y las limitaciones pendientes. La nueva prueba llega a la zona nevada con materiales visiblemente más claros y registra 9,49 FPS durante 30,05 segundos (referencia: 9,13 FPS). Las diferencias de clima y efectos impiden confirmar una mejora; siguen pendientes los 30 FPS, una vinculación escalar sin resolver y los fallos intermitentes de carga.",
      "imageAlt": "Zona nevada e interfaz de supervivencia de Subnautica Below Zero tras corregir la escritura de color sRGB"
    },
    "subnautica-mip-coherence": {
      "title": "Memoria mip: eliminadas las transferencias repetidas",
      "summary": "La traza del juego mostró diez lecturas de niveles RG32F por fotograma (2730 KiB), seguidas de nuevas cargas. La validación distingue ahora una escritura GPU comprobada de una sustitución por la CPU. Pasan cuatro casos Vulkan con niveles lineales/empaquetados y seguimiento de memoria, junto con 129 pruebas específicas. En la nueva ejecución, las transferencias de los destinos de color del menú bajan a cero: los diez niveles permanecen en la GPU. Siguen pendientes la iluminación oscura, los fallos intermitentes de carga y los 30 FPS. La versión llega a la escena nevada: 260 fotogramas en 30,01 segundos sin moverse equivalen a 8,66 FPS. No se ha demostrado una mejora global de FPS.",
      "imageAlt": "Zona nevada del accidente y HUD de Subnautica: Below Zero tras corregir la coherencia mip; la iluminación sigue oscura"
    },

    "yotei-intro-video": {
      title: "El vídeo de intro se decodifica y se reproduce",
      summary:
        "Las unidades de acceso H.264 que el título entrega a la biblioteca de vídeo invitada se decodifican ahora en el anfitrión, se convierten desde NV12 con coeficientes BT.709 y se ritman a cerca de una imagen por intervalo de pantalla, para que un título que alimenta fotogramas tan rápido como se los acepten no se queme una película entera en segundos. El fotograma del motor detrás del vídeo seguía negro, así que fue solo una etapa de reproducción.",
      imageAlt:
        "Un fotograma de intro de Ghost of Yōtei, decodificado y presentado por PS5PCEM",
    },
    "yotei-bonus-notices": {
      title: "De la intro a los avisos de bonus y la calibración de brillo",
      summary:
        "La reproducción de la intro pasó a ser continua a unos 30 FPS nativos del flujo, y la sesión cruzó la carga por streaming de los recursos del menú hasta el indicador de carga, los avisos Digital Deluxe Bonus, Gift of the Northern Star y Pre-order Bonus, y la calibración de brillo: imagen del lobo, instrucciones, deslizador y glifo de confirmación todos legibles.",
      imageAlt:
        "Pantalla de calibración de brillo de Ghost of Yōtei con la imagen del lobo, renderizada por PS5PCEM",
    },
    "yotei-difficulty": {
      title: "La selección de dificultad se dibuja sobre una escena 3D cargada",
      summary:
        "La composición del menú llegó a la selección de dificultad dibujada sobre geometría 3D real, con árboles y partes del fondo visibles y la música del menú sonando. Hicieron falta varios minutos de intro y carga de escena, y los fotogramas llegaban a 0,6 FPS.",
      imageAlt:
        "Selección de dificultad de Ghost of Yōtei sobre una escena 3D cargada, renderizada por PS5PCEM",
    },
    "yotei-tree-scene": {
      title: "El audio de las películas funciona y aparecen escenas 3D tardías",
      summary:
        "Las películas de intro ganaron sonido, empezando a la par que la pista en vez de quedarse mudas, después de decodificar el ATRAC9 multicanal como flujos mono entrelazados en disposiciones de 2 a 36 canales. La sesión llegó a escenas 3D tardías, incluida la del árbol, a 0,73 FPS, y la secuencia de carga siguiente perdió el dispositivo Vulkan.",
      imageAlt: "Escena del árbol de Ghost of Yōtei, renderizada por PS5PCEM",
    },
    "yotei-command-writes": {
      title: "Las escrituras del procesador de comandos sobreviven a la relectura diferida",
      summary:
        "Una escritura explícita del procesador de comandos dentro de un búfer de almacenamiento en caché podía perderse cuando un resultado de GPU más antiguo se publicaba encima, porque la ruta de volcado solo comparaba la dirección base del búfer. Indexar los búferes que se solapan y publicar solo rangos de escritura probados corrigió la corrupción de cabecera resultante.",
      imageAlt:
        "Escena del árbol de Ghost of Yōtei tras las correcciones de escritura de comandos, renderizada por PS5PCEM",
    },
    "yotei-null-images": {
      title:
        "Texturas totalmente nulas tratadas como no enlazadas, y recuperación de descriptores más rápida",
      summary:
        "Las texturas que se demuestran enteramente a cero usan ahora semántica de imagen no enlazada en vez de hacer que se rechace el shader, y la recuperación escalar de descriptores reutiliza valores intermedios dentro de una llamada: un caso anidado bajó de 504 lecturas a 18 y corrió unas 4,6× más rápido en aislamiento. Aun así, dos comprobaciones del runner instalado se detuvieron esperando a la GPU antes de la escena del árbol y se cortaron a propósito tras el diagnóstico.",
      imageAlt:
        "Aviso Digital Deluxe Bonus de Ghost of Yōtei antes de la espera de GPU del 1 de octubre, renderizado por PS5PCEM",
    },

    "bhh-startup": {
      title: "Una espera infinita durante la carga, corregida",
      summary:
        "El título podía detenerse en su primer fotograma negro o a mitad de la carga de recursos mientras su proceso y sus hilos de audio seguían vivos: el hilo de carga esperaba indefinidamente después de que una lectura de archivo devolviera un error de entrada/salida. Tratar correctamente las lecturas de archivo vigiladas por la GPU levantó el bloqueo.",
      imageAlt:
        "Menú principal de Big Helmet Heroes tras la corrección del arranque, renderizado por PS5PCEM",
    },
    "bhh-menu": {
      title: "Un menú principal correcto, y a dónde se va el tiempo",
      summary:
        "Con el direccionamiento de texturas Gen5 de una muestra, los destinos de render en capas y el orden de canales de salida corregidos, el menú se dibuja bien con sus modelos de personajes, texturas e iluminación. El perfilado situó el coste en el backend gráfico del anfitrión — preparación de recursos, copias de memoria invitada a Vulkan y sincronización — y no en la compilación de pipelines.",
      imageAlt:
        "Menú principal de Big Helmet Heroes con modelos de personajes e iluminación, renderizado por PS5PCEM",
    },
    "bhh-copies": {
      title:
        "Copias de mosaico más anchas, desalojo más barato y vigilancia de páginas agrupada",
      summary:
        "El conversor de disposición copia ahora una tirada horizontal completa de 16 bytes siempre que su ecuación de dirección demuestra que esos bytes son contiguos, en vez de mover píxel a píxel. El desalojo de la caché de búferes dejó de recorrer las 4.096 entradas, las páginas invitadas vecinas se vigilan en grupos, y los búferes Vulkan terminados se reciclan.",
      imageAlt:
        "Escena de tutorial de Big Helmet Heroes tras las optimizaciones de copia, renderizada por PS5PCEM",
    },
    "bhh-menu-performance-20261010": {
      title: "Menos transferencias, con la hierba conservada",
      summary: "Prueba del menú del 10 de octubre: mediana de 9,4 FPS (9,0–9,5) durante 45 segundos, frente a 4,9 antes. La coherencia de recursos, las lecturas GPU acotadas, la reutilización de texturas volumétricas y los envíos asíncronos reducen trabajo repetido. Se retiró una regresión intermedia del stencil y la hierba densa vuelve a verse. Los contadores de errores muestreados son cero; no se confirman 15 FPS estables ni gráficos sin defectos.",
      imageAlt: "Menú de Big Helmet Heroes con personajes, textos legibles y hierba naranja densa",
    },
    "bhh-scalar-history": {
      title: "Contabilidad escalar recortada, sin ganancia de fotogramas que mostrar",
      summary:
        "Los puntos de control de recursos dejaron de llevar historial de cargas escalares sin usar, y el análisis escalar completo evita recorridos redundantes en las visitas hacia delante. Los casos aislados se abarataron un 9–45%, pero las muestras de juego comparables quedaron prácticamente iguales — 157 ms en el menú frente a 154,5 ms en el control — y el informe lo dice sin rodeos.",
      imageAlt:
        "Tutorial de Big Helmet Heroes tras el cambio de contabilidad de cargas escalares, renderizado por PS5PCEM",
    },

    "quake-playable": {
      title: "Jugable y completable",
      summary:
        "El responsable confirmó una partida completa. El trabajo detrás abarcó importaciones de arranque y listados de directorios, escrituras diferidas al G-buffer, muestreadores de comparación de profundidad y las lecturas de búferes tipados de las que dependen los vértices de los modelos y los datos de iluminación. La geometría de PNJ ausente volvió.",
      imageAlt: "Pantalla de título de Quake II, renderizada por PS5PCEM",
    },
    "quake-rendering": {
      title: "Render revisado, con picos de 60–70 FPS",
      summary:
        "Una revisión como PPSA09477 v1.003 encontró la iluminación de los niveles, las texturas, las armas y los PNJ todos visibles, lo que cierra los informes anteriores de mundo oscuro y modelos ausentes. La reutilización de búferes y los borrados por GPU redujeron el coste de las transferencias; las escenas ligeras alcanzan picos de 60–70 FPS mientras los combates cargados siguen más lentos.",
      imageAlt:
        "Quake II, partida con un nivel iluminado, enemigos visibles y el arma del jugador, renderizada por PS5PCEM",
    },

    "tetris-first-render": {
      title: "El primer fotograma reconocible salido del grafo de arranque",
      summary:
        "595 llamadas de dibujo invitadas y 63 despachos de cómputo se completaron sin una sola llamada rechazada, produciendo el primer fotograma de partículas reconocible. Como el destino de salida 4K registrado seguía negro, la presentación recurrió a convertir un intermedio de 1920×1080: una etapa de render temprana, no un menú.",
      imageAlt:
        "El primer fotograma de partículas reconocible de Tetris Effect, renderizado por PS5PCEM",
    },
    "tetris-license-journey": {
      title: "Pantalla de licencia y selección de Journey, varias veces más rápidas",
      summary:
        "Una composición traducida sustituyó los reemplazos 4K especulativos, y publicar rellenos lineales de metadatos eliminó la interfaz duplicada y la costura vertical. La mediana de los fotogramas de licencia bajó de 235 ms a 159 ms, y los fotogramas muestreados de Journey de 1127–1276 ms a 318–396 ms. Elementos oscuros de la interfaz y un fallo del decodificador invitado siguen ahí.",
    },

    "rita-intro-menu": {
      title: "Intro de la distribuidora, menú de título y la escena de detrás",
      summary:
        "El título se asentó en un bucle estable de gráficos y audio a 1920×1080 y dibujó su secuencia animada de la distribuidora, el menú de título y la escena posterior al menú. Esa escena viene de un destino invitado real de 480×270 llevado por la cadena CRT y de posprocesado, lo que sustituyó el ruido a pantalla completa anterior.",
      imageAlt:
        "Intro de la distribuidora de Mighty Morphin Power Rangers: Rita's Rewind, renderizada por PS5PCEM",
    },
    "rita-playable": {
      title: "Jugable y completable",
      summary:
        "El responsable confirmó una partida completa el 24 de septiembre. La captura muestra al Ranger rojo en la fase de entrenamiento del Command Center con HUD, barra de vida, objetivos e indicaciones de botones, todos respondiendo al mando. La ruta de reserva de escalado CRT, muy ajustada, sigue siendo necesaria en el equipo de referencia.",
      imageAlt:
        "Rita's Rewind, partida con el Ranger rojo en el Command Center, renderizada por PS5PCEM",
    },

    "jets-tutorial": {
      title: "START GAME llega al tutorial en 4K",
      summary:
        "El contenido del título se resolvió, el registro de recursos AGC se completó, y el bucle completo de gráficos, cómputo y salida se sostuvo. START GAME pasó la pantalla de carga hasta un tutorial reconocible en 3840×2160, y una sesión sin supervisión siguió viva más allá de la presentación 300.",
      imageAlt:
        "Tutorial de Jets 'n' Guns 2, renderizado por PS5PCEM",
    },
    "jets-playable": {
      title: "Jugable y completable",
      summary:
        "El responsable confirmó una partida completa. Niveles, HUD, puntuación, enemigos y la escena en parallax se dibujan todos correctamente. El perfilado de un fotograma de 70 ms encontró 18 ms esperando a la GPU en 33 envíos, 11 ms en puntos de control de recursos y 13 ms preparando 894 búferes invitados.",
      imageAlt:
        "Jets 'n' Guns 2, partida con la nave del jugador, el HUD y la puntuación, renderizada por PS5PCEM",
    },
    "jets-audio": {
      title: "El audio deja de cortarse a sí mismo",
      summary:
        "Dos puertos de salida activos se disputaban el dispositivo de audio del anfitrión, desmontando la mezcla y reabriendo el dispositivo varias veces por fotograma. La versión 0.3.2 corrigió el enrutado; el estado previo de jugable y completable no se vio afectado.",
    },

    "cat-quest-render-fixes": {
      title:
        "Un mundo del revés, texto corrupto y colores cambiados, todos corregidos",
      summary:
        "El mundo se dibujaba del revés mientras la interfaz no; la cobertura de fragmentos y las pasadas de solo plantilla corrompían el texto de los menús; faltaba la interfaz AGC original para la correspondencia de interpolantes, así que el arte de aventura y los decorados usaban salidas de vértice a fragmento equivocadas; y los formatos de salida registrados se ignoraban, intercambiando rojo y azul. Los cuatro quedaron corregidos.",
      imageAlt:
        "Lista de idiomas de Cat Quest III con texto legible recortado dentro de su panel, renderizada por PS5PCEM",
    },
    "cat-quest-playable": {
      title: "Jugable y completable",
      summary:
        "El responsable confirmó una partida completa. En paralelo, el trabajo de traducción de shaders por fotograma muestreado bajó de unos 40 ms a 7 ms y las subidas de búferes de unos 125 MiB a 65–75 MiB, llevando la isla inicial de unos 148 ms a una mediana de 124 ms.",
      imageAlt:
        "Cat Quest III, partida en la isla con el HUD, montañas y mar azul, renderizada por PS5PCEM",
    },

    "precinct-title-menu": {
      title: "Las dos películas de intro, el menú de título y un primer fotograma de juego",
      summary:
        "El grafo invitado de seis imágenes se enlazó, los complementos de Unity arrancaron, y las dos películas de intro se reprodujeron en 4K sincronizado con sonido estéreo antes de que aparecieran el arte del título y una confirmación NEW GAME legible. Una sesión anterior protegida llegó al aviso de Cruz y produjo la primera imagen de juego verificada en el motor.",
      imageAlt:
        "The Precinct, menú de título con la confirmación NEW GAME, renderizado por PS5PCEM",
    },
    "sarah-playable": {
      title: "Jugable y completable en el límite de fotogramas",
      summary:
        "Partida completa confirmada, con el menú de título y la primera escena manteniendo el límite de 60 FPS: 5.280 presentaciones en 90 segundos. La carga exigió primero restaurar eboot.bin y sce_module/libc.prx desde las copias que dejó el parcheador de eboot de la propia copia tras truncar ambos.",
      imageAlt:
        "Dreaming Sarah, escena de bosque con un PNJ, renderizada por PS5PCEM",
    },
    "terminator-playable": {
      title: "Jugable y completable",
      summary:
        "Terminado sin problemas reportados. Fondos, personajes, HUD, texturas y colores son todos correctos, y los fotogramas de arranque en caliente miden 22–65 ms. El alfa de las texturas, el orden de canales y el muestreo sRGB conservan el balance de color previsto.",
      imageAlt:
        "Terminator 2D, partida con el personaje, el HUD y una escena desértica, renderizada por PS5PCEM",
    },
    "asterix-playable": {
      title: "Jugable y completable",
      summary:
        "Partida completa confirmada a 28–31 ms por fotograma, con una sesión de desarrollo de 3.000 presentaciones sin envíos rechazados. La composición a pantalla completa se queda residente en la GPU, y la salida conserva la orientación de la ventana invitada sin pasar por la memoria del anfitrión.",
      imageAlt:
        "Asterix & Obelix: Slap Them All!, partida con el HUD y un cartel GO, renderizada por PS5PCEM",
    },
    "jurassic-playable": {
      title: "Jugable y completable",
      summary:
        "Partida completa confirmada. El render de arranque quedó restaurado junto con el logotipo del título, la petición de confirmación, las carátulas de la colección y la vista previa animada. Recorrer las vistas previas puede seguir agotando un grupo de descriptores multimedia, tras lo cual las vistas posteriores se congelan.",
      imageAlt:
        "Pantalla de selección de Jurassic Park Classic Games Collection con carátulas, renderizada por PS5PCEM",
    },
    "reanimal-title-menu": {
      title: "Un menú de título animado en 4K, sin sus etiquetas",
      summary:
        "Los módulos nativos y de firmware se resolvieron, la secuencia del logotipo de la compañía se reprodujo, y el menú de título animado en 3840×2160 se sostuvo con su fondo de boya, logotipo, reflejos del agua y aviso SELECT visibles. Las etiquetas centrales siguen siendo solo pequeñas marcas rojas, así que la navegación nunca se verificó.",
      imageAlt:
        "Menú de título animado de REANIMAL con etiquetas incompletas, renderizado por PS5PCEM",
    },
    "propagation-bootstrap": {
      title: "Arranque de Unreal hasta el primer envío",
      summary:
        "El paquete de 8,8 GiB se montó, el arranque de ICU y de la configuración se completó, el archivo global de shaders precompilado se abrió, se crearon los shaders AGC, y el primer búfer de comandos se envió. La sesión es anterior a los constructores de paquetes de sincronización actuales y hay que repetirla.",
    },
    "pistol-whip-modules": {
      title: "Los módulos VR se cargan, los archivos de Unity empiezan a cargar",
      summary:
        "El complemento nativo de PS VR2 y el módulo Burst se cargaron ambos, y el título empezó a cargar sus archivos de datos de Unity. Avanzar más espera soporte de gafas, seguimiento y OpenXR en el anfitrión, que el proyecto ha aplazado a propósito.",
    },
  },
};

export default es;
