import { CALENDAR_DAYS, PRIZE_CATEGORIES } from '../data/calendarDays.js';
import { renderIcon } from '../data/icons.js';

const CATEGORY_LIST = Object.values(PRIZE_CATEGORIES);
const CATEGORY_TOTALS = CALENDAR_DAYS.reduce((acc, day) => {
  acc[day.category] = (acc[day.category] || 0) + 1;
  return acc;
}, {});

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderStarlightMarks() {
  return `
    <span class="tile-starlight-marks" aria-hidden="true">
      <svg class="star-mark--a" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2Z"/>
      </svg>
      <svg class="star-mark--b" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2Z"/>
      </svg>
      <svg class="star-mark--c" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2Z"/>
      </svg>
    </span>
  `;
}

function renderStateBadge(status, isModUnlock) {
  if (status === 'today') {
    return `<span class="tile-state-badge tile-state-badge--today">HOY</span>`;
  }
  if (status === 'opened') {
    return `<span class="tile-state-badge tile-state-badge--opened">${renderIcon('check')}<span>Abierta</span></span>`;
  }
  if (status === 'locked' && isModUnlock) {
    return `<span class="tile-state-badge tile-state-badge--preview">${renderIcon('eye')}<span>Preview</span></span>`;
  }
  if (status === 'locked') {
    return `<span class="tile-state-badge tile-state-badge--locked">${renderIcon('lock')}</span>`;
  }
  return `<span class="tile-state-badge tile-state-badge--available">Lista</span>`;
}

function renderDayTile(dayData, index, status, canOpen, state) {
  const category = PRIZE_CATEGORIES[dayData.category] || PRIZE_CATEGORIES.fortnite;
  const accent = category.accent || 'gold';
  const variant = dayData.tileVariant || 'ornate';
  const isModUnlock = status === 'locked' && canOpen && Boolean(state?.mod?.enabled);
  const isFinale = dayData.day === 24;

  const classes = [
    'day-tile',
    `variant-${variant}`,
    `accent-${accent}`,
    `is-${status}`,
    dayData.isSpecial ? 'is-special' : '',
    isFinale ? 'is-finale' : '',
    'is-entering',
  ]
    .filter(Boolean)
    .join(' ');

  let captionText = '';
  if (status === 'opened') {
    captionText = dayData.shortTitle;
  } else if (status === 'today') {
    captionText = 'Abrir sorpresa de hoy';
  } else if (status === 'available') {
    captionText = 'Abrir casilla';
  } else if (isModUnlock) {
    captionText = `Preview · ${dayData.shortTitle}`;
  } else {
    captionText = `Se abre el ${dayData.day} dic`;
  }

  const iconName = status === 'locked' && !isModUnlock ? 'lock' : dayData.icon;
  const showTicketPip =
    Number(dayData.ticketEntries) > 0 && (status === 'opened' || isModUnlock);

  const ariaStatus =
    status === 'opened'
      ? `Abierta: ${dayData.title}`
      : status === 'today'
        ? 'Disponible hoy, pulsar para abrir'
        : status === 'available'
          ? 'Disponible, pulsar para abrir'
          : isModUnlock
            ? `Bloqueada en calendario real, disponible en preview: ${dayData.title}`
            : `Bloqueada, se abre el ${dayData.day} de diciembre`;

  const showCategoryPill = status === 'opened' || isModUnlock;

  return `
    <button
      type="button"
      class="${escapeHtml(classes)}"
      style="--stagger-index: ${index};"
      data-action="open-day"
      data-day="${dayData.day}"
      data-status="${escapeHtml(status)}"
      data-category="${escapeHtml(dayData.category)}"
      ${isModUnlock ? 'data-mod-unlock="true"' : ''}
      ${!canOpen ? 'aria-disabled="true"' : ''}
      aria-label="Día ${dayData.day} de diciembre. ${escapeHtml(ariaStatus)}"
    >
      <span class="tile-ornament" aria-hidden="true">
        ${variant === 'starlight' ? renderStarlightMarks() : ''}
      </span>

      <span class="tile-top">
        <span class="tile-day-block">
          <span class="tile-number">${dayData.day}</span>
          <span class="tile-month">DIC</span>
        </span>
        <span class="tile-badges">
          ${renderStateBadge(status, isModUnlock)}
          ${
            dayData.isSpecial && dayData.specialTag
              ? `<span class="tile-special-tag">${escapeHtml(dayData.specialTag)}</span>`
              : ''
          }
        </span>
      </span>

      <span class="tile-center">
        <span class="tile-icon-medallion">
          ${renderIcon(iconName)}
          ${
            showTicketPip
              ? `<span class="tile-ticket-pip" aria-label="+${dayData.ticketEntries} Ticket Dorado">+${dayData.ticketEntries}</span>`
              : ''
          }
        </span>
      </span>

      <span class="tile-bottom">
        <span class="tile-caption">${escapeHtml(captionText)}</span>
        ${
          showCategoryPill
            ? `
              <span class="tile-meta-row">
                <span class="tile-cat-pill">
                  <span class="tile-cat-dot" aria-hidden="true"></span>
                  ${escapeHtml(category.shortLabel)}
                </span>
              </span>
            `
            : ''
        }
      </span>
    </button>
  `;
}

/**
 * Renderiza el panel completo de la pestaña Calendario (progreso, filtros, leyenda y 24 casillas).
 * @param {object} state
 * @param {object} stats
 * @param {{ getDayStatus: (day: number) => string, canOpenDay: (day: number) => boolean }} storeApi
 * @returns {string}
 */
export function renderCalendarView(state = {}, stats = {}, storeApi) {
  const activeFilter = state.categoryFilter || 'all';
  const openedCount = Number(stats.openedCount ?? 0);
  const totalDays = Number(stats.totalDays ?? CALENDAR_DAYS.length);
  const percent = Number(stats.percent ?? 0);
  const ticketUnlocked = Number(stats.ticketEntriesUnlocked ?? 0);
  const totalTickets = Number(stats.totalTicketEntries ?? 5);
  const isMod = Boolean(state.mod?.enabled);
  const simulatedDay = Number(state.mod?.simulatedDay ?? 0);

  const visibleDays =
    activeFilter === 'all'
      ? CALENDAR_DAYS
      : CALENDAR_DAYS.filter((entry) => entry.category === activeFilter);

  const activeCategoryObj = activeFilter !== 'all' ? PRIZE_CATEGORIES[activeFilter] : null;

  const filterPillsHtml = [
    `
      <button
        type="button"
        class="filter-pill ${activeFilter === 'all' ? 'is-active' : ''}"
        data-action="filter-category"
        data-category="all"
        aria-pressed="${activeFilter === 'all' ? 'true' : 'false'}"
      >
        <span>Todos</span>
        <span class="filter-pill__count">${CALENDAR_DAYS.length}</span>
      </button>
    `,
    ...CATEGORY_LIST.map((cat) => {
      const isActive = activeFilter === cat.id;
      const count = CATEGORY_TOTALS[cat.id] || 0;
      return `
        <button
          type="button"
          class="filter-pill accent-${escapeHtml(cat.accent)} ${isActive ? 'is-active' : ''}"
          data-action="filter-category"
          data-category="${escapeHtml(cat.id)}"
          aria-pressed="${isActive ? 'true' : 'false'}"
        >
          <span class="filter-pill__dot" aria-hidden="true"></span>
          <span>${escapeHtml(cat.shortLabel)}</span>
          <span class="filter-pill__count">${count}</span>
        </button>
      `;
    }),
  ].join('');

  const tilesHtml = visibleDays
    .map((dayData, idx) => {
      const status =
        typeof storeApi?.getDayStatus === 'function'
          ? storeApi.getDayStatus(dayData.day)
          : 'locked';
      const canOpen =
        typeof storeApi?.canOpenDay === 'function'
          ? storeApi.canOpenDay(dayData.day)
          : status !== 'locked';

      return renderDayTile(dayData, idx, status, canOpen, state);
    })
    .join('');

  const modBannerHtml = isMod
    ? `
      <div class="mod-preview-banner" role="status">
        <div class="mod-preview-banner__info">
          <span class="mod-preview-banner__icon" aria-hidden="true">${renderIcon('eye')}</span>
          <div>
            <strong>Modo Preview / Moderador activo</strong>
            <span>
              · Simulando ${simulatedDay > 0 ? `el ${simulatedDay} de diciembre` : 'pre-evento'} en sandbox aislado (tu progreso real no se modifica).
            </span>
          </div>
        </div>
        <button type="button" class="mod-preview-banner__btn" data-action="toggle-mod">
          Ajustar panel Mod
        </button>
      </div>
    `
    : '';

  const filterNoticeHtml = activeCategoryObj
    ? `
      <div class="filter-active-notice" role="status">
        <span>
          Mostrando <strong>${visibleDays.length}</strong> de ${CALENDAR_DAYS.length} casillas en categoría
          <strong>${escapeHtml(activeCategoryObj.label)}</strong>.
        </span>
        <button
          type="button"
          class="filter-reset-btn"
          data-action="filter-category"
          data-category="all"
        >
          Ver los 24 días
        </button>
      </div>
    `
    : '';

  return `
    <section
      id="panel-calendar"
      class="tab-panel is-active calendar-view"
      role="tabpanel"
      aria-labelledby="tab-calendar"
    >
      ${modBannerHtml}

      <div class="calendar-toolbar">
        <div class="progress-card">
          <div class="progress-main">
            <div class="progress-header">
              <span class="progress-title">
                ${renderIcon('gift')}
                <span>Progreso del Adviento</span>
              </span>
              <span class="progress-metrics">
                <strong>${openedCount}/${totalDays}</strong>
                <span>casillas abiertas (${percent}%)</span>
              </span>
            </div>
            <div
              class="progress-track"
              role="progressbar"
              aria-label="Progreso de casillas abiertas"
              aria-valuemin="0"
              aria-valuemax="${totalDays}"
              aria-valuenow="${openedCount}"
            >
              <div class="progress-fill" style="width: ${percent}%;"></div>
            </div>
          </div>

          <div class="progress-aside">
            <div class="progress-stat-chip progress-stat-chip--ticket">
              ${renderIcon('ticket')}
              <span>Ticket Dorado:</span>
              <strong>${ticketUnlocked}/${totalTickets}</strong>
            </div>
          </div>
        </div>

        <div class="toolbar-subrow">
          <div class="filter-bar" role="group" aria-label="Filtrar casillas por categoría">
            ${filterPillsHtml}
          </div>

          <div class="calendar-legend" aria-label="Leyenda de estados">
            <span class="legend-item">
              <span class="legend-swatch legend-swatch--locked" aria-hidden="true"></span>
              Bloqueada
            </span>
            <span class="legend-item">
              <span class="legend-swatch legend-swatch--available" aria-hidden="true"></span>
              Disponible
            </span>
            <span class="legend-item">
              <span class="legend-swatch legend-swatch--today" aria-hidden="true"></span>
              Hoy
            </span>
            <span class="legend-item">
              <span class="legend-swatch legend-swatch--opened" aria-hidden="true"></span>
              Abierta
            </span>
            <span class="legend-item">
              <span class="legend-swatch legend-swatch--special" aria-hidden="true"></span>
              Especial
            </span>
          </div>
        </div>

        ${filterNoticeHtml}
      </div>

      <div class="calendar-grid" role="list" aria-label="Casillas del 1 al 24 de diciembre">
        ${tilesHtml}
      </div>
    </section>
  `;
}
