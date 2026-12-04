# Calendario de Adviento Navideño · ImArixu

Web 100% estática e interactiva del **Calendario de Adviento Navideño (días 1 al 24)** para el canal de Twitch de **[ImArixu](https://www.twitch.tv/imarixu)**, diseñada con estética de feria/pueblo navideño iluminado y preparada para publicarse directamente en **GitHub Pages** (tanto en subruta `/nombre-repo/` como en dominio raíz) sin necesidad de servidor Node, PHP ni paso de compilación.

## Estructura del proyecto

```text
.
├── .nojekyll                # Evita que Jekyll ignore archivos/carpetas en GitHub Pages
├── index.html               # Punto de entrada con 100% de rutas relativas (./)
├── assets/
│   └── favicon.svg          # Favicon navideño SVG
├── css/
│   ├── tokens.css           # Paleta festiva, tipografía, contraste WCAG y tokens
│   ├── atmosphere.css       # Cielo nocturno, guirnalda de luces cálidas y colinas nevadas
│   ├── motion.css           # Animaciones elásticas 60fps, destellos dorados y prefers-reduced-motion
│   ├── layout.css           # Cartel de madera con nieve/gorro/muérdago, pestañas y cinta final
│   ├── components.css       # Cuadrícula 6×4, casillas con lazo rojo/nieve, sello YA ABIERTO y vistas
│   ├── modal.css            # Modal elástico con ilustración grande, copiar anuncio y enlace Twitch
│   └── moderator.css        # Panel discreto de Modo Moderador / Preview y toasts
├── data/
│   ├── calendarData.js      # Dataset exacto de los 24 días, categorías y reglas
│   └── illustrations.js     # 20 ilustraciones SVG festivas a todo color + 18 iconos UI
└── js/
    ├── main.js              # Orquestador principal, eventos, atajos y portapapeles
    ├── store.js             # Persistencia localStorage (0/24 cerrados por defecto) y sandbox Mod
    ├── atmosphere.js        # Motor Canvas 2D (requestAnimationFrame) de nieve y bokeh cálido
    ├── motion.js            # Indicador deslizante de pestañas, glint de puntero y bursts festivos
    └── ui/
        ├── header.js        # Cartel de madera principal y controles FX / Moderador
        ├── tabs.js          # Pestañas Calendario, Resumen de Premios, Ticket Dorado y Reglas
        ├── calendarView.js  # Cuadrícula 6×4, progreso y filtros por categoría
        ├── summaryView.js   # Vista Resumen de Premios agrupada por categoría
        ├── rulesView.js     # Vista Ticket Dorado (tarjeta foil) y Reglas del evento
        ├── dayModal.js      # Modal de apertura del día con anuncio copiable
        ├── modDrawer.js     # Drawer de Modo Moderador / Preview no destructivo
        ├── footer.js        # Muñeco de nieve, árbol iluminado y cinta festiva inferior
        └── toast.js         # Notificaciones toast accesibles
```

## Cómo publicarlo en GitHub Pages

1. Sube todos los archivos de este repositorio a GitHub (por ejemplo a la rama `main`).
2. Entra en tu repositorio en GitHub → **Settings** → **Pages**.
3. En **Build and deployment** → **Source**, selecciona **Deploy from a branch**.
4. Elige la rama **`main`** y la carpeta **`/ (root)`**, y pulsa **Save**.
5. En ~1 minuto quedará publicado y funcionando en `https://<tu-usuario>.github.io/<nombre-repo>/`.

## Prueba en local

Al usar ES Modules nativos (`<script type="module">`), sirve la carpeta con cualquier servidor estático local:

```bash
# Opción 1 (Python)
python -m http.server 8080

# Opción 2 (Node)
npx serve .
```

Luego abre `http://localhost:8080`.

## Atajos útiles

- **`Shift + M`** (o botón discreto **Moderador**): abre el **Modo Preview / Moderador** en sandbox aislado para probar cualquier día (1–24), simular fechas de diciembre, abrir/cerrar días manualmente, activar el Modo Misterio en directo o cerrar todos los días (reset a 0/24).
- **`Esc`**: cierra el modal o el panel de moderador.
- **`←` / `→`**: navega entre pestañas (en la barra de tabs) o entre días dentro del modal en Modo Moderador.
