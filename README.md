# Calendario de Adviento Navideño · ImArixu

Aplicación web interactiva del **Calendario de Adviento Navideño (días 1 al 24)** ambientada en el canal de Twitch de **[ImArixu](https://www.twitch.tv/imarixu)**, con estética oscura minimalista navideña, animaciones fluidas a 60fps, persistencia en `localStorage` y **Modo Preview / Moderador** no destructivo.

## Inicio rápido

```bash
npm install
npm run dev
```

Para generar el build de producción en `dist/`:

```bash
npm run build
npm run preview
```

## Características principales

- **Atmósfera multicapa y nieve Canvas 2D (`requestAnimationFrame`)**: base oscura con gradientes radiales, patrón nórdico de bajo contraste, motas doradas y nieve con 3 planos de profundidad. Incluye selector de efectos (**Completo / Suave / Apagado**) y respeto automático a `prefers-reduced-motion`.
- **24 casillas artesanales**: 5 variantes visuales (`ornate`, `aurora`, `ribbon`, `crest`, `starlight`), 4 estados claros (`bloqueada`, `disponible`, `hoy`, `abierta`) y 5 días especiales destacados (`1`, `6`, `12`, `18`, `24`).
- **3 vistas con pestañas animadas**:
  - **Calendario**: cuadrícula 1–24, barra de progreso y filtros por categoría.
  - **Premios y Reglas**: reparto por categoría, rangos económicos de Fortnite (200–800 pavos) y reglas transparentes (incluyendo requisito de 48h de amistad de Epic).
  - **Modo Subs y Ticket Dorado**: tarjeta holográfica del Ticket Dorado, contador de participaciones acumuladas y ventajas exclusivas para subs.
- **Modal de apertura festivo**: animación de desempaquetado con destellos, condiciones rápidas, botón de copiar anuncio listo para Twitch/Discord con feedback (`¡Copiado!`) y acceso directo a `https://www.twitch.tv/imarixu`.
- **Modo Preview / Moderador (`Shift + M` o botón *Moderador*)**: permite simular cualquier fecha de diciembre (0–24), abrir cualquier día, inspeccionar estados visuales (`Real / Bloqueada / Hoy / Abierta`) y navegar por los 24 modales dentro de un **sandbox aislado** que no altera el progreso real guardado en `localStorage` salvo confirmación explícita.
