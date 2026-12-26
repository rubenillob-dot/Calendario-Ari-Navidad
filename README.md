# Calendario de Adviento Navideño · ImArixu

[![Web](https://img.shields.io/badge/Demo-GitHub%20Pages-c81d25?style=flat-square&logo=githubpages&logoColor=white)](https://rubenillob-dot.github.io/Calendario-Ari-Navidad/)
[![Twitch](https://img.shields.io/badge/Twitch-ImArixu-9146ff?style=flat-square&logo=twitch&logoColor=white)](https://www.twitch.tv/imarixu)
[![Stack](https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20ES%20Modules-1f6f50?style=flat-square)](#tecnologías-y-arquitectura)
[![Zero Dependencies](https://img.shields.io/badge/Dependencias-0%20externas-d99b26?style=flat-square)](#tecnologías-y-arquitectura)

Aplicación web interactiva del **Calendario de Adviento Navideño (del 1 al 24 de diciembre)** creada para la comunidad de **[ImArixu en Twitch](https://www.twitch.tv/imarixu)**.

Diseñada como una experiencia festiva 100% estática y sin frameworks, permite descubrir día a día sorteos, retos en directo, recompensas de Fortnite y dinámicas exclusivas de la comunidad con animaciones fluidas, atmósfera invernal y herramientas integradas para su uso en directo.

---

## ¿Qué es esta web?

Esta web sirve como **tablero interactivo oficial del evento navideño de ImArixu**. Durante los 24 días previos a Navidad, los seguidores pueden consultar el calendario, abrir las casillas disponibles y ver qué sorpresa, premio o reto corresponde a cada jornada.

Además de funcionar como punto de encuentro informativo para los espectadores, incluye un **Modo Moderador (Sandbox)** pensado específicamente para que la streamer y su equipo puedan presentar, probar o desvelar casillas en directo con total control y sin spoilers.

---

## Funcionalidades principales

- **Tablero interactivo de 24 días (1–24 de diciembre):** cuadrícula responsive (6×4 en escritorio) con indicador de progreso (`X / 24`), estado visual de casillas abiertas/cerradas, sello de `YA ABIERTO` y registro de ganadores en los sorteos resueltos.
- **Premios y dinámicas variadas:** incluye decoración del setup y retos en cámara, recompensas de Fortnite (paVos, gestos y mochila), partidas privadas con suscriptores, regalos de suscripción, VIPs (Reyes Magos y Sorteo VIP), 3 **Tickets Dorados** acumulables, el castigo del Grinch y el Gran Premio Final (**Sorteo de unas Gafas Horus X**).
- **6 escenas animadas de apertura de regalos:** al abrir una casilla cerrada se reproduce una animación SVG articulada a 60 fps protagonizada por personajes navideños (*Muñeco de Nieve*, *Trineo de Papá Noel*, *El Grinch Travieso*, *Duende Mágico*, *Rodolfo el Reno* y *Estrella de Navidad*), acompañada de destellos festivos.
- **Sonido navideño procedural (Web Audio API):** motor de audio integrado sin archivos externos que sintetiza campanillas, cascabeles, suspense y apertura de regalo en tiempo real, con botón rápido de `Sonido ON/OFF`.
- **Atmósfera invernal y rendimiento adaptable:** nieve y partículas bokeh renderizadas en Canvas 2D (`requestAnimationFrame`), luces navideñas animadas y selector de efectos visuales (`FX: Completo / Suave / Apagado`) compatible con `prefers-reduced-motion`.
- **Integración con la comunidad (Twitch y Fortnite):** acceso directo al canal de Twitch, requisitos de participación, banner con copia rápida del código de creador **`ARIXU`** y botón dentro de cada día para copiar anuncios listos para el chat.
- **Modo Moderador / Preview en sandbox:** panel lateral aislado (`Shift + M`) para simular cualquier fecha de diciembre, abrir o cerrar casillas sin afectar el estado real, activar el **Modo Misterio** (oculta días futuros en pantalla durante el directo) y aplicar o restaurar el progreso guardado en `localStorage`.

---

## Tecnologías y arquitectura

El proyecto está construido con **estándares web nativos**, sin dependencias de terceros ni paso de compilación (*zero-build*):

| Capa | Tecnología / Enfoque |
| :--- | :--- |
| **Estructura y accesibilidad** | HTML5 semántico, atributos ARIA, gestión de foco y soporte de navegación por teclado |
| **Estilos y diseño** | CSS3 modular basado en *design tokens* (`tokens.css`), tipografía Google Fonts (`Fredoka` y `Plus Jakarta Sans`) y diseño responsive |
| **Lógica y estado** | JavaScript ES Modules nativos con store reactivo y persistencia en `localStorage` |
| **Gráficos y animaciones** | Ilustraciones vectoriales SVG inline, animaciones GPU a 60 fps y motor de nieve en Canvas 2D |
| **Audio** | Síntesis procedural en el navegador mediante Web Audio API |
| **Alojamiento** | 100% estático con rutas relativas (`./`), optimizado para GitHub Pages |

---

## Estructura del proyecto

```text
.
├── .nojekyll                        # Desactiva el procesado de Jekyll en GitHub Pages
├── index.html                       # Punto de entrada principal con rutas relativas (./)
├── assets/
│   ├── bg-mama-noel-renos.jpg       # Ilustración de fondo invernal
│   └── favicon.svg                  # Favicon navideño vectorial
├── css/
│   ├── tokens.css                   # Variables de color, tipografía y contraste
│   ├── atmosphere.css               # Cielo nocturno, aurora, fondo y guirnalda de luces
│   ├── motion.css                   # Animaciones 60 fps, apertura de regalos y reduced-motion
│   ├── layout.css                   # Cartel de madera principal, cabecera, pestañas y pie
│   ├── components.css               # Banners comunitarios, progreso y cuadrícula de 24 casillas
│   ├── modal.css                    # Modal de detalle de cada día y botón de anuncio
│   └── moderator.css                # Drawer de Modo Moderador / Preview y notificaciones toast
├── data/
│   ├── calendarData.js              # Dataset de los 24 días, premios, ganadores y reglas
│   ├── illustrations.js             # Ilustraciones SVG festivas e iconos de interfaz
│   └── revealScenes.js              # 6 escenas SVG animadas para la apertura de regalos
└── js/
    ├── main.js                      # Orquestador principal, eventos, atajos y portapapeles
    ├── store.js                     # Gestión de estado, persistencia localStorage y sandbox
    ├── atmosphere.js                # Motor Canvas 2D de nieve y bokeh cálido
    ├── audio.js                     # Sintetizador de sonidos navideños (Web Audio API)
    ├── motion.js                    # Brillo reactivo en tarjetas, partículas y secuencia de apertura
    └── ui/
        ├── header.js                # Cartel navideño de madera y controles (Sonido, FX, Moderador)
        ├── tabs.js                  # Barra de navegación con indicador deslizante
        ├── calendarView.js          # Banners de creador/Twitch, progreso y cuadrícula 6×4
        ├── dayModal.js              # Modal de apertura de cada día y anuncio copiable
        ├── modDrawer.js             # Panel de control del Modo Moderador / Preview
        ├── summaryView.js           # Módulo de vista resumen por categorías
        ├── rulesView.js             # Módulo de vista Ticket Dorado y reglas del evento
        ├── footer.js                # Escena navideña inferior y cinta de cierre
        └── toast.js                 # Sistema de notificaciones toast accesibles
```

---

## Ejecución en local

Al utilizar **ES Modules nativos** (`<script type="module">`), el proyecto debe servirse desde un servidor HTTP local (no abriendo `index.html` directamente como archivo `file://`):

```bash
# 1. Clona el repositorio
git clone https://github.com/rubenillob-dot/Calendario-Ari-Navidad.git
cd Calendario-Ari-Navidad

# 2. Levanta un servidor estático local (elige una opción)
python -m http.server 8080
# o con Node.js:
npx serve .
```

Después, abre `http://localhost:8080` en tu navegador (o la URL que indique `serve`).

---

## Despliegue en GitHub Pages

El repositorio ya incluye `.nojekyll` y rutas relativas (`./`), por lo que funciona tanto en dominio raíz como en subruta (`/Calendario-Ari-Navidad/`):

1. Sube los archivos a la rama `main` del repositorio en GitHub.
2. Ve a **Settings** → **Pages**.
3. En **Build and deployment** → **Source**, selecciona **Deploy from a branch**.
4. Selecciona la rama **`main`** y la carpeta **`/ (root)`**, y pulsa **Save**.
5. En aproximadamente un minuto quedará publicado en `https://<usuario>.github.io/<repositorio>/`.

---

## Atajos de teclado

| Atajo | Acción |
| :--- | :--- |
| **`Shift + M`** | Abre o cierra el panel de **Modo Moderador / Preview** |
| **`Esc`** | Acelera la animación de apertura en curso o cierra el modal / panel de moderador |
| **`←` / `→`** | Navega entre días dentro del modal cuando el Modo Moderador está activo |

---

## Enlaces

- **Web del calendario:** [rubenillob-dot.github.io/Calendario-Ari-Navidad](https://rubenillob-dot.github.io/Calendario-Ari-Navidad/)
- **Canal oficial de Twitch:** [twitch.tv/imarixu](https://www.twitch.tv/imarixu)
