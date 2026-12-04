import { renderIcon } from '../data/icons.js';

export const TABS = [
  {
    id: 'calendar',
    label: 'Calendario',
    icon: 'calendar',
  },
  {
    id: 'prizes',
    label: 'Premios y Reglas',
    icon: 'book',
  },
  {
    id: 'subs',
    label: 'Modo Subs y Ticket Dorado',
    icon: 'ticket',
  },
];

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getTabBadgeText(tabId, stats = {}) {
  const openedCount = Number(stats.openedCount ?? 0);
  const totalDays = Number(stats.totalDays ?? 24);
  const ticketUnlocked = Number(stats.ticketEntriesUnlocked ?? 0);
  const totalTickets = Number(stats.totalTicketEntries ?? 5);

  if (tabId === 'calendar') {
    return `${openedCount}/${totalDays}`;
  }
  if (tabId === 'prizes') {
    return '5 cat.';
  }
  if (tabId === 'subs') {
    return `${ticketUnlocked}/${totalTickets}`;
  }
  return '';
}

/**
 * Renderiza la navegación segmentada principal con indicador deslizante.
 * @param {object} state
 * @param {object} stats
 * @returns {string}
 */
export function renderTabNav(state = {}, stats = {}) {
  const activeTab = state.activeTab || 'calendar';

  const buttonsHtml = TABS.map((tab) => {
    const isActive = tab.id === activeTab;
    const badge = getTabBadgeText(tab.id, stats);

    return `
      <button
        type="button"
        id="tab-${escapeHtml(tab.id)}"
        class="tab-btn ${isActive ? 'is-active' : ''}"
        role="tab"
        aria-selected="${isActive ? 'true' : 'false'}"
        aria-controls="panel-${escapeHtml(tab.id)}"
        tabindex="${isActive ? '0' : '-1'}"
        data-action="select-tab"
        data-tab="${escapeHtml(tab.id)}"
      >
        <span class="tab-icon" aria-hidden="true">${renderIcon(tab.icon)}</span>
        <span class="tab-label">${escapeHtml(tab.label)}</span>
        <span class="tab-badge" data-tab-badge="${escapeHtml(tab.id)}">${escapeHtml(badge)}</span>
      </button>
    `;
  }).join('');

  return `
    <nav class="tab-nav-shell" aria-label="Secciones del Calendario de Adviento">
      <div class="tab-list" role="tablist">
        <span class="tab-indicator" aria-hidden="true"></span>
        ${buttonsHtml}
      </div>
    </nav>
  `;
}

/**
 * Actualiza el estado activo, atributos ARIA y badges in-place
 * sin destruir el DOM para preservar el deslizamiento fluido de .tab-indicator.
 * @param {HTMLElement | null} navEl
 * @param {object} state
 * @param {object} stats
 */
export function updateTabNavState(navEl, state = {}, stats = {}) {
  if (!navEl) {
    return;
  }

  const activeTab = state.activeTab || 'calendar';
  const tabButtons = navEl.querySelectorAll('[role="tab"][data-tab]');

  tabButtons.forEach((btn) => {
    const tabId = btn.dataset.tab || '';
    const isActive = tabId === activeTab;

    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    btn.setAttribute('tabindex', isActive ? '0' : '-1');
    btn.classList.toggle('is-active', isActive);

    const badgeEl = btn.querySelector('.tab-badge');
    if (badgeEl) {
      const nextText = getTabBadgeText(tabId, stats);
      if (badgeEl.textContent !== nextText) {
        badgeEl.textContent = nextText;
      }
    }
  });
}
