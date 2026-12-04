/**
 * Motor de Motion y Micro-interacciones para ImArixu Navidad.
 * - 100% ES Module nativo, sin dependencias externas.
 * - Respeta prefers-reduced-motion y el selector html[data-fx="full|soft|off"].
 * - 60fps estables sin layout thrashing (rAF + ResizeObserver + GPU transform/opacity).
 */

const VALID_FX_MODES = new Set(['full', 'soft', 'off']);

const BURST_PALETTES = {
  gold: ['#ffe680', '#ffd666', '#f4b63f', '#fff7d6', '#ffb732'],
  twitch: ['#b892ff', '#9f67ff', '#7b3aed', '#f3e8ff', '#ffd666'],
  setup: ['#3ee89c', '#38b279', '#a7f3d0', '#ffd666', '#f8fbff'],
  frost: ['#67c6ff', '#6bd1ff', '#dbeafe', '#f8fbff', '#ffe680'],
  finale: ['#ffd966', '#ffe680', '#6bd1ff', '#b892ff', '#ff6b7a', '#f8fbff'],
  grinch: ['#86ef56', '#4ade80', '#bef264', '#ff4d6d', '#ffe680'],
};

const BURST_SHAPES = [
  'burst-particle--star',
  'burst-particle--spark',
  'burst-particle--star',
  'burst-particle--dot',
];

const BURST_CLEANUP_MS = 900;

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function addMediaQueryListener(mq, handler) {
  if (!mq) return;
  if (typeof mq.addEventListener === 'function') {
    mq.addEventListener('change', handler);
  } else if (typeof mq.addListener === 'function') {
    mq.addListener(handler);
  }
}

function removeMediaQueryListener(mq, handler) {
  if (!mq) return;
  if (typeof mq.removeEventListener === 'function') {
    mq.removeEventListener('change', handler);
  } else if (typeof mq.removeListener === 'function') {
    mq.removeListener(handler);
  }
}

/**
 * Indica si el sistema operativo o navegador solicita reducir movimiento.
 * @returns {boolean}
 */
export function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Devuelve el modo de efectos efectivo ('full' | 'soft' | 'off').
 * Siempre devuelve 'off' cuando prefersReducedMotion() es true.
 * @returns {'full' | 'soft' | 'off'}
 */
export function getEffectiveFxMode() {
  if (prefersReducedMotion()) {
    return 'off';
  }
  if (typeof document === 'undefined' || !document.documentElement) {
    return 'full';
  }
  const raw =
    document.documentElement.dataset?.fx ||
    document.documentElement.getAttribute('data-fx') ||
    'full';
  return VALID_FX_MODES.has(raw) ? raw : 'full';
}

/**
 * Controlador de indicador deslizante de pestañas medido dinámicamente.
 * Usa ResizeObserver, window.resize, document.fonts.ready y translate3d(x, 0, 0).
 *
 * @param {HTMLElement | null} navEl
 * @param {{ tabSelector?: string, indicatorSelector?: string }} [options]
 * @returns {{ update: () => void, destroy: () => void }}
 */
export function createTabIndicator(
  navEl,
  { tabSelector = '[role="tab"]', indicatorSelector = '.tab-indicator' } = {}
) {
  if (!navEl || typeof window === 'undefined') {
    return {
      update() {},
      destroy() {},
    };
  }

  let destroyed = false;
  let rafId = null;
  let readyRafId = null;
  let isReady = false;
  const observedTabs = new WeakSet();

  function getIndicator() {
    return navEl.querySelector(indicatorSelector);
  }

  function getTabs() {
    return Array.from(navEl.querySelectorAll(tabSelector));
  }

  function findActiveTab(tabs) {
    return (
      tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') ||
      tabs.find((tab) => tab.classList.contains('is-active')) ||
      tabs[0] ||
      null
    );
  }

  function measureAndApply() {
    if (destroyed) return;

    const indicator = getIndicator();
    if (!indicator) return;

    const tabs = getTabs();
    if (resizeObserver) {
      for (const tab of tabs) {
        if (!observedTabs.has(tab)) {
          observedTabs.add(tab);
          resizeObserver.observe(tab);
        }
      }
    }

    const activeTab = findActiveTab(tabs);
    if (!activeTab) {
      indicator.style.width = '0px';
      indicator.style.opacity = '0';
      return;
    }

    // Fase de lectura (READ) antes de mutar estilos
    const navRect = navEl.getBoundingClientRect();
    const tabRect = activeTab.getBoundingClientRect();
    const scrollLeft = navEl.scrollLeft || 0;
    const clientLeft = navEl.clientLeft || 0;

    const width = Math.round(tabRect.width * 100) / 100;
    const x = Math.round((tabRect.left - navRect.left + scrollLeft - clientLeft) * 100) / 100;

    if (width <= 0) {
      return;
    }

    // Fase de escritura (WRITE)
    indicator.style.width = `${width}px`;
    indicator.style.transform = `translate3d(${x}px, 0, 0)`;

    if (!isReady) {
      isReady = true;
      // Activa data-ready="true" en el siguiente frame para evitar deslizar desde 0px en el primer render
      readyRafId = window.requestAnimationFrame(() => {
        readyRafId = null;
        if (!destroyed) {
          indicator.dataset.ready = 'true';
        }
      });
    } else if (indicator.dataset.ready !== 'true') {
      indicator.dataset.ready = 'true';
    }
  }

  function scheduleUpdate() {
    if (destroyed || rafId !== null) return;
    rafId = window.requestAnimationFrame(() => {
      rafId = null;
      measureAndApply();
    });
  }

  const resizeObserver =
    typeof window.ResizeObserver === 'function'
      ? new window.ResizeObserver(() => {
          scheduleUpdate();
        })
      : null;

  if (resizeObserver) {
    resizeObserver.observe(navEl);
    for (const tab of getTabs()) {
      observedTabs.add(tab);
      resizeObserver.observe(tab);
    }
  }

  window.addEventListener('resize', scheduleUpdate, { passive: true });
  navEl.addEventListener('scroll', scheduleUpdate, { passive: true });

  if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
    document.fonts.ready
      .then(() => {
        if (!destroyed) {
          scheduleUpdate();
        }
      })
      .catch(() => {});
  }

  // Medición inicial inmediata
  measureAndApply();

  return {
    update() {
      if (destroyed) return;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      measureAndApply();
    },

    destroy() {
      if (destroyed) return;
      destroyed = true;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (readyRafId !== null) {
        window.cancelAnimationFrame(readyRafId);
        readyRafId = null;
      }
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      window.removeEventListener('resize', scheduleUpdate);
      navEl.removeEventListener('scroll', scheduleUpdate);
    },
  };
}

/**
 * Seguimiento delegado de puntero para el brillo especular radial (--mx, --my).
 * Solo opera con puntero fino (pointer: fine) y modo efectivo 'full', usando rAF.
 *
 * @param {HTMLElement | null} rootEl
 * @param {string} [selector='.advent-card, .golden-pass-card']
 * @returns {{ destroy: () => void }}
 */
export function attachCardGlint(rootEl, selector = '.advent-card, .golden-pass-card') {
  if (!rootEl || typeof window === 'undefined') {
    return { destroy() {} };
  }

  const pointerQuery =
    typeof window.matchMedia === 'function' ? window.matchMedia('(pointer: fine)') : null;

  let isFinePointer = pointerQuery ? pointerQuery.matches : true;
  let destroyed = false;
  let rafId = null;
  let activeCard = null;
  let pendingCard = null;
  let pendingX = 0;
  let pendingY = 0;

  function clearActiveCard() {
    if (activeCard) {
      activeCard.classList.remove('is-glint-active');
      activeCard = null;
    }
  }

  function flushGlint() {
    rafId = null;
    if (destroyed) return;

    if (!isFinePointer || getEffectiveFxMode() !== 'full') {
      clearActiveCard();
      pendingCard = null;
      return;
    }

    const card = pendingCard;
    if (!card || !rootEl.contains(card)) {
      clearActiveCard();
      return;
    }

    if (activeCard && activeCard !== card) {
      activeCard.classList.remove('is-glint-active');
    }
    activeCard = card;

    // Fase de lectura (READ)
    const rect = card.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const mx = clamp(((pendingX - rect.left) / rect.width) * 100, 0, 100);
    const my = clamp(((pendingY - rect.top) / rect.height) * 100, 0, 100);

    // Fase de escritura (WRITE)
    card.style.setProperty('--mx', `${mx.toFixed(1)}%`);
    card.style.setProperty('--my', `${my.toFixed(1)}%`);
    card.classList.add('is-glint-active');
  }

  function handlePointerMove(event) {
    if (destroyed || !isFinePointer || getEffectiveFxMode() !== 'full') {
      if (activeCard) clearActiveCard();
      return;
    }
    if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') {
      return;
    }

    const target = event.target instanceof Element ? event.target.closest(selector) : null;
    if (!target || !rootEl.contains(target)) {
      pendingCard = null;
      clearActiveCard();
      return;
    }

    pendingCard = target;
    pendingX = event.clientX;
    pendingY = event.clientY;

    if (rafId === null) {
      rafId = window.requestAnimationFrame(flushGlint);
    }
  }

  function handlePointerOut(event) {
    if (!activeCard) return;
    const related = event.relatedTarget instanceof Element ? event.relatedTarget : null;
    if (!related || !activeCard.contains(related)) {
      pendingCard = null;
      clearActiveCard();
    }
  }

  function handlePointerLeave() {
    pendingCard = null;
    clearActiveCard();
  }

  function handlePointerMediaChange(event) {
    isFinePointer = Boolean(event.matches);
    if (!isFinePointer) {
      pendingCard = null;
      clearActiveCard();
    }
  }

  rootEl.addEventListener('pointermove', handlePointerMove, { passive: true });
  rootEl.addEventListener('pointerout', handlePointerOut, { passive: true });
  rootEl.addEventListener('pointerleave', handlePointerLeave, { passive: true });
  addMediaQueryListener(pointerQuery, handlePointerMediaChange);

  return {
    destroy() {
      if (destroyed) return;
      destroyed = true;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      pendingCard = null;
      clearActiveCard();
      rootEl.removeEventListener('pointermove', handlePointerMove);
      rootEl.removeEventListener('pointerout', handlePointerOut);
      rootEl.removeEventListener('pointerleave', handlePointerLeave);
      removeMediaQueryListener(pointerQuery, handlePointerMediaChange);
    },
  };
}

/**
 * Dispara un destello festivo de estrellas/chispas (.burst-particle) dentro de containerEl.
 * - 'full': 18 partículas
 * - 'soft': 8 partículas
 * - 'off' / prefers-reduced-motion: 0 partículas
 * Se limpia automáticamente a los 900ms.
 *
 * @param {HTMLElement | null} containerEl
 * @param {'gold' | 'twitch' | 'setup' | 'frost' | 'finale' | 'grinch'} [theme='gold']
 */
export function triggerCelebrationBurst(containerEl, theme = 'gold') {
  if (!containerEl || typeof document === 'undefined' || typeof window === 'undefined') {
    return;
  }

  const mode = getEffectiveFxMode();
  if (mode === 'off') {
    return;
  }

  const count = mode === 'soft' ? 8 : 18;
  const palette = BURST_PALETTES[theme] || BURST_PALETTES.gold;

  // Asegura contexto de posicionamiento sin alterar contenedores ya posicionados
  const computedPosition = window.getComputedStyle(containerEl).position;
  if (computedPosition === 'static') {
    containerEl.style.position = 'relative';
  }

  const layer = document.createElement('div');
  layer.className = 'burst-layer';
  layer.setAttribute('aria-hidden', 'true');

  const fragment = document.createDocumentFragment();
  const minDist = mode === 'soft' ? 42 : 52;
  const maxDist = mode === 'soft' ? 88 : 132;

  for (let i = 0; i < count; i += 1) {
    const particle = document.createElement('span');
    const shapeClass = BURST_SHAPES[i % BURST_SHAPES.length];
    particle.className = `burst-particle ${shapeClass}`;

    // Distribución angular uniforme con variación orgánica
    const baseAngle = (i / count) * Math.PI * 2;
    const angle = baseAngle + rand(-0.24, 0.24);
    const distance = rand(minDist, maxDist);

    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance - rand(4, 18);
    const size = shapeClass === 'burst-particle--dot' ? rand(5, 8) : rand(8, 14);
    const rot = rand(-220, 220);
    const delay = rand(0, 110);
    const duration = rand(560, 740);
    const color = palette[i % palette.length];

    particle.style.setProperty('--tx', `${tx.toFixed(1)}px`);
    particle.style.setProperty('--ty', `${ty.toFixed(1)}px`);
    particle.style.setProperty('--burst-size', `${size.toFixed(1)}px`);
    particle.style.setProperty('--rot', `${rot.toFixed(0)}deg`);
    particle.style.setProperty('--burst-delay', `${delay.toFixed(0)}ms`);
    particle.style.setProperty('--burst-dur', `${duration.toFixed(0)}ms`);
    particle.style.setProperty('--burst-color', color);

    fragment.appendChild(particle);
  }

  layer.appendChild(fragment);
  containerEl.appendChild(layer);

  window.setTimeout(() => {
    layer.remove();
  }, BURST_CLEANUP_MS);
}
