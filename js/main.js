/**
 * Orquestador principal del Calendario de Adviento Navideño de ImArixu.
 * Conecta el store de estado, atmósfera Canvas 2D, motor de motion, vistas UI,
 * modal de día, Modo Moderador (sandbox) y notificaciones Toast.
 */

import { CALENDAR_DAYS, CHANNEL_INFO } from '../data/calendarData.js';
import { store } from './store.js';
import {
  playRandomChristmasSound,
  playGiftSuspenseSound,
  playLidPopSound,
  playSoundToggleChime,
  unlockAudioContext
} from './audio.js';
import { createSnowAtmosphere } from './atmosphere.js';
import {
  createTabIndicator,
  attachCardGlint,
  triggerCelebrationBurst,
  playGiftRevealAnimation,
  getEffectiveFxMode
} from './motion.js';
import { renderHeader } from './ui/header.js';
import { renderTabs, updateTabsState } from './ui/tabs.js';
import { renderCalendarView } from './ui/calendarView.js';
import { renderDayModal } from './ui/dayModal.js';
import { renderFooter } from './ui/footer.js';
import { renderModDrawer } from './ui/modDrawer.js';
import { showToast } from './ui/toast.js';

const FX_LABELS = Object.freeze({
  full: 'Efectos: Completos',
  soft: 'Efectos: Suaves',
  off: 'Efectos: Desactivados'
});

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])'
].join(', ');

const copyResetTimers = new WeakMap();

function findDayByNumber(dayNumber) {
  return CALENDAR_DAYS.find((entry) => entry.day === Number(dayNumber)) || null;
}

function wrapDay(dayNumber) {
  const total = CALENDAR_DAYS.length;
  return ((((dayNumber - 1) % total) + total) % total) + 1;
}

function isEditableTarget(target) {
  if (!(target instanceof Element)) return false;
  if (target.isContentEditable) return true;
  const tag = target.tagName;
  if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (tag === 'INPUT') {
    const type = (target.getAttribute('type') || 'text').toLowerCase();
    return type !== 'checkbox' && type !== 'radio' && type !== 'range' && type !== 'button';
  }
  return false;
}

async function copyTextToClipboard(text) {
  const payload = String(text ?? '');
  if (!payload) return false;

  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(payload);
      return true;
    } catch {
      // Fallback debajo
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = payload;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    textarea.remove();
    return Boolean(ok);
  } catch {
    return false;
  }
}

function boot() {
  const appEl = document.getElementById('app');
  const modalRoot = document.getElementById('modal-root');
  const modRoot = document.getElementById('mod-root');
  const snowCanvas = document.getElementById('snow-canvas');

  if (!appEl || !modalRoot || !modRoot) {
    return;
  }

  // Shell persistente en #app
  appEl.innerHTML = `
    <div id="header-slot"></div>
    <div id="tabs-slot"></div>
    <main id="view-slot" class="main-view"></main>
    <div id="footer-slot"></div>
  `;

  const headerSlot = document.getElementById('header-slot');
  const tabsSlot = document.getElementById('tabs-slot');
  const viewSlot = document.getElementById('view-slot');
  const footerSlot = document.getElementById('footer-slot');

  const initialState = store.getState();

  // Inicializar atmósfera de nieve + brillo especular
  document.documentElement.dataset.fx = initialState.fxMode;
  const snowAtmosphere = createSnowAtmosphere(snowCanvas, { mode: initialState.fxMode });
  snowAtmosphere.start();
  attachCardGlint(viewSlot);

  // Montar pestañas persistentes una sola vez para deslizar suavemente .tab-indicator
  tabsSlot.innerHTML = renderTabs(initialState, store.getStats());
  const tabsNavEl = tabsSlot.querySelector('[role="tablist"]') || tabsSlot;
  const tabIndicator = createTabIndicator(tabsNavEl);

  // Claves de renderizado incremental
  let lastFxMode = initialState.fxMode;
  let lastTabsKey = '';
  let lastHeaderKey = '';
  let lastViewKey = '';
  let lastEnterKey = '';
  let lastModalKey = '';
  let lastModKey = '';
  let lastFooterKey = '';
  let lastSelectedDay = null;
  let lastBurstSignature = '';

  // Estado local de UI (no persistido)
  let confirmRestoreReal = false;
  let modGridMode = 'toggle';
  let lastFocusedBeforeModal = null;
  let activeGiftReveal = null;

  function applyFxSync(fxMode) {
    if (document.documentElement.dataset.fx !== fxMode) {
      document.documentElement.dataset.fx = fxMode;
    }
    if (lastFxMode !== fxMode) {
      lastFxMode = fxMode;
      snowAtmosphere.setMode(fxMode);
    }
  }

  function focusModalInitial() {
    const dialog = modalRoot.querySelector('.modal-dialog, [role="dialog"]');
    const closeBtn = modalRoot.querySelector(
      '[data-action="close-modal"].modal-close, [data-action="close-modal"].modal-close-btn, button[data-action="close-modal"]'
    );
    const target = closeBtn || dialog;
    if (target instanceof HTMLElement) {
      if (!target.hasAttribute('tabindex') && target === dialog) {
        target.setAttribute('tabindex', '-1');
      }
      target.focus({ preventScroll: true });
    }
  }

  function restoreFocusAfterModal() {
    const target = lastFocusedBeforeModal;
    lastFocusedBeforeModal = null;
    if (target instanceof HTMLElement && target.isConnected) {
      target.focus({ preventScroll: true });
    }
  }

  function closeModalWithFocusRestore() {
    if (store.getState().selectedDay === null) return;
    store.closeModal();
    restoreFocusAfterModal();
  }

  function renderModSlot(state, stats, force = false) {
    const modKey = [
      state.mod.drawerOpen,
      state.mod.enabled,
      state.mod.simulatedDay,
      state.mod.unlockAll,
      state.mod.mysteryFuture,
      state.mod.sandboxOpenedDays.join(','),
      state.realOpenedDays.join(','),
      state.selectedDay ?? '',
      confirmRestoreReal,
      modGridMode
    ].join('|');

    if (!force && modKey === lastModKey) return;

    // Preserva el arrastre fluido del slider sin destruir el input activo
    const activeEl = document.activeElement;
    if (
      !force &&
      state.mod.drawerOpen &&
      activeEl instanceof HTMLInputElement &&
      activeEl.dataset.action === 'mod-sim-day' &&
      modRoot.contains(activeEl)
    ) {
      const labelEl = modRoot.querySelector('[data-mod-sim-label]');
      if (labelEl) {
        labelEl.textContent = `Día ${state.mod.simulatedDay}`;
      }
      const untilBtn = modRoot.querySelector('[data-mod-until-btn]');
      if (untilBtn) {
        untilBtn.textContent = `Abrir 1–${state.mod.simulatedDay}`;
      }
      const dayButtons = modRoot.querySelectorAll('.mod-day-btn[data-day]');
      for (const btn of dayButtons) {
        const d = Number(btn.getAttribute('data-day'));
        btn.classList.toggle('is-current', d === state.mod.simulatedDay);
      }
      lastModKey = modKey;
      return;
    }

    lastModKey = modKey;
    modRoot.innerHTML = renderModDrawer(state, stats, {
      confirmRestore: confirmRestoreReal,
      gridMode: modGridMode
    });
  }

  function renderAll(state = store.getState()) {
    const stats = store.getStats();
    const activeOpenedDays = store.getActiveOpenedDays();
    const viewState = { ...state, openedDays: activeOpenedDays };
    const viewStats = { ...stats, openedDays: activeOpenedDays };

    // 1. Sincronizar efectos visuales y atmósfera
    applyFxSync(state.fxMode);

    // 2. Header
    const headerKey = [
      state.fxMode,
      state.soundEnabled,
      state.mod.enabled,
      state.mod.drawerOpen,
      stats.openedCount,
      stats.totalDays,
      stats.percent,
      stats.effectiveCurrentDay,
      stats.ticketsOpened
    ].join('|');

    if (headerKey !== lastHeaderKey) {
      lastHeaderKey = headerKey;
      headerSlot.innerHTML = renderHeader(viewState, viewStats);
    }

    // 3. Tabs persistentes + indicador deslizante (mantiene vivos badges y transición)
    const tabsKey = [
      state.activeTab,
      stats.openedCount,
      stats.totalDays,
      stats.ticketsOpened,
      stats.ticketsTotal
    ].join('|');

    if (tabsKey !== lastTabsKey) {
      lastTabsKey = tabsKey;
      updateTabsState(tabsSlot, viewState, viewStats);
      tabIndicator.update();
    }

    // 4. Vista principal con renderizado inteligente por viewKey
    const openedKey = activeOpenedDays.join(',');
    const viewKey = [
      state.activeTab,
      state.categoryFilter,
      openedKey,
      stats.effectiveCurrentDay,
      state.mod.enabled,
      state.mod.unlockAll,
      state.mod.mysteryFuture,
      state.justOpenedDay ?? ''
    ].join('|');

    if (viewKey !== lastViewKey) {
      const enterKey = `${state.activeTab}|${state.categoryFilter}`;
      const shouldAnimateEntrance = enterKey !== lastEnterKey;
      lastViewKey = viewKey;
      lastEnterKey = enterKey;

      viewSlot.innerHTML = renderCalendarView(viewState, viewStats, store);

      // Evita reiniciar animaciones escalonadas al abrir/cerrar casillas dentro de la misma pestaña/filtro
      if (!shouldAnimateEntrance) {
        const enteringNodes = viewSlot.querySelectorAll('.is-entering');
        for (const node of enteringNodes) {
          node.classList.remove('is-entering');
        }
      }
    }

    // 5. Footer sincronizado con progreso y estado de moderador
    const footerKey = [stats.openedCount, stats.totalDays, state.mod.enabled].join('|');
    if (footerKey !== lastFooterKey) {
      lastFooterKey = footerKey;
      footerSlot.innerHTML = renderFooter(viewState, viewStats);
    }

    // 6. Modal de día con renderizado inteligente por modalKey
    const selectedDay = state.selectedDay;
    if (selectedDay === null) {
      if (lastModalKey !== 'closed') {
        lastModalKey = 'closed';
        lastSelectedDay = null;
        lastBurstSignature = '';
        modalRoot.innerHTML = '';
        document.body.classList.remove('modal-open');
      }
    } else {
      const dayObj = findDayByNumber(selectedDay);
      if (dayObj) {
        const isOpened = store.isDayOpened(dayObj.day);
        const canToggle = store.isDayAvailableToOpen(dayObj.day);
        const isJustOpened = state.justOpenedDay === dayObj.day;
        const modEnabled = state.mod.enabled;
        const mysteryHidden = Boolean(
          state.mod.enabled &&
            state.mod.mysteryFuture &&
            !isOpened &&
            dayObj.day > stats.effectiveCurrentDay
        );

        const modalKey = [
          dayObj.day,
          isOpened,
          canToggle,
          isJustOpened,
          modEnabled,
          mysteryHidden
        ].join('|');

        if (modalKey !== lastModalKey) {
          const isNewModalOpen = lastSelectedDay === null;
          lastModalKey = modalKey;
          lastSelectedDay = dayObj.day;

          modalRoot.innerHTML = renderDayModal(dayObj, {
            isOpened,
            canToggle,
            isJustOpened,
            modEnabled,
            mysteryHidden
          });
          document.body.classList.add('modal-open');

          if (isNewModalOpen) {
            window.requestAnimationFrame(() => {
              focusModalInitial();
            });
          }

          if (isJustOpened) {
            const burstSig = `${dayObj.day}|${isOpened}|${state.mod.enabled}|${openedKey}`;
            if (burstSig !== lastBurstSignature) {
              lastBurstSignature = burstSig;
              window.requestAnimationFrame(() => {
                if (getEffectiveFxMode() === 'off') return;
                const burstOriginEl =
                  modalRoot.querySelector('[data-burst-origin]') ||
                  modalRoot.querySelector('.modal-artwork') ||
                  modalRoot.querySelector('.modal-hero') ||
                  modalRoot.querySelector('.modal-dialog');
                if (burstOriginEl) {
                  triggerCelebrationBurst(burstOriginEl, dayObj.theme);
                }
              });
            }
          }
        }
      }
    }

    // 7. Drawer / Píldora del Modo Moderador
    renderModSlot(state, stats);
  }

  // Suscripción reactiva al store
  store.subscribe((nextState) => {
    renderAll(nextState);
  });

  // Delegación global de clicks para todos los data-action
  document.addEventListener('click', async (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const actionEl = target.closest('[data-action]');
    if (!actionEl) return;

    const action = actionEl.getAttribute('data-action');
    if (!action) return;

    switch (action) {
      case 'toggle-sound': {
        const enabled = store.toggleSoundEnabled();
        if (enabled) {
          playSoundToggleChime();
        }
        showToast(
          enabled ? 'Sonidos navideños activados' : 'Sonidos navideños silenciados',
          { variant: 'info', duration: 2000 }
        );
        break;
      }

      case 'cycle-fx': {
        const nextFx = store.cycleFxMode();
        showToast(FX_LABELS[nextFx] || 'Efectos actualizados', { variant: 'info', duration: 2000 });
        break;
      }

      case 'toggle-mod': {
        const wasOpen = store.getState().mod.drawerOpen;
        if (wasOpen) {
          confirmRestoreReal = false;
        }
        store.toggleModDrawer();
        break;
      }

      case 'select-tab':
      case 'switch-tab': {
        const tab = actionEl.getAttribute('data-tab');
        if (tab) {
          store.setTab(tab);
        }
        break;
      }

      case 'filter-category': {
        const category =
          actionEl.getAttribute('data-category') ||
          actionEl.getAttribute('data-filter') ||
          'all';
        store.setCategoryFilter(category);
        break;
      }

      case 'open-day': {
        const day = Number(actionEl.getAttribute('data-day'));
        if (!Number.isInteger(day)) break;
        if (activeGiftReveal) break;

        const currentState = store.getState();
        const statsNow = store.getStats();
        if (currentState.selectedDay === null) {
          lastFocusedBeforeModal = actionEl;
        }

        const wasOpened = store.isDayOpened(day);
        const canOpenNow = store.isDayAvailableToOpen(day);
        const isMysteryBlocked = Boolean(
          currentState.mod.enabled &&
            currentState.mod.mysteryFuture &&
            !wasOpened &&
            day > statsNow.effectiveCurrentDay
        );

        const openAndNotify = () => {
          const { freshlyOpened } = store.selectDay(day, { autoOpen: true });
          if (freshlyOpened) {
            playRandomChristmasSound({ enabled: store.getState().soundEnabled });
            const dayObj = findDayByNumber(day);
            const scopeSuffix = store.getState().mod.enabled ? ' (Sandbox)' : '';
            showToast(
              dayObj?.hidePrize
                ? `Día ${day}: YA ABIERTO${scopeSuffix}`
                : dayObj
                  ? `¡Día ${day} abierto! ${dayObj.title}${scopeSuffix}`
                  : `¡Día ${day} abierto!${scopeSuffix}`,
              { variant: 'success' }
            );
          }
        };

        if (!wasOpened && canOpenNow && !isMysteryBlocked && getEffectiveFxMode() !== 'off') {
          const dayObj = findDayByNumber(day);
          const isSoftFx = getEffectiveFxMode() === 'soft';
          if (currentState.soundEnabled) {
            unlockAudioContext();
            playGiftSuspenseSound({
              enabled: true,
              durationSec: isSoftFx ? 0.85 : 1.55
            });
          }

          snowAtmosphere.pause();
          const revealHandle = playGiftRevealAnimation({
            day,
            theme: dayObj?.theme || 'gold',
            onLidPop: () => {
              playLidPopSound({ enabled: store.getState().soundEnabled });
            },
            onReveal: () => {
              activeGiftReveal = null;
              openAndNotify();
            },
            onFinish: () => {
              activeGiftReveal = null;
              snowAtmosphere.resume();
            }
          });
          if (!revealHandle.skipped) {
            activeGiftReveal = revealHandle;
          } else {
            snowAtmosphere.resume();
          }
        } else {
          openAndNotify();
        }
        break;
      }

      case 'close-modal': {
        // Si data-action="close-modal" está en el backdrop contenedor, solo cerrar si el click fue directo en el backdrop
        if (
          actionEl.classList.contains('modal-backdrop') &&
          actionEl.tagName !== 'BUTTON' &&
          event.target !== actionEl
        ) {
          break;
        }
        closeModalWithFocusRestore();
        break;
      }

      case 'toggle-day-open': {
        const state = store.getState();
        const day = Number(actionEl.getAttribute('data-day')) || state.selectedDay;
        if (!Number.isInteger(day)) break;

        if (!state.mod.enabled && !store.isDayAvailableToOpen(day)) {
          showToast('Esta casilla aún no está disponible para abrirse.', { variant: 'warning' });
          break;
        }

        const { opened } = store.toggleDayOpened(day);
        const scopeSuffix = state.mod.enabled ? ' (Sandbox)' : '';
        if (opened) {
          playRandomChristmasSound({ enabled: state.soundEnabled });
          showToast(`Día ${day} marcado como "YA ABIERTO"${scopeSuffix}`, { variant: 'success' });
        } else {
          showToast(`Día ${day} marcado como pendiente${scopeSuffix}`, { variant: 'info' });
        }
        break;
      }

      case 'copy-creator-code': {
        const code = CHANNEL_INFO.creatorCode || 'ARIXU';
        const copied = await copyTextToClipboard(code);
        if (!copied) {
          showToast(`No se pudo copiar automáticamente. Código: ${code}`, { variant: 'warning' });
          break;
        }

        const labelEl = actionEl.querySelector('[data-copy-label]');
        if (labelEl) {
          if (!actionEl.dataset.originalCopyLabel) {
            actionEl.dataset.originalCopyLabel = labelEl.textContent || `Copiar ${code}`;
          }
          labelEl.textContent = '¡Copiado!';
        }

        actionEl.classList.remove('is-copied');
        void actionEl.offsetWidth;
        actionEl.classList.add('is-copied');

        const existingTimer = copyResetTimers.get(actionEl);
        if (existingTimer) {
          window.clearTimeout(existingTimer);
        }

        const timerId = window.setTimeout(() => {
          actionEl.classList.remove('is-copied');
          if (labelEl && actionEl.dataset.originalCopyLabel) {
            labelEl.textContent = actionEl.dataset.originalCopyLabel;
          }
          copyResetTimers.delete(actionEl);
        }, 2000);
        copyResetTimers.set(actionEl, timerId);

        showToast(`Código ${code} copiado para la tienda`, { variant: 'success' });
        break;
      }

      case 'copy-announcement': {
        const state = store.getState();
        const day = Number(actionEl.getAttribute('data-day')) || state.selectedDay;
        const dayObj = findDayByNumber(day);
        if (!dayObj || !dayObj.announcement) break;

        const copied = await copyTextToClipboard(dayObj.announcement);
        if (!copied) {
          showToast('No se pudo copiar automáticamente al portapapeles.', { variant: 'warning' });
          break;
        }

        const labelEl = actionEl.querySelector('[data-copy-label]');
        if (labelEl) {
          if (!actionEl.dataset.originalCopyLabel) {
            actionEl.dataset.originalCopyLabel = labelEl.textContent || 'Copiar anuncio';
          }
          labelEl.textContent = '¡Copiado!';
        }

        actionEl.classList.remove('is-copied');
        // Reinicia el micro-rebote si se pulsa repetidamente
        void actionEl.offsetWidth;
        actionEl.classList.add('is-copied');

        const existingTimer = copyResetTimers.get(actionEl);
        if (existingTimer) {
          window.clearTimeout(existingTimer);
        }

        const timerId = window.setTimeout(() => {
          actionEl.classList.remove('is-copied');
          if (labelEl && actionEl.dataset.originalCopyLabel) {
            labelEl.textContent = actionEl.dataset.originalCopyLabel;
          }
          copyResetTimers.delete(actionEl);
        }, 2000);
        copyResetTimers.set(actionEl, timerId);

        showToast('Anuncio copiado para el chat de Twitch', { variant: 'success' });
        break;
      }

      case 'mod-nav-day': {
        const state = store.getState();
        const current = state.selectedDay || 1;
        const explicitDay = Number(actionEl.getAttribute('data-day'));
        const dir = actionEl.getAttribute('data-dir');
        const deltaAttr = actionEl.getAttribute('data-delta');

        let targetDay = current;
        if (Number.isInteger(explicitDay) && explicitDay >= 1 && explicitDay <= CALENDAR_DAYS.length) {
          targetDay = explicitDay;
        } else if (dir === 'prev' || dir === '-1') {
          targetDay = wrapDay(current - 1);
        } else if (dir === 'next' || dir === '1') {
          targetDay = wrapDay(current + 1);
        } else if (deltaAttr !== null && Number.isFinite(Number(deltaAttr))) {
          targetDay = wrapDay(current + Number(deltaAttr));
        }

        store.selectDay(targetDay, { autoOpen: false });
        break;
      }

      case 'mod-disable': {
        confirmRestoreReal = false;
        store.setModEnabled(false);
        store.toggleModDrawer(false);
        showToast('Modo Preview desactivado · Mostrando progreso real', { variant: 'info' });
        break;
      }

      case 'mod-set-grid-mode': {
        const nextMode = actionEl.getAttribute('data-mode') === 'inspect' ? 'inspect' : 'toggle';
        if (modGridMode !== nextMode) {
          modGridMode = nextMode;
          renderModSlot(store.getState(), store.getStats(), true);
        }
        break;
      }

      case 'mod-jump-day': {
        const day = Number(actionEl.getAttribute('data-day'));
        if (!Number.isInteger(day)) break;
        const currentState = store.getState();
        if (modGridMode === 'toggle') {
          const { opened } = store.toggleDayOpened(day);
          if (opened) {
            playRandomChristmasSound({ enabled: currentState.soundEnabled });
          }
          const scopeSuffix = currentState.mod.enabled ? ' (Sandbox)' : '';
          showToast(
            opened
              ? `Día ${day} abierto${scopeSuffix}`
              : `Día ${day} cerrado${scopeSuffix}`,
            { variant: opened ? 'success' : 'info', duration: 2000 }
          );
        } else {
          if (currentState.selectedDay === null) {
            lastFocusedBeforeModal = actionEl;
          }
          store.selectDay(day, { autoOpen: false });
        }
        break;
      }

      case 'mod-preview-reveal': {
        if (activeGiftReveal) break;
        const fxModeNow = getEffectiveFxMode();
        if (fxModeNow === 'off') {
          showToast('Activa los efectos visuales (Suaves o Completos) para ver las animaciones.', {
            variant: 'warning'
          });
          break;
        }

        const requestedAnim = actionEl.getAttribute('data-anim');
        const forceAnimationId =
          requestedAnim && requestedAnim !== 'random' ? requestedAnim : undefined;
        const stateNow = store.getState();
        const statsNow = store.getStats();
        const isSoftFx = fxModeNow === 'soft';

        if (stateNow.soundEnabled) {
          unlockAudioContext();
          playGiftSuspenseSound({
            enabled: true,
            durationSec: isSoftFx ? 0.85 : 1.55
          });
        }

        snowAtmosphere.pause();
        const revealHandle = playGiftRevealAnimation({
          day: statsNow.effectiveCurrentDay || 1,
          theme: 'gold',
          forceAnimationId,
          onLidPop: () => {
            playLidPopSound({ enabled: store.getState().soundEnabled });
          },
          onReveal: (scene) => {
            activeGiftReveal = null;
            playRandomChristmasSound({ enabled: store.getState().soundEnabled });
            if (scene?.label) {
              showToast(`Animación: ${scene.label}`, { variant: 'info', duration: 2200 });
            }
          },
          onFinish: () => {
            activeGiftReveal = null;
            snowAtmosphere.resume();
          }
        });

        if (!revealHandle.skipped) {
          activeGiftReveal = revealHandle;
        } else {
          snowAtmosphere.resume();
        }
        break;
      }

      case 'mod-open-all': {
        if (!store.getState().mod.enabled) {
          store.setModEnabled(true);
        }
        store.openAllSandbox();
        showToast('Sandbox: los 24 días marcados como abiertos', { variant: 'warning' });
        break;
      }

      case 'mod-open-until-day': {
        if (!store.getState().mod.enabled) {
          store.setModEnabled(true);
        }
        const simDay = store.getState().mod.simulatedDay;
        store.openUntilDaySandbox(simDay);
        showToast(
          simDay === 1
            ? 'Sandbox: Día 1 marcado como abierto'
            : `Sandbox: Días 1–${simDay} marcados como abiertos`,
          { variant: 'info' }
        );
        break;
      }

      case 'mod-restore-sandbox':
      case 'mod-clear-sandbox': {
        if (!store.getState().mod.enabled) {
          store.setModEnabled(true);
        }
        store.clearSandbox();
        showToast('Sandbox reiniciado: todos los días cerrados (0 / 24)', { variant: 'info' });
        break;
      }

      case 'mod-apply-real': {
        confirmRestoreReal = false;
        store.applySandboxToReal();
        showToast('Sandbox aplicado al progreso real (localStorage)', { variant: 'success' });
        break;
      }

      case 'mod-restore-real-arm': {
        confirmRestoreReal = true;
        renderModSlot(store.getState(), store.getStats(), true);
        break;
      }

      case 'mod-restore-real-confirm': {
        confirmRestoreReal = false;
        store.restoreRealInitial();
        showToast('Progreso real restaurado · Días 1–17 abiertos (17 / 24)', { variant: 'success' });
        break;
      }

      case 'mod-restore-real-cancel': {
        confirmRestoreReal = false;
        renderModSlot(store.getState(), store.getStats(), true);
        break;
      }

      default:
        break;
    }
  });

  // Delegación de cambios en switches y slider del Modo Moderador
  document.addEventListener('change', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    const action = target.getAttribute('data-action');
    if (!action) return;

    switch (action) {
      case 'mod-toggle-enabled': {
        const enabled = target.checked;
        store.setModEnabled(enabled);
        showToast(
          enabled
            ? 'Modo Preview activado (sandbox aislado)'
            : 'Modo Preview desactivado · Progreso real activo',
          { variant: enabled ? 'warning' : 'info' }
        );
        break;
      }

      case 'mod-sim-day': {
        const day = Number(target.value);
        if (!store.getState().mod.enabled) {
          store.setModEnabled(true);
        }
        store.setSimulatedDay(day);
        renderModSlot(store.getState(), store.getStats(), true);
        break;
      }

      case 'mod-toggle-unlock': {
        store.setModUnlockAll(target.checked);
        break;
      }

      case 'mod-toggle-mystery': {
        if (target.checked && !store.getState().mod.enabled) {
          store.setModEnabled(true);
        }
        store.setModMysteryFuture(target.checked);
        showToast(
          target.checked ? 'Modo Misterio activado para días futuros' : 'Modo Misterio desactivado',
          { variant: 'info', duration: 2000 }
        );
        break;
      }

      default:
        break;
    }
  });

  // Arrastre fluido en tiempo real del slider de día simulado
  document.addEventListener('input', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    if (target.getAttribute('data-action') !== 'mod-sim-day') return;

    const day = Number(target.value);
    if (!store.getState().mod.enabled) {
      store.setModEnabled(true);
    }
    store.setSimulatedDay(day);
  });

  // Atajos de teclado, navegación de pestañas y trampa de foco en modal
  document.addEventListener('keydown', (event) => {
    const state = store.getState();

    // Escape: acelera animación de apertura si está activa, o cierra modal / drawer
    if (event.key === 'Escape') {
      if (activeGiftReveal) {
        event.preventDefault();
        activeGiftReveal.finishNow();
        return;
      }
      if (state.selectedDay !== null) {
        event.preventDefault();
        closeModalWithFocusRestore();
        return;
      }
      if (state.mod.drawerOpen) {
        event.preventDefault();
        confirmRestoreReal = false;
        store.toggleModDrawer(false);
        return;
      }
    }

    // Atajo Shift + M: alterna el drawer de Modo Moderador
    if (
      event.shiftKey &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey &&
      event.key.toLowerCase() === 'm' &&
      !isEditableTarget(event.target)
    ) {
      event.preventDefault();
      if (state.mod.drawerOpen) {
        confirmRestoreReal = false;
      }
      store.toggleModDrawer();
      return;
    }

    // Trampa de foco básica dentro del modal abierto
    if (event.key === 'Tab' && state.selectedDay !== null) {
      const dialog = modalRoot.querySelector('.modal-dialog, [role="dialog"]') || modalRoot;
      const focusables = Array.from(dialog.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
        (el) => el instanceof HTMLElement && el.offsetParent !== null
      );

      if (focusables.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = document.activeElement;

      if (event.shiftKey) {
        if (current === first || !dialog.contains(current)) {
          event.preventDefault();
          last.focus();
        }
      } else if (current === last || !dialog.contains(current)) {
        event.preventDefault();
        first.focus();
      }
      return;
    }

    // Flechas izquierda/derecha en el modal cuando Modo Moderador está activo
    if (
      (event.key === 'ArrowLeft' || event.key === 'ArrowRight') &&
      state.selectedDay !== null &&
      state.mod.enabled &&
      !isEditableTarget(event.target) &&
      !(event.target instanceof HTMLInputElement && event.target.type === 'range')
    ) {
      const activeInTabs =
        event.target instanceof Element && Boolean(event.target.closest('[role="tablist"]'));
      if (!activeInTabs) {
        event.preventDefault();
        const delta = event.key === 'ArrowLeft' ? -1 : 1;
        store.selectDay(wrapDay(state.selectedDay + delta), { autoOpen: false });
        return;
      }
    }

    // Flechas izquierda/derecha/Home/End dentro de [role="tablist"]
    if (
      event.target instanceof Element &&
      (event.key === 'ArrowLeft' ||
        event.key === 'ArrowRight' ||
        event.key === 'Home' ||
        event.key === 'End')
    ) {
      const tablist = event.target.closest('[role="tablist"]');
      if (!tablist) return;

      const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
      const currentIndex = tabs.indexOf(event.target.closest('[role="tab"]'));
      if (tabs.length === 0 || currentIndex === -1) return;

      event.preventDefault();
      let nextIndex = currentIndex;
      if (event.key === 'ArrowRight') {
        nextIndex = (currentIndex + 1) % tabs.length;
      } else if (event.key === 'ArrowLeft') {
        nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = tabs.length - 1;
      }

      const nextTab = tabs[nextIndex];
      if (nextTab instanceof HTMLElement) {
        nextTab.focus();
        const tabId = nextTab.getAttribute('data-tab');
        if (tabId) {
          store.setTab(tabId);
        }
      }
    }
  });

  // Render inicial completo
  renderAll(initialState);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
