# Camino · Santiago

Guía web estática en español para descubrir los Caminos de Santiago y preparar un viaje. El proyecto está construido con **HTML, CSS y JavaScript nativos**: no necesita instalar paquetes, compilar ni configurar un servidor de aplicaciones.

La web reúne información orientativa sobre rutas y etapas, un planificador personal, una lista interactiva de material y cinco propuestas de identidad visual en SVG.

## Contenido

- [Características](#características)
- [Puesta en marcha](#puesta-en-marcha)
- [Páginas del sitio](#páginas-del-sitio)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Personalización y mantenimiento](#personalización-y-mantenimiento)
- [Datos y fuentes](#datos-y-fuentes)
- [Publicación](#publicación)

## Características

- Diseño adaptable a escritorio, tableta y móvil.
- Navegación entre páginas con menú móvil.
- Imágenes y gráficos locales organizados en `img/` y `svg/`.
- Filtros interactivos de rutas y etapas, búsqueda de contenido y orden por distancia.
- Planificador que calcula una propuesta según camino, origen, modalidad, ritmo, días, descansos, fecha y presupuesto.
- Guardado de preferencias en el navegador mediante `localStorage`.
- Lista de mochila con filtros, selección de equipo y estimación de peso.
- Cinco propuestas de logo vectorial, visibles en la portada y disponibles para descargar.
- Resumen de itinerario imprimible desde el navegador.
- Tipografías de Google Fonts con alternativas locales del sistema si no hay conexión.

## Puesta en marcha

### Opción rápida

Abre `index.html` en un navegador moderno. La navegación básica funciona como sitio estático. Para que el guardado local y las descargas se comporten de forma uniforme entre navegadores, se recomienda abrir el proyecto con un servidor local.

### Servidor local con Python

Desde la carpeta del proyecto, ejecuta uno de estos comandos:

```bash
# Windows
py -m http.server 8000

# macOS o Linux
python3 -m http.server 8000
```

Después visita [http://localhost:8000](http://localhost:8000). Para detener el servidor, vuelve a la terminal y pulsa `Ctrl+C`.

También puedes usar la extensión Live Server de Visual Studio Code o cualquier servidor estático equivalente.

## Páginas del sitio

| Página | Archivo | Contenido |
| --- | --- | --- |
| Inicio | `index.html` | Portada, accesos destacados, buscador rápido para iniciar el planificador y galería de cinco logos SVG descargables. |
| Rutas | `rutas.html` | Once rutas y variantes, con información resumida y controles para filtrar por camino o dificultad y ordenar por distancia. |
| Etapas | `etapas.html` | Catálogo de etapas orientativas, filtro por camino y búsqueda por localidad o nombre de etapa. |
| Planifica | `planifica.html` | Configuración del viaje, propuesta de calendario, descansos, ritmo, presupuesto, guardado local e impresión. |
| Material | `material.html` | Preparación de mochila con catálogo interactivo, filtros y cálculos de peso y progreso. |

### Portada y acceso rápido

El formulario de inicio permite elegir un camino y los días disponibles. Al continuar abre el planificador con esos valores precargados en la dirección de la página. La galería de logos se encuentra en la portada, bajo el identificador `#logos`.

### Planificador

El calendario distribuye matemáticamente los kilómetros del recorrido entre las jornadas indicadas. Sirve como borrador para organizar el viaje y no como itinerario oficial: no tiene en cuenta con precisión el desnivel, los horarios, la disponibilidad de alojamiento ni los servicios de cada localidad.

El presupuesto total es una estimación basada en el importe diario elegido. El plan se guarda en el almacenamiento local del navegador y no se envía a un servidor.

## Estructura del proyecto

```text
camino-santiago/
├── index.html                 # Portada y galería de logos
├── rutas.html                 # Catálogo y filtros de rutas
├── etapas.html                # Buscador y filtro de etapas
├── planifica.html             # Formulario y resultado del planificador
├── material.html              # Lista interactiva de equipamiento
├── README.md                  # Esta documentación
├── css/
│   └── styles.css             # Estilos compartidos y diseño adaptable
├── img/
│   ├── catedral-santiago.png  # Imagen principal de Santiago
│   ├── camino-galicia.png     # Imagen de apoyo
│   └── concha-holografica.png # Ilustración de la vieira
├── js/
│   ├── app.js                 # Navegación y filtros de rutas
│   ├── stages.js              # Datos y lógica de etapas
│   ├── planner.js             # Datos y lógica del planificador
│   └── material.js            # Catálogo y lógica de equipamiento
└── svg/
    ├── shell-star.svg         # Símbolo actual de la interfaz
    ├── logo-prototipo-01-concha.svg
    ├── logo-prototipo-02-estrella.svg
    ├── logo-prototipo-03-monograma.svg
    ├── logo-prototipo-04-sello.svg
    └── logo-prototipo-05-horizonte.svg
```

## Personalización y mantenimiento

### Colores, tipografía y diseño

Los colores principales y las tipografías están definidos como variables CSS al principio de `css/styles.css`. El mismo archivo contiene los estilos de todas las páginas y los ajustes para distintos tamaños de pantalla.

### Rutas

Las tarjetas se encuentran en `rutas.html`. Sus atributos `data-path`, `data-difficulty` y `data-distance` alimentan los filtros y el ordenamiento implementados en `js/app.js`. Mantén los valores de esos atributos alineados con las opciones de los controles de filtro.

### Etapas

El catálogo y sus agrupaciones están definidos en `js/stages.js`. Al añadir o editar una etapa, revisa el nombre del camino, las localidades, la distancia y los datos usados por el filtro de `etapas.html`.

### Planificador

Las rutas, puntos de inicio, distancias aproximadas, localidades de referencia y recomendaciones por camino se mantienen en `js/planner.js`. Los campos del formulario se encuentran en `planifica.html`. Los cambios de identificadores HTML deben coincidir con los selectores JavaScript.

### Material

El catálogo, categorías, pesos estimados y comportamiento de filtros están en `js/material.js`; los selectores y el contenido de la página están en `material.html`.

### Logos e imágenes

Los cinco logos son archivos SVG independientes en `svg/`. Se pueden abrir y editar con un editor de texto o una herramienta vectorial. La galería de la portada enlaza a cada archivo para descargarlo. Las imágenes de la web están en `img/`; conserva esas rutas al sustituir o añadir imágenes.

## Datos y fuentes

Las rutas, distancias y etapas se ofrecen con fines orientativos. Pueden variar según el punto de inicio, las variantes elegidas y la fuente consultada. Comprueba el trazado, el estado del camino, los alojamientos y los servicios con información actual antes de viajar.

Enlaces de consulta incluidos en el sitio y en la guía:

- [Oficina del Peregrino — planificación](https://oficinadelperegrino.com/preparacion/planificacion/)
- [Oficina del Peregrino — requisitos de la Compostela](https://oficinadelperegrino.com/peregrinacion/la-compostela/)
- [Turismo de Galicia — Camino Francés y etapas](https://www.caminodesantiago.gal/documents/17639/885411/Camino%20Franc%C3%A9s?version=1.4#page=1)
- [Spain.info — Camino Francés](https://www.spain.info/es/ruta/camino-frances-santiago/)
- [Turismo de Segovia — Camino de Madrid](https://www.turismodesegovia.com/es/camino-de-santiago/el-camino-de-santiago-de-madrid)

## Publicación

El proyecto no requiere un proceso de compilación. Publica el contenido de esta carpeta en cualquier alojamiento de sitios estáticos, como GitHub Pages, Netlify, Vercel o un servidor web propio. Asegúrate de subir juntos los archivos HTML y las carpetas `css/`, `js/`, `img/` y `svg/`, conservando sus nombres y rutas relativas.

Las tipografías se cargan desde Google Fonts; si el visitante está sin conexión, se mostrarán las alternativas del sistema. El resto de los recursos visuales usados por la web está en el propio proyecto.
