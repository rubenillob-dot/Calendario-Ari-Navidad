/**
 * MotionEngine · Utilidades de animación fluida a 60fps
 * Calendario de Adviento Navideño · ImArixu
 *
 * Incluye:
 *  - prefersReducedMotion()
 *  - getEffectiveFxMode()
 *  - createTabIndicator(navEl, options)
 *  - attachPointerSheen(rootEl, selector)
 *  - triggerRevealSpark(containerEl, accent)
 */

const VALID_FX_MODES = new Set(['full', 'soft', 'off']);
const MAX_TILT_DEG = 2.8;
const SPARK_CLEANUP_MS = 850;

const SPARK_PALETTES = {
  gold: ['var(--gold-300, #f7e3b0)', 'var(--gold-400, #e8c474)', '#fff4d4', 'var(--gold-500, #cfa049)'],
  crimson: ['var(--crimson-400, #e55973)', 'var(--gold-300, #f7e3b0)', '#ff9eb0', 'var(--crimson-500, #c53a56)'],
  emerald: ['var(--emerald-400, #42c99b)', 'var(--gold-300, #f7e3b0)', '#9ef0d2', 'var(--emerald-500, #269c75)'],
  twitch: ['var(--twitch-400, #a98bff)', 'var(--gold-300, #f7e3b0)', '#d5c6ff', 'var(--twitch-500, #8763f5)'],
  frost: ['var(--frost-400, #7cc9f7)', '#e6f5ff', 'var(--gold-300, #f7e3b0)', '#a9dcfa'],
};

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function rand(min, max) {
  return min + Math.random() * (max - min);
}

/**
 * Devuelve true si el sistema/usuario prefiere movimiento reducido.
 * @returns {boolean}
 */
export function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return Boolean(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

/**
 * Devuelve el modo efectivo de efectos ('full' | 'soft' | 'off').
 * Si prefersReducedMotion() es true, devuelve 'off' para animaciones decorativas.
 * @returns {'full' | 'soft' | 'off'}
 */
export function getEffectiveFxMode() {
  if (prefersReducedMotion()) {
    return 'off';
  }
  if (typeof document === 'undefined') {
    return 'full';
  }
  const raw = document.documentElement?.dataset?.fx || 'full';
  return VALID_FX_MODES.has(raw) ? raw : 'full';
}

/**
 * Crea un indicador deslizante GPU-friendly para navegación de pestañas.
 * Mide la pestaña con aria-selected="true" y posiciona .tab-indicator
 * mediante transform: translate3d(x, 0, 0) y width.
 *
 * @param {HTMLElement | null} navEl
 * @param {{ tabSelector?: string, indicatorSelector?: string }} [options]
 * @returns {{ update: () => void, destroy: () => void }}
 */
export function createTabIndicator(
  navEl,
  { tabSelector = '[role="tab"]', indicatorSelector = '.tab-indicator' } = {},
) {
  const noop = { update() {}, destroy() {} };
  if (!navEl || typeof window === 'undefined') {
    return noop;
  }

  const indicator = navEl.querySelector(indicatorSelector);
  if (!indicator) {
    return noop;
  }

  let destroyed = false;
  let scheduledRafId = null;
  let readyRaf1 = null;
  let readyRaf2 = null;
  let resizeObserver = null;

  const measureAndApply = () => {
    if (destroyed) return;

    const activeTab =
      navEl.querySelector(`${tabSelector}[aria-selected="true"]`) ||
      navEl.querySelector(`${tabSelector}.is-active`);

    if (!activeTab) {
      indicator.style.opacity = '0';
      return;
    }

    // Fase de lectura agrupada (sin escrituras intercaladas)
    const navRect = navEl.getBoundingClientRect();
    const tabRect = activeTab.getBoundingClientRect();
    const scrollLeft = navEl.scrollLeft || 0;
    const clientLeft = navEl.clientLeft || 0;

    if (tabRect.width <= 0) {
      return;
    }

    const x = Math.round((tabRect.left - navRect.left + scrollLeft - clientLeft) * 100) / 100;
    const width = Math.round(tabRect.width * 100) / 100;

    // Fase de escritura agrupada
    indicator.style.transform = `translate3d(${x}px, 0, 0)`;
    indicator.style.width = `${width}px`;
    if (indicator.style.opacity === '0') {
      indicator.style.opacity = '';
    }
  };

  const scheduleUpdate = () => {
    if (destroyed || scheduledRafId !== null) return;
    scheduledRafId = window.requestAnimationFrame(() => {
      scheduledRafId = null;
      measureAndApply();
    });
  };

  const update = () => {
    if (destroyed) return;
    if (scheduledRafId !== null) {
      window.cancelAnimationFrame(scheduledRafId);
      scheduledRafId = null;
    }
    measureAndApply();
  };

  // Primer posicionamiento sin transición brusca
  indicator.removeAttribute('data-ready');
  measureAndApply();

  readyRaf1 = window.requestAnimationFrame(() => {
    readyRaf1 = null;
    if (destroyed) return;
    measureAndApply();
    readyRaf2 = window.requestAnimationFrame(() => {
      readyRaf2 = null;
      if (destroyed) return;
      indicator.dataset.ready = 'true';
    });
  });

  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => {
      scheduleUpdate();
    });
    resizeObserver.observe(navEl);
    navEl.querySelectorAll(tabSelector).forEach((tabEl) => {
      resizeObserver.observe(tabEl);
    });
  }

  window.addEventListener('resize', scheduleUpdate, { passive: true });

  if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (!destroyed) {
        scheduleUpdate();
      }
    });
  }

  const destroy = () => {
    if (destroyed) return;
    destroyed = true;

    if (scheduledRafId !== null) {
      window.cancelAnimationFrame(scheduledRafId);
      scheduledRafId = null;
    }
    if (readyRaf1 !== null) {
      window.cancelAnimationFrame(readyRaf1);
      readyRaf1 = null;
    }
    if (readyRaf2 !== null) {
      window.cancelAnimationFrame(readyRaf2);
      readyRaf2 = null;
    }
    if (resizeObserver) {
      resizeObserver.disconnect();
      resizeObserver = null;
    }
    window.removeEventListener('resize', scheduleUpdate);
  };

  return { update, destroy };
}

/**
 * Adjunta brillo reactivo al puntero (--mx, --my) y micro-inclinación contenida
 * (--rx, --ry máx ±3deg) usando delegación de eventos y throttling por rAF.
 * Solo se activa en dispositivos con puntero fino y modo FX 'full'.
 *
 * @param {HTMLElement | null} rootEl
 * @param {string} [selector='.day-tile, .golden-ticket-card']
 * @returns {{ destroy: () => void }}
 */
export function attachPointerSheen(rootEl, selector = '.day-tile, .golden-ticket-card') {
  const noop = { destroy() {} };
  if (!rootEl || typeof window === 'undefined') {
    return noop;
  }

  const finePointerQuery =
    typeof window.matchMedia === 'function' ? window.matchMedia('(pointer: fine)') : null;

  const isFinePointer = () => Boolean(finePointerQuery?.matches);

  let destroyed = false;
  let activeCard = null;
  let pendingPoint = null;
  let rafId = null;

  const resetCard = (card) => {
    if (!card) return;
    card.style.setProperty('--mx', '50%');
    card.style.setProperty('--my', '50%');
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
    card.classList.remove('is-pointer-active');
  };

  const clearActive = () => {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    pendingPoint = null;
    if (activeCard) {
      resetCard(activeCard);
      activeCard = null;
    }
  };

  const flushFrame = () => {
    rafId = null;
    if (destroyed || !pendingPoint) return;

    const { card, clientX, clientY } = pendingPoint;
    pendingPoint = null;

    if (!isFinePointer() || getEffectiveFxMode() !== 'full') {
      clearActive();
      return;
    }

    if (activeCard && activeCard !== card) {
      resetCard(activeCard);
    }
    activeCard = card;

    // Lectura única seguida de escrituras de custom properties
    const rect = card.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const nx = clamp((clientX - rect.left) / rect.width, 0, 1);
    const ny = clamp((clientY - rect.top) / rect.height, 0, 1);

    const rx = (0.5 - ny) * 2 * MAX_TILT_DEG;
    const ry = (nx - 0.5) * 2 * MAX_TILT_DEG;

    card.style.setProperty('--mx', `${(nx * 100).toFixed(2)}%`);
    card.style.setProperty('--my', `${(ny * 100).toFixed(2)}%`);
    card.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    card.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    card.classList.add('is-pointer-active');
  };

  const onPointerMove = (event) => {
    if (destroyed || event.pointerType === 'touch') return;

    if (!isFinePointer() || getEffectiveFxMode() !== 'full') {
      if (activeCard) clearActive();
      return;
    }

    const rawTarget = event.target instanceof Element ? event.target.closest(selector) : null;
    const card = rawTarget && rootEl.contains(rawTarget) ? rawTarget : null;

    if (!card) {
      if (activeCard) clearActive();
      return;
    }

    if (activeCard && activeCard !== card) {
      resetCard(activeCard);
      activeCard = card;
    }

    pendingPoint = {
      card,
      clientX: event.clientX,
      clientY: event.clientY,
    };

    if (rafId === null) {
      rafId = window.requestAnimationFrame(flushFrame);
    }
  };

  const onPointerOut = (event) => {
    if (!activeCard) return;
    const related = event.relatedTarget;
    if (!related || !(related instanceof Node) || !activeCard.contains(related)) {
      clearActive();
    }
  };

  const onPointerLeave = () => {
    clearActive();
  };

  rootEl.addEventListener('pointermove', onPointerMove, { passive: true });
  rootEl.addEventListener('pointerout', onPointerOut, { passive: true });
  rootEl.addEventListener('pointerleave', onPointerLeave, { passive: true });
  rootEl.addEventListener('pointercancel', onPointerLeave, { passive: true });
  window.addEventListener('blur', onPointerLeave);

  const destroy = () => {
    if (destroyed) return;
    destroyed = true;
    clearActive();
    rootEl.removeEventListener('pointermove', onPointerMove);
    rootEl.removeEventListener('pointerout', onPointerOut);
    rootEl.removeEventListener('pointerleave', onPointerLeave);
    rootEl.removeEventListener('pointercancel', onPointerLeave);
    window.removeEventListener('blur', onPointerLeave);
  };

  return { destroy };
}

/**
 * Emite motas ligeras de destello (.reveal-spark) desde el centro del contenedor.
 * Respeta prefers-reduced-motion y data-fx:
 *  - 'off'  : no genera nodos.
 *  - 'soft' : 8 motas discretas.
 *  - 'full' : 16 motas radiales elegantes.
 * Se auto-eliminan tras 850ms.
 *
 * @param {HTMLElement | null} containerEl
 * @param {'gold' | 'crimson' | 'emerald' | 'twitch' | 'frost'} [accent='gold']
 */
export function triggerRevealSpark(containerEl, accent = 'gold') {
  if (!containerEl || typeof document === 'undefined' || typeof window === 'undefined') {
    return;
  }

  const mode = getEffectiveFxMode();
  if (mode === 'off' || prefersReducedMotion()) {
    return;
  }

  const count = mode === 'soft' ? 8 : 16;
  const palette = SPARK_PALETTES[accent] || SPARK_PALETTES.gold;
  const fragment = document.createDocumentFragment();
  const createdNodes = [];

  for (let i = 0; i < count; i += 1) {
    const spark = document.createElement('span');
    const shapeRoll = i % 3;
    const shapeClass =
      shapeRoll === 0
        ? ' reveal-spark--star'
        : shapeRoll === 1
          ? ' reveal-spark--diamond'
          : '';

    spark.className = `reveal-spark${shapeClass}`;
    spark.setAttribute('aria-hidden', 'true');

    const baseAngle = (Math.PI * 2 * i) / count;
    const angle = baseAngle + rand(-0.22, 0.22);
    const distance = mode === 'soft' ? rand(30, 62) : rand(40, 96);

    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;
    const rot = rand(-170, 170);
    const size = shapeRoll === 0 ? rand(7, 10) : rand(4.5, 7.5);
    const delay = rand(0, 75);
    const duration = rand(600, 760);
    const color = palette[i % palette.length];

    spark.style.setProperty('--dx', `${dx.toFixed(1)}px`);
    spark.style.setProperty('--dy', `${dy.toFixed(1)}px`);
    spark.style.setProperty('--rot', `${rot.toFixed(1)}deg`);
    spark.style.setProperty('--spark-color', color);
    spark.style.setProperty('--spark-size', `${size.toFixed(1)}px`);
    spark.style.setProperty('--spark-delay', `${Math.round(delay)}ms`);
    spark.style.setProperty('--spark-dur', `${Math.round(duration)}ms`);

    fragment.appendChild(spark);
    createdNodes.push(spark);
  }

  containerEl.appendChild(fragment);

  window.setTimeout(() => {
    for (let i = 0; i < createdNodes.length; i += 1) {
      createdNodes[i].remove();
    }
  }, SPARK_CLEANUP_MS);
}
