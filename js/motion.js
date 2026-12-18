/**
 * Motor de Motion y Micro-interacciones para ImArixu Navidad.
 * - 100% ES Module nativo, sin dependencias externas.
 * - Respeta prefers-reduced-motion y el selector html[data-fx="full|soft|off"].
 * - 60fps estables sin layout thrashing (rAF + ResizeObserver + GPU transform/opacity).
 */

import {
  GIFT_REVEAL_SCENES,
  renderArticulatedGift,
  renderRevealActor
} from '../data/revealScenes.js';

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

/**
 * Catálogo de escenas animadas aleatorias con personajes navideños al abrir regalos.
 * Se selecciona mediante bolsa barajada (Fisher-Yates) para garantizar variedad
 * real sin repetir ninguna escena hasta haber salido todas.
 */
export const GIFT_REVEAL_ANIMATIONS = GIFT_REVEAL_SCENES;

let revealShuffleBag = [];
let lastRevealAnimId = null;

/**
 * Extrae una escena animada aleatoria distinta de la anterior usando bolsa barajada.
 * @param {string} [forceAnimationId]
 * @returns {(typeof GIFT_REVEAL_SCENES)[number]}
 */
export function pickRandomGiftRevealAnimation(forceAnimationId) {
  if (forceAnimationId) {
    const exact = GIFT_REVEAL_SCENES.find((item) => item.id === forceAnimationId);
    if (exact) {
      lastRevealAnimId = exact.id;
      return exact;
    }
  }

  if (revealShuffleBag.length === 0) {
    const fresh = [...GIFT_REVEAL_SCENES];
    for (let i = fresh.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [fresh[i], fresh[j]] = [fresh[j], fresh[i]];
    }
    // Evita que la primera de la nueva bolsa coincida con la última reproducida
    if (fresh.length > 1 && fresh[fresh.length - 1].id === lastRevealAnimId) {
      [fresh[0], fresh[fresh.length - 1]] = [fresh[fresh.length - 1], fresh[0]];
    }
    revealShuffleBag = fresh;
  }

  const chosen = revealShuffleBag.pop() || GIFT_REVEAL_SCENES[0];
  lastRevealAnimId = chosen.id;
  return chosen;
}

/**
 * Reproduce una escena animada navideña aleatoria entre las 12 disponibles
 * (muñeco de nieve, trineo de Papá Noel, Grinch travieso, duende mágico,
 * Rodolfo el reno, estrella fugaz, galleta de jengibre, pingüino deslizándose,
 * oso polar, cascanueces real, búho nival o cristal de aurora boreal)
 * abriendo el regalo antes de mostrar el premio.
 * Respeta html[data-fx="full|soft|off"] y prefers-reduced-motion.
 *
 * @param {{
 *   day?: number,
 *   theme?: string,
 *   onLidPop?: (scene: { id: string, label: string, caption: string }) => void,
 *   onReveal?: (scene: { id: string, label: string, caption: string } | null) => void,
 *   onFinish?: () => void,
 *   forceAnimationId?: string
 * }} [options]
 * @returns {{ skipped: boolean, animationId: string | null, label: string | null, finishNow: () => void }}
 */
export function playGiftRevealAnimation({
  day = 1,
  theme = 'gold',
  onLidPop,
  onReveal,
  onFinish,
  forceAnimationId
} = {}) {
  const mode = getEffectiveFxMode();
  if (mode === 'off' || typeof document === 'undefined' || typeof window === 'undefined') {
    onReveal?.(null);
    onFinish?.();
    return { skipped: true, animationId: null, label: null, finishNow() {} };
  }

  const scene = pickRandomGiftRevealAnimation(forceAnimationId);
  const isSoft = mode === 'soft';
  const popLidDelayMs = isSoft ? 520 : 1020;
  const revealDelayMs = isSoft ? 1020 : 1780;
  // Mantiene el overlay con pointer-events: none el tiempo suficiente para que
  // el destello y las partículas terminen su recorrido sin cortarse en seco
  const fadeOutDelayMs = isSoft ? 360 : 520;
  const removeDelayMs = 260;

  // Limpia cualquier overlay residual previo
  const existing = document.querySelectorAll('.gift-reveal-overlay');
  for (const node of existing) {
    node.remove();
  }

  const overlay = document.createElement('div');
  overlay.className = `gift-reveal-overlay gift-reveal-theme-${theme} gift-scene--${scene.id}${
    isSoft ? ' is-soft' : ''
  }`;
  overlay.setAttribute('data-reveal-anim', scene.id);
  overlay.setAttribute('role', 'status');
  overlay.setAttribute('aria-live', 'polite');
  overlay.setAttribute('aria-label', `Día ${day}: ${scene.caption}`);
  overlay.style.setProperty('--reveal-accent', scene.accent);
  overlay.style.setProperty('--reveal-glow', scene.glow);

  overlay.innerHTML = `
    <div class="gift-reveal-scrim" aria-hidden="true"></div>
    <div class="gift-reveal-stage" aria-hidden="true">
      <div class="gift-reveal-scene-content">
        <div class="gift-reveal-rays"></div>
        <div class="gift-reveal-snowhill"></div>
        <div class="gift-reveal-ring"></div>

        <div class="gift-reveal-present-wrap">
          ${renderArticulatedGift()}
        </div>

        <div class="gift-reveal-actor">
          ${renderRevealActor(scene.id)}
        </div>

        <div class="gift-reveal-magic-fx">
          <span class="scene-fx-spark scene-fx-spark--1"></span>
          <span class="scene-fx-spark scene-fx-spark--2"></span>
          <span class="scene-fx-spark scene-fx-spark--3"></span>
          <span class="scene-fx-spark scene-fx-spark--4"></span>
        </div>

        <div class="gift-reveal-badge">
          <span class="gift-reveal-badge-day">Día ${Number(day) || ''}</span>
          <span class="gift-reveal-badge-text">${scene.caption}</span>
        </div>
      </div>

      <div class="gift-reveal-flash"></div>
    </div>
  `;

  document.body.classList.add('is-gift-revealing');
  document.body.appendChild(overlay);
  const stageEl = overlay.querySelector('.gift-reveal-stage');
  const presentWrapEl = overlay.querySelector('.gift-reveal-present-wrap');

  let lidPopped = false;
  let revealed = false;
  let cleaned = false;
  let startRafId = null;
  let startRafId2 = null;
  let lidTimerId = null;
  let revealTimerId = null;
  let fadeTimerId = null;
  let removeTimerId = null;

  function handleIdleAnimationEnd(event) {
    if (event.target === presentWrapEl && event.animationName === 'giftPresentIdle') {
      triggerLidPop();
    }
  }

  function clearPendingStarts() {
    if (startRafId !== null) {
      window.cancelAnimationFrame(startRafId);
      startRafId = null;
    }
    if (startRafId2 !== null) {
      window.cancelAnimationFrame(startRafId2);
      startRafId2 = null;
    }
    if (presentWrapEl) {
      presentWrapEl.removeEventListener('animationend', handleIdleAnimationEnd);
    }
  }

  function cleanupOverlay() {
    if (cleaned) return;
    cleaned = true;
    clearPendingStarts();
    if (lidTimerId !== null) {
      window.clearTimeout(lidTimerId);
      lidTimerId = null;
    }
    if (revealTimerId !== null) {
      window.clearTimeout(revealTimerId);
      revealTimerId = null;
    }
    if (fadeTimerId !== null) {
      window.clearTimeout(fadeTimerId);
      fadeTimerId = null;
    }
    if (removeTimerId !== null) {
      window.clearTimeout(removeTimerId);
      removeTimerId = null;
    }
    overlay.remove();
    if (!document.querySelector('.gift-reveal-overlay')) {
      document.body.classList.remove('is-gift-revealing');
    }
    onFinish?.();
  }

  function triggerLidPop() {
    if (lidPopped || revealed) return;
    lidPopped = true;
    if (lidTimerId !== null) {
      window.clearTimeout(lidTimerId);
      lidTimerId = null;
    }
    if (presentWrapEl) {
      presentWrapEl.removeEventListener('animationend', handleIdleAnimationEnd);
    }
    overlay.classList.add('is-opening');
    onLidPop?.(scene);
    if (presentWrapEl) {
      triggerCelebrationBurst(presentWrapEl, theme);
    }
  }

  function triggerReveal() {
    if (revealed) return;
    revealed = true;
    clearPendingStarts();
    if (lidTimerId !== null) {
      window.clearTimeout(lidTimerId);
      lidTimerId = null;
    }
    if (revealTimerId !== null) {
      window.clearTimeout(revealTimerId);
      revealTimerId = null;
    }

    overlay.classList.add('is-running', 'is-opening', 'is-bursting');
    if (stageEl) {
      triggerCelebrationBurst(stageEl, theme);
    }

    onReveal?.(scene);

    fadeTimerId = window.setTimeout(() => {
      overlay.classList.add('is-leaving');
      removeTimerId = window.setTimeout(cleanupOverlay, removeDelayMs);
    }, fadeOutDelayMs);
  }

  // Permitir acelerar/saltar la escena haciendo clic en el overlay
  overlay.addEventListener(
    'click',
    () => {
      triggerReveal();
    },
    { once: true }
  );

  // Doble rAF: permite que el navegador pinte y promueva las capas SVG en GPU
  // antes de disparar el frame 0, evitando saltos iniciales al arrancar la escena.
  startRafId = window.requestAnimationFrame(() => {
    startRafId = null;
    if (revealed || cleaned) return;
    startRafId2 = window.requestAnimationFrame(() => {
      startRafId2 = null;
      if (revealed || cleaned) return;
      if (presentWrapEl) {
        presentWrapEl.addEventListener('animationend', handleIdleAnimationEnd);
      }
      overlay.classList.add('is-running');
      lidTimerId = window.setTimeout(triggerLidPop, popLidDelayMs + 32);
      revealTimerId = window.setTimeout(triggerReveal, revealDelayMs);
    });
  });

  return {
    skipped: false,
    animationId: scene.id,
    label: scene.label,
    finishNow: triggerReveal
  };
}
