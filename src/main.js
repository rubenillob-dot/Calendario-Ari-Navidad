/**
 * Punto de entrada y orquestador principal del Calendario de Adviento de ImArixu.
 * Conecta store reactivo, motores de atmósfera/movimiento, vistas, modal accesible,
 * Modo Preview / Moderador y sistema de notificaciones toast.
 */

import './styles/tokens.css';
import './styles/atmosphere.css';
import './styles/motion.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/modal.css';
import './styles/moderator.css';

import { CALENDAR_DAYS, CHANNEL_INFO, PRIZE_CATEGORIES } from './data/calendarDays.js';
import { renderIcon } from './data/icons.js';
import { store } from './state/store.js';
import { createAtmosphereEngine } from './engine/atmosphere.js';
import {
  attachPointerSheen,
  createTabIndicator,
  getEffectiveFxMode,
  prefersReducedMotion,
  triggerRevealSpark,
} from './engine/motion.js';

import { renderHeader } from './components/Header.js';
import { renderTabNav, updateTabNavState } from './components/TabNav.js';
import { renderCalendarView } from './components/CalendarGrid.js';
import { renderPrizesView } from './components/PrizesView.js';
import { renderSubsTicketView } from './components/SubsTicketView.js';
import { renderDayModal } from './components/DayModal.js';
import { renderModeratorDrawer } from './components/ModeratorDrawer.js';
import { showToast } from './components/Toast.js';

const DAY_MAP = new Map(CALENDAR_DAYS.map((entry) => [entry.day, entry]));
const TAB_ORDER = ['calendar', 'prizes', 'subs'];
const MODAL_CLOSE_MS = 190;
const CONFIRM_RESET_TIMEOUT_MS = 6500;

const FX_LABELS = {
  full: 'Efectos completos',
  soft: 'Efectos suaves',
  off: 'Efectos desactivados',
};

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function isEditableTarget(target) {
  if (!(target instanceof Element)) {
    return false;
  }
  const tag = target.tagName;
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target.hasAttribute('contenteditable')
  );
}

function formatModSliderLabel(day) {
  if (day <= 0) return '0 · Pre-evento';
  if (day === 24) return '24 DIC · Nochebuena';
  return `${day} DIC`;
}

async function copyTextToClipboard(text) {
  const value = String(text || '');
  if (!value) {
    return false;
  }

  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Continuar con fallback clásico si Clipboard API está bloqueada
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    textarea.remove();
    return Boolean(ok);
  } catch {
    return false;
  }
}

function buildFooterHtml(stats, footerConfirmReset) {
  const resetHtml = footerConfirmReset
    ? `
      <span class="footer-reset-confirm" role="group" aria-label="Confirmar reinicio">
        <button type="button" class="footer-btn footer-btn--danger" data-action="footer-reset-confirm">
          ¿Confirmar reinicio?
        </button>
        <button type="button" class="footer-btn" data-action="footer-reset-cancel">
          Cancelar
        </button>
      </span>
    `
    : `
      <button
        type="button"
        class="footer-btn"
        data-action="footer-reset-arm"
        ${stats.realOpenedCount === 0 ? 'disabled' : ''}
        title="Reiniciar las casillas abiertas guardadas en este navegador"
      >
        ${renderIcon('rotate')}
        <span>Reiniciar progreso</span>
      </button>
    `;

  return `
    <div class="footer-brand">
      <strong>${CHANNEL_INFO.eventTitle} · ${CHANNEL_INFO.displayName}</strong>
      <span class="footer-dot" aria-hidden="true">•</span>
      <span>${CHANNEL_INFO.seasonLabel}</span>
      <span class="footer-dot" aria-hidden="true">•</span>
      <span>Progreso guardado localmente</span>
    </div>
    <div class="footer-actions">
      <a
        class="footer-link footer-link--twitch"
        href="${CHANNEL_INFO.twitchUrl}"
        target="_blank"
        rel="noopener noreferrer"
      >
        ${renderIcon('twitch')}
        <span>${CHANNEL_INFO.handle}</span>
      </a>
      ${resetHtml}
      <button
        type="button"
        class="footer-btn"
        data-action="toggle-mod"
        title="Abrir Modo Preview / Moderador (Shift+M)"
      >
        ${renderIcon('sliders')}
        <span>Moderador</span>
      </button>
    </div>
  `;
}

function initApp() {
  const appEl = document.getElementById('app');
  const modalRoot = document.getElementById('modal-root');
  const modRoot = document.getElementById('mod-root');
  const canvasEl = document.getElementById('atmosphere-canvas');

  if (!appEl || !modalRoot || !modRoot) {
    return;
  }

  // Montar estructura persistente del shell
  appEl.innerHTML = `
    <div id="header-slot"></div>
    <div id="tabs-slot"></div>
    <main id="view-slot" class="main-view" aria-live="polite"></main>
    <footer id="footer-slot" class="site-footer"></footer>
  `;

  const headerSlot = document.getElementById('header-slot');
  const tabsSlot = document.getElementById('tabs-slot');
  const viewSlot = document.getElementById('view-slot');
  const footerSlot = document.getElementById('footer-slot');

  // Motores visuales
  const initialState = store.getState();
  const initialStats = store.getStats();

  const atmosphereEngine = createAtmosphereEngine(canvasEl, { mode: initialState.fxMode });
  atmosphereEngine.start();

  attachPointerSheen(appEl, '.day-tile, .golden-ticket-card');

  // Montar TabNav una sola vez para preservar el deslizamiento GPU del .tab-indicator
  tabsSlot.innerHTML = renderTabNav(initialState, initialStats);
  const tabNavContainer = tabsSlot.querySelector('[role="tablist"]') || tabsSlot;
  const tabIndicator = createTabIndicator(tabNavContainer);

  // Estado local de UI (confirmaciones en 2 pasos, diff keys y foco del modal)
  let modConfirmReset = false;
  let modConfirmTimer = null;
  let footerConfirmReset = false;
  let footerConfirmTimer = null;

  let prevHeaderKey = '';
  let prevViewKey = '';
  let prevFooterKey = '';
  let prevModalKey = '';
  let prevModKey = '';
  let prevTab = null;
  let prevCategoryFilter = null;

  let modalOpen = false;
  let modalClosingTimer = null;
  let lastFocusedEl = null;

  function clearModConfirm() {
    modConfirmReset = false;
    if (modConfirmTimer !== null) {
      window.clearTimeout(modConfirmTimer);
      modConfirmTimer = null;
    }
  }

  function armModConfirm() {
    clearModConfirm();
    modConfirmReset = true;
    modConfirmTimer = window.setTimeout(() => {
      modConfirmReset = false;
      modConfirmTimer = null;
      renderMod(store.getState(), store.getStats(), true);
    }, CONFIRM_RESET_TIMEOUT_MS);
    renderMod(store.getState(), store.getStats(), true);
  }

  function clearFooterConfirm() {
    footerConfirmReset = false;
    if (footerConfirmTimer !== null) {
      window.clearTimeout(footerConfirmTimer);
      footerConfirmTimer = null;
    }
  }

  function armFooterConfirm() {
    clearFooterConfirm();
    footerConfirmReset = true;
    footerConfirmTimer = window.setTimeout(() => {
      footerConfirmReset = false;
      footerConfirmTimer = null;
      renderFooter(store.getStats(), true);
    }, CONFIRM_RESET_TIMEOUT_MS);
    renderFooter(store.getStats(), true);
  }

  function renderFooter(stats, force = false) {
    const key = `${stats.realOpenedCount}:${footerConfirmReset}`;
    if (!force && key === prevFooterKey) {
      return;
    }
    prevFooterKey = key;
    footerSlot.innerHTML = buildFooterHtml(stats, footerConfirmReset);
  }

  function renderMod(state, stats, force = false) {
    const key = [
      state.mod.drawerOpen,
      state.mod.enabled,
      state.mod.simulatedDay,
      state.mod.unlockAll,
      state.mod.inspectStatusOverride,
      state.mod.sandboxOpenedDays.join(','),
      state.realOpenedDays.join(','),
      state.selectedDay,
      modConfirmReset,
    ].join('|');

    if (!force && key === prevModKey) {
      return;
    }
    prevModKey = key;

    // Preservar interacción fluida mientras el usuario arrastra el slider de fecha
    const activeEl = document.activeElement;
    if (
      activeEl instanceof HTMLInputElement &&
      activeEl.dataset.action === 'mod-sim-day' &&
      modRoot.contains(activeEl) &&
      state.mod.drawerOpen
    ) {
      const labelEl = modRoot.querySelector('[data-mod-sim-label]');
      if (labelEl) {
        labelEl.textContent = formatModSliderLabel(state.mod.simulatedDay);
      }
      return;
    }

    modRoot.innerHTML = renderModeratorDrawer(state, stats, {
      confirmReset: modConfirmReset,
    });
  }

  function finishModalClose() {
    if (modalClosingTimer !== null) {
      window.clearTimeout(modalClosingTimer);
      modalClosingTimer = null;
    }
    modalRoot.classList.remove('is-open', 'is-closing');
    modalRoot.innerHTML = '';
    document.body.classList.remove('modal-open');
    modalOpen = false;

    if (lastFocusedEl instanceof HTMLElement && document.contains(lastFocusedEl)) {
      try {
        lastFocusedEl.focus({ preventScroll: true });
      } catch {
        lastFocusedEl.focus();
      }
    }
    lastFocusedEl = null;
  }

  function renderModal(state, stats) {
    const dayNum = state.selectedDay;
    const activeOpened = store.getActiveOpenedDays();
    const isOpenedInActive = dayNum !== null && activeOpened.includes(dayNum);
    const isOpenedInSandbox = dayNum !== null && state.mod.sandboxOpenedDays.includes(dayNum);

    const key = [
      dayNum,
      state.justOpenedDay,
      state.mod.enabled,
      state.mod.inspectStatusOverride,
      isOpenedInActive,
      isOpenedInSandbox,
      stats.effectiveCurrentDay,
    ].join('|');

    if (key === prevModalKey) {
      return;
    }
    prevModalKey = key;

    if (dayNum === null) {
      if (!modalOpen && !modalRoot.firstElementChild) {
        return;
      }

      if (getEffectiveFxMode() === 'off' || prefersReducedMotion()) {
        finishModalClose();
        return;
      }

      modalRoot.classList.remove('is-open');
      modalRoot.classList.add('is-closing');
      const backdrop = modalRoot.querySelector('.modal-backdrop');
      const dialog = modalRoot.querySelector('.modal-dialog');
      if (backdrop) {
        backdrop.classList.remove('is-open');
        backdrop.classList.add('is-closing');
      }
      if (dialog) {
        dialog.classList.remove('is-open');
        dialog.classList.add('is-closing');
      }

      if (modalClosingTimer !== null) {
        window.clearTimeout(modalClosingTimer);
      }
      modalClosingTimer = window.setTimeout(finishModalClose, MODAL_CLOSE_MS);
      return;
    }

    const dayObj = DAY_MAP.get(dayNum);
    if (!dayObj) {
      return;
    }

    if (modalClosingTimer !== null) {
      window.clearTimeout(modalClosingTimer);
      modalClosingTimer = null;
    }

    const wasClosed = !modalOpen;
    if (wasClosed) {
      lastFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }

    const status = store.getDayStatus(dayNum);
    const isFreshOpen = state.justOpenedDay === dayNum;
    const category = PRIZE_CATEGORIES[dayObj.category] || PRIZE_CATEGORIES.fortnite;

    modalRoot.classList.remove('is-closing');
    modalRoot.classList.add('is-open');
    modalRoot.innerHTML = renderDayModal(dayObj, status, state);

    const backdrop = modalRoot.querySelector('.modal-backdrop');
    const dialog = modalRoot.querySelector('.modal-dialog');
    if (backdrop) backdrop.classList.add('is-open');
    if (dialog) {
      dialog.classList.add('is-open');
      if (isFreshOpen) {
        dialog.classList.add('is-fresh-open');
      }
    }

    document.body.classList.add('modal-open');
    modalOpen = true;

    // Gestión de foco accesible al abrir el modal
    if (wasClosed) {
      const focusTarget =
        modalRoot.querySelector('[data-action="close-modal"]') ||
        dialog ||
        modalRoot.querySelector(FOCUSABLE_SELECTOR);
      if (focusTarget instanceof HTMLElement) {
        if (!focusTarget.hasAttribute('tabindex') && focusTarget === dialog) {
          focusTarget.setAttribute('tabindex', '-1');
        }
        window.requestAnimationFrame(() => {
          try {
            focusTarget.focus({ preventScroll: true });
          } catch {
            focusTarget.focus();
          }
        });
      }
    }

    // Destellos festivos solo cuando el día acaba de abrirse por primera vez
    if (isFreshOpen) {
      window.requestAnimationFrame(() => {
        const sparkOriginEl =
          modalRoot.querySelector('[data-spark-origin]') ||
          modalRoot.querySelector('.modal-emblem') ||
          modalRoot.querySelector('.unwrap-target') ||
          modalRoot.querySelector('.modal-dialog');
        if (sparkOriginEl) {
          triggerRevealSpark(sparkOriginEl, category.accent || 'gold');
        }
      });
    }
  }

  function render(state) {
    const stats = store.getStats();
    const activeOpened = store.getActiveOpenedDays();

    // 1. Sincronizar motor de atmósfera y atributo html[data-fx]
    atmosphereEngine.setMode(state.fxMode);

    // 2. Cabecera
    const headerKey = [
      state.fxMode,
      state.mod.enabled,
      state.mod.drawerOpen,
      stats.effectiveCurrentDay,
      stats.realCurrentDay,
      stats.openedCount,
      stats.ticketEntriesUnlocked,
      stats.realOpenedCount,
    ].join('|');

    if (headerKey !== prevHeaderKey) {
      prevHeaderKey = headerKey;
      headerSlot.innerHTML = renderHeader(state, stats);
    }

    // 3. Pestañas persistentes (sin destruir DOM para mantener el deslizador fluido)
    updateTabNavState(tabsSlot, state, stats);
    tabIndicator.update();

    // 4. Vista principal (#view-slot) solo cuando cambian datos relevantes
    const viewKey =
      state.activeTab === 'calendar'
        ? [
            'calendar',
            state.categoryFilter,
            stats.effectiveCurrentDay,
            state.mod.enabled,
            state.mod.unlockAll,
            state.mod.inspectStatusOverride,
            activeOpened.join(','),
          ].join('|')
        : state.activeTab === 'prizes'
          ? ['prizes', stats.effectiveCurrentDay, activeOpened.join(',')].join('|')
          : [
              'subs',
              stats.effectiveCurrentDay,
              stats.ticketEntriesUnlocked,
              state.mod.enabled,
              state.mod.unlockAll,
              state.mod.inspectStatusOverride,
              activeOpened.join(','),
            ].join('|');

    const shouldAnimateEnter =
      prevTab === null ||
      state.activeTab !== prevTab ||
      (state.activeTab === 'calendar' && state.categoryFilter !== prevCategoryFilter);

    if (viewKey !== prevViewKey) {
      prevViewKey = viewKey;
      prevTab = state.activeTab;
      prevCategoryFilter = state.categoryFilter;

      if (state.activeTab === 'calendar') {
        viewSlot.innerHTML = renderCalendarView(state, stats, store);
      } else if (state.activeTab === 'prizes') {
        viewSlot.innerHTML = renderPrizesView(state, stats, store);
      } else {
        viewSlot.innerHTML = renderSubsTicketView(state, stats, store);
      }

      // Control fino de .is-entering: animar solo en primer pintado o cambio de pestaña/filtro
      const panelEl = viewSlot.querySelector('.tab-panel, [role="tabpanel"]');
      const tiles = viewSlot.querySelectorAll('.day-tile');

      if (shouldAnimateEnter) {
        if (panelEl) panelEl.classList.add('is-entering');
        tiles.forEach((tile) => tile.classList.add('is-entering'));
      } else {
        if (panelEl) panelEl.classList.remove('is-entering');
        tiles.forEach((tile) => tile.classList.remove('is-entering'));
      }
    }

    // 5. Footer, Modal y Modo Moderador
    renderFooter(stats);
    renderModal(state, stats);
    renderMod(state, stats);
  }

  // Suscripción reactiva y primer pintado
  store.subscribe(render);
  render(initialState);

  // --------------------------------------------------------------------------
  // Delegación global de eventos (clicks, sliders y portapapeles)
  // --------------------------------------------------------------------------

  async function handleCopyAnnouncement(buttonEl) {
    const state = store.getState();
    const dayNum = Number(buttonEl.dataset.day) || state.selectedDay;
    const dayObj = DAY_MAP.get(dayNum);
    const text = buttonEl.dataset.copyText || dayObj?.announcement || '';

    if (!text) {
      return;
    }

    const copied = await copyTextToClipboard(text);
    if (!copied) {
      showToast('No se pudo copiar automáticamente al portapapeles', { variant: 'warning' });
      return;
    }

    const labelTarget = buttonEl.querySelector('[data-copy-label]') || buttonEl.querySelector('span:last-child') || buttonEl;
    if (!buttonEl.dataset.originalLabel) {
      buttonEl.dataset.originalLabel = labelTarget.textContent || 'Copiar anuncio';
    }

    if (buttonEl._copyResetTimer) {
      window.clearTimeout(buttonEl._copyResetTimer);
    }

    labelTarget.textContent = '¡Copiado!';
    buttonEl.classList.remove('is-copied');
    void buttonEl.offsetWidth;
    buttonEl.classList.add('is-copied');

    showToast('Anuncio copiado para Twitch / Discord', { variant: 'success' });

    buttonEl._copyResetTimer = window.setTimeout(() => {
      if (document.contains(buttonEl)) {
        labelTarget.textContent = buttonEl.dataset.originalLabel || 'Copiar anuncio';
        buttonEl.classList.remove('is-copied');
      }
      buttonEl._copyResetTimer = null;
    }, 2000);
  }

  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    // Cerrar modal haciendo clic en el backdrop o scrim exterior
    if (
      (target.classList.contains('modal-backdrop') || target.classList.contains('modal-scrim')) &&
      modalRoot.contains(target)
    ) {
      store.closeModal();
      return;
    }

    const actionEl = target.closest('[data-action]');
    if (!actionEl) return;

    const action = actionEl.dataset.action;
    const state = store.getState();

    switch (action) {
      case 'select-tab':
      case 'set-tab': {
        const tab = actionEl.dataset.tab;
        if (tab) {
          store.setTab(tab);
        }
        break;
      }

      case 'filter-category':
      case 'set-category': {
        const category = actionEl.dataset.category;
        if (category) {
          store.setCategoryFilter(category);
        }
        break;
      }

      case 'open-day': {
        const day = Number(actionEl.dataset.day);
        if (!Number.isInteger(day)) break;
        const result = store.openDay(day);
        if (!result.opened && result.reason === 'locked') {
          showToast(`La casilla del ${day} de diciembre aún está bloqueada.`, {
            variant: 'warning',
          });
        }
        break;
      }

      case 'preview-day': {
        const day = Number(actionEl.dataset.day);
        if (Number.isInteger(day)) {
          store.openDay(day, { previewOnly: true });
        }
        break;
      }

      case 'close-modal': {
        store.closeModal();
        break;
      }

      case 'modal-prev-day':
      case 'prev-day': {
        if (state.selectedDay && state.selectedDay > 1) {
          store.openDay(state.selectedDay - 1, { previewOnly: true });
        }
        break;
      }

      case 'modal-next-day':
      case 'next-day': {
        if (state.selectedDay && state.selectedDay < 24) {
          store.openDay(state.selectedDay + 1, { previewOnly: true });
        }
        break;
      }

      case 'mod-nav-day': {
        const targetDay = Number(actionEl.dataset.day);
        if (Number.isInteger(targetDay) && targetDay >= 1 && targetDay <= 24) {
          store.openDay(targetDay, { previewOnly: true });
        }
        break;
      }

      case 'copy-announcement': {
        handleCopyAnnouncement(actionEl);
        break;
      }

      case 'cycle-fx': {
        const nextMode = store.cycleFxMode();
        showToast(FX_LABELS[nextMode] || 'Efectos actualizados', { variant: 'info', duration: 1900 });
        break;
      }

      case 'set-fx': {
        const fx = actionEl.dataset.fx;
        if (fx) {
          store.setFxMode(fx);
          showToast(FX_LABELS[fx] || 'Efectos actualizados', { variant: 'info', duration: 1900 });
        }
        break;
      }

      case 'toggle-mod': {
        clearModConfirm();
        store.toggleModDrawer();
        break;
      }

      case 'mod-disable': {
        clearModConfirm();
        store.setModEnabled(false);
        showToast('Modo Preview desactivado · Mostrando progreso real', { variant: 'info' });
        break;
      }

      case 'mod-toggle-enabled': {
        const nextEnabled = !state.mod.enabled;
        store.setModEnabled(nextEnabled);
        showToast(
          nextEnabled
            ? 'Modo Preview activado · Sandbox independiente listo'
            : 'Modo Preview desactivado · Progreso real restaurado',
          { variant: nextEnabled ? 'warning' : 'info' },
        );
        break;
      }

      case 'mod-toggle-unlock': {
        store.setModUnlockAll(!state.mod.unlockAll);
        break;
      }

      case 'mod-inspect-status': {
        const status = actionEl.dataset.status;
        if (status) {
          store.setInspectStatusOverride(status);
        }
        break;
      }

      case 'mod-preview-day': {
        const day = Number(actionEl.dataset.day);
        if (!Number.isInteger(day)) break;
        if (event.shiftKey && state.mod.enabled) {
          const isNowOpen = store.toggleDayOpenedInSandbox(day);
          showToast(
            isNowOpen ? `Día ${day} marcado abierto en sandbox` : `Día ${day} marcado cerrado en sandbox`,
            { variant: 'info', duration: 1800 },
          );
        } else {
          store.openDay(day, { previewOnly: true });
        }
        break;
      }

      case 'mod-toggle-day':
      case 'mod-toggle-sandbox-day': {
        const day = Number(actionEl.dataset.day);
        if (Number.isInteger(day) && state.mod.enabled) {
          const isNowOpen = store.toggleDayOpenedInSandbox(day);
          showToast(
            isNowOpen ? `Día ${day} marcado abierto en sandbox` : `Día ${day} desmarcado en sandbox`,
            { variant: 'info', duration: 1800 },
          );
        }
        break;
      }

      case 'mod-open-all': {
        store.openAllSandbox();
        showToast('Las 24 casillas abiertas en sandbox (progreso real intacto)', { variant: 'info' });
        break;
      }

      case 'mod-reset-sandbox': {
        store.resetSandbox();
        showToast('Sandbox vaciado · Progreso real sin cambios', { variant: 'info' });
        break;
      }

      case 'mod-apply-real': {
        store.applySandboxToReal();
        showToast('Progreso del sandbox aplicado al progreso real', { variant: 'success' });
        break;
      }

      case 'mod-reset-real-arm': {
        armModConfirm();
        break;
      }

      case 'mod-reset-real-cancel': {
        clearModConfirm();
        renderMod(store.getState(), store.getStats(), true);
        break;
      }

      case 'mod-reset-real-confirm': {
        clearModConfirm();
        store.resetRealProgress();
        showToast('Progreso real reiniciado correctamente', { variant: 'warning' });
        break;
      }

      case 'footer-reset-arm': {
        armFooterConfirm();
        break;
      }

      case 'footer-reset-cancel': {
        clearFooterConfirm();
        renderFooter(store.getStats(), true);
        break;
      }

      case 'footer-reset-confirm': {
        clearFooterConfirm();
        store.resetRealProgress();
        showToast('Progreso real reiniciado correctamente', { variant: 'warning' });
        break;
      }

      default:
        break;
    }
  });

  // Slider de fecha simulada en vivo (input + change)
  document.addEventListener('input', (event) => {
    const target = event.target;
    if (target instanceof HTMLInputElement && target.dataset.action === 'mod-sim-day') {
      store.setSimulatedDay(Number(target.value));
    }
  });

  document.addEventListener('change', (event) => {
    const target = event.target;
    if (target instanceof HTMLInputElement && target.dataset.action === 'mod-sim-day') {
      store.setSimulatedDay(Number(target.value));
      renderMod(store.getState(), store.getStats(), true);
    }
  });

  // --------------------------------------------------------------------------
  // Atajos de teclado y navegación accesible (Escape, Shift+M, flechas, Tab trap)
  // --------------------------------------------------------------------------

  document.addEventListener('keydown', (event) => {
    const state = store.getState();

    // 1. Trampa de foco básica cuando el modal está abierto
    if (event.key === 'Tab' && state.selectedDay !== null) {
      const dialog = modalRoot.querySelector('.modal-dialog');
      if (dialog) {
        const focusables = Array.from(dialog.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
          (el) => el instanceof HTMLElement && el.offsetParent !== null,
        );
        if (focusables.length > 0) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      }
      return;
    }

    // 2. Escape cierra el modal (o el drawer de moderador si el modal no está abierto)
    if (event.key === 'Escape') {
      if (state.selectedDay !== null) {
        event.preventDefault();
        store.closeModal();
        return;
      }
      if (state.mod.drawerOpen) {
        event.preventDefault();
        clearModConfirm();
        store.toggleModDrawer(false);
        return;
      }
    }

    // 3. Shift + M abre/cierra el Modo Preview / Moderador (fuera de inputs)
    if (
      event.shiftKey &&
      !event.ctrlKey &&
      !event.altKey &&
      !event.metaKey &&
      (event.key === 'M' || event.key === 'm') &&
      !isEditableTarget(event.target)
    ) {
      event.preventDefault();
      clearModConfirm();
      store.toggleModDrawer();
      return;
    }

    // 4. Flechas izquierda/derecha dentro de [role="tablist"]
    const activeTabEl =
      event.target instanceof Element ? event.target.closest('[role="tab"]') : null;
    if (
      activeTabEl &&
      activeTabEl.closest('[role="tablist"]') &&
      (event.key === 'ArrowRight' ||
        event.key === 'ArrowLeft' ||
        event.key === 'Home' ||
        event.key === 'End')
    ) {
      event.preventDefault();
      const currentTab = activeTabEl.dataset.tab || state.activeTab;
      const currentIdx = Math.max(0, TAB_ORDER.indexOf(currentTab));
      let nextIdx = currentIdx;

      if (event.key === 'ArrowRight') {
        nextIdx = (currentIdx + 1) % TAB_ORDER.length;
      } else if (event.key === 'ArrowLeft') {
        nextIdx = (currentIdx - 1 + TAB_ORDER.length) % TAB_ORDER.length;
      } else if (event.key === 'Home') {
        nextIdx = 0;
      } else if (event.key === 'End') {
        nextIdx = TAB_ORDER.length - 1;
      }

      const nextTab = TAB_ORDER[nextIdx];
      store.setTab(nextTab);

      const nextTabBtn = tabsSlot.querySelector(`[role="tab"][data-tab="${nextTab}"]`);
      if (nextTabBtn instanceof HTMLElement) {
        nextTabBtn.focus();
      }
      return;
    }

    // 5. Flechas izquierda/derecha dentro del modal en Modo Preview para inspeccionar días
    if (
      state.selectedDay !== null &&
      state.mod.enabled &&
      !isEditableTarget(event.target) &&
      (event.key === 'ArrowLeft' || event.key === 'ArrowRight')
    ) {
      const delta = event.key === 'ArrowRight' ? 1 : -1;
      const nextDay = state.selectedDay + delta;
      if (nextDay >= 1 && nextDay <= 24) {
        event.preventDefault();
        store.openDay(nextDay, { previewOnly: true });
      }
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp, { once: true });
} else {
  initApp();
}
