/**
 * Navegación principal por pestañas con indicador deslizante accesible
 * y actualización incremental sin perder la transición del indicador.
 */

import { renderUiIcon } from '../../data/illustrations.js';

export const TABS = Object.freeze([
  { id: 'calendar', label: 'Calendario', icon: 'calendar' },
  { id: 'summary', label: 'Resumen de Premios', icon: 'trophy' },
  { id: 'rules', label: 'Ticket Dorado y Reglas', icon: 'ticket' }
]);

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getTabBadgeText(tabId, stats = {}) {
  if (tabId === 'calendar') {
    const opened = Number(stats.openedCount ?? 0);
    const total = Number(stats.totalDays ?? 24);
    return `${opened}/${total}`;
  }
  if (tabId === 'rules') {
    const ticketsOpened = Number(stats.ticketsOpened ?? 0);
    const ticketsTotal = Number(stats.ticketsTotal ?? 3);
    return `${ticketsOpened}/${ticketsTotal}`;
  }
  return '';
}

/**
 * Renderiza la barra de pestañas completa con .tab-indicator deslizante.
 * @param {object} state
 * @param {object} stats
 * @returns {string}
 */
export function renderTabs(state = {}, stats = {}) {
  const activeTab = state.activeTab || 'calendar';

  const buttonsHtml = TABS.map((tab) => {
    const isActive = tab.id === activeTab;
    const badge = getTabBadgeText(tab.id, stats);

    return `
      <button
        type="button"
        role="tab"
        id="tab-${escapeHtml(tab.id)}"
        class="tab-btn${isActive ? ' is-active' : ''}"
        aria-selected="${isActive ? 'true' : 'false'}"
        aria-controls="panel-${escapeHtml(tab.id)}"
        tabindex="${isActive ? '0' : '-1'}"
        data-action="switch-tab"
        data-tab="${escapeHtml(tab.id)}"
      >
        ${renderUiIcon(tab.icon, 'tab-btn-icon')}
        <span>${escapeHtml(tab.label)}</span>
        ${badge ? `<span class="tab-btn-badge" data-tab-badge="${escapeHtml(tab.id)}">${escapeHtml(badge)}</span>` : ''}
      </button>
    `;
  }).join('');

  return `
    <nav class="tabs-shell" aria-label="Secciones del calendario">
      <div class="tab-list" role="tablist" aria-label="Vistas principales">
        <span class="tab-indicator" aria-hidden="true"></span>
        ${buttonsHtml}
      </div>
    </nav>
  `;
}

/**
 * Actualiza el estado activo y contadores de las pestañas existentes en el DOM
 * sin recrear el nodo .tab-indicator (mantiene la animación deslizante fluida).
 * @param {HTMLElement | null} containerEl
 * @param {object} state
 * @param {object} stats
 */
export function updateTabsState(containerEl, state = {}, stats = {}) {
  if (!containerEl || typeof containerEl.querySelectorAll !== 'function') return;

  const activeTab = state.activeTab || 'calendar';
  const buttons = containerEl.querySelectorAll('[role="tab"][data-tab]');

  for (const btn of buttons) {
    const tabId = btn.getAttribute('data-tab') || '';
    const isActive = tabId === activeTab;

    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    btn.setAttribute('tabindex', isActive ? '0' : '-1');

    const badgeEl = btn.querySelector('[data-tab-badge]');
    if (badgeEl) {
      const nextText = getTabBadgeText(tabId, stats);
      if (badgeEl.textContent !== nextText) {
        badgeEl.textContent = nextText;
      }
    }
  }
}
