/**
 * Vista Resumen de Premios:
 * Tarjetas de estadísticas globales y desglose interactivo por las 4 categorías
 * con los 24 días clicables para abrir su modal.
 */

import { CALENDAR_DAYS, CATEGORIES } from '../../data/calendarData.js';
import { renderIllustration, renderUiIcon } from '../../data/illustrations.js';

const CATEGORY_ORDER = ['setup', 'twitch', 'gold', 'special'];

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getActiveOpenedSet(state = {}, storeApi = null) {
  if (storeApi && typeof storeApi.getActiveOpenedDays === 'function') {
    return new Set(storeApi.getActiveOpenedDays());
  }
  const list = state.mod?.enabled ? state.mod?.sandboxOpenedDays : state.realOpenedDays;
  return new Set(Array.isArray(list) ? list : []);
}

function getEffectiveCurrentDay(state = {}, stats = {}, storeApi = null) {
  if (storeApi && typeof storeApi.getEffectiveCurrentDay === 'function') {
    return storeApi.getEffectiveCurrentDay();
  }
  if (Number.isFinite(Number(stats.effectiveCurrentDay))) {
    return Number(stats.effectiveCurrentDay);
  }
  return state.mod?.enabled ? Number(state.mod?.simulatedDay ?? 1) : 1;
}

/**
 * Renderiza la pestaña Resumen de Premios.
 * @param {object} state
 * @param {object} stats
 * @param {object} [storeApi]
 * @returns {string}
 */
export function renderSummaryView(state = {}, stats = {}, storeApi = null) {
  const openedSet = getActiveOpenedSet(state, storeApi);
  const effectiveCurrentDay = getEffectiveCurrentDay(state, stats, storeApi);
  const openedCount = Number(stats.openedCount ?? openedSet.size);
  const totalDays = Number(stats.totalDays ?? CALENDAR_DAYS.length);
  const percent = Number(stats.percent ?? Math.round((openedCount / totalDays) * 100));
  const ticketsOpened = Number(stats.ticketsOpened ?? 0);
  const ticketsTotal = Number(stats.ticketsTotal ?? 3);
  const mysteryFuture = Boolean(state.mod?.enabled && state.mod?.mysteryFuture);

  const twitchDaysCount = CALENDAR_DAYS.filter((d) => d.category === 'twitch').length;

  const categoriesHtml = CATEGORY_ORDER.map((catId) => {
    const cat = CATEGORIES[catId];
    const days = CALENDAR_DAYS.filter((d) => d.category === catId);
    const catOpened = days.filter((d) => openedSet.has(d.day)).length;

    const itemsHtml = days
      .map((dayObj) => {
        const isOpened = openedSet.has(dayObj.day);
        const isMystery = mysteryFuture && !isOpened && dayObj.day > effectiveCurrentDay;
        const isAvailable =
          storeApi && typeof storeApi.isDayAvailableToOpen === 'function'
            ? storeApi.isDayAvailableToOpen(dayObj.day)
            : dayObj.day <= effectiveCurrentDay;

        let statusClass = 'summary-status-pill--pending';
        let statusLabel = 'Cerrada';
        if (isOpened) {
          statusClass = 'summary-status-pill--opened';
          statusLabel = 'YA ABIERTO';
        } else if (isMystery) {
          statusClass = 'summary-status-pill--pending';
          statusLabel = 'Bloqueada';
        } else if (dayObj.day === effectiveCurrentDay) {
          statusClass = 'summary-status-pill--ready';
          statusLabel = 'HOY';
        } else if (dayObj.day < effectiveCurrentDay || isAvailable) {
          statusClass = 'summary-status-pill--pending';
          statusLabel = 'Cerrada';
        }

        const isMinimalOpened = Boolean(isOpened && dayObj.hidePrize);
        const displayTitle = isOpened
          ? dayObj.title
          : isMystery
            ? 'Sorpresa bloqueada'
            : 'Sorpresa cerrada';
        const metaParts = [dayObj.dateLabel];
        if (!isMinimalOpened && isOpened && dayObj.valueTag) {
          metaParts.push(dayObj.valueTag);
        } else if (!isMinimalOpened && isOpened && dayObj.badge) {
          metaParts.push(dayObj.badge);
        }

        return `
          <li>
            <button
              type="button"
              class="summary-day-item${isOpened ? ' is-opened' : ''}"
              data-action="open-day"
              data-day="${dayObj.day}"
              aria-label="${
                isOpened
                  ? `Abrir detalle del Día ${dayObj.day}: ${escapeHtml(dayObj.title)}`
                  : `Abrir casilla cerrada del Día ${dayObj.day}`
              }"
            >
              <span class="summary-day-num">${dayObj.day}</span>
              <span class="summary-day-icon" aria-hidden="true">
                ${
                  isOpened
                    ? renderIllustration(dayObj.icon)
                    : isMystery
                      ? renderUiIcon('gift')
                      : renderIllustration('closedSurprise')
                }
              </span>
              <span class="summary-day-info">
                <span class="summary-day-title">${escapeHtml(displayTitle)}</span>
                <span class="summary-day-meta">${escapeHtml(metaParts.join(' · '))}</span>
              </span>
              <span class="summary-status-pill ${statusClass}">${escapeHtml(statusLabel)}</span>
            </button>
          </li>
        `;
      })
      .join('');

    return `
      <article class="category-block category-block--${escapeHtml(catId)}">
        <div class="category-block-head">
          <div>
            <h2 class="category-block-title">${escapeHtml(cat.label)}</h2>
            <p class="category-block-desc">${escapeHtml(cat.description)}</p>
          </div>
          <span class="category-progress-pill">${catOpened} / ${days.length}</span>
        </div>

        <ul class="summary-day-list">
          ${itemsHtml}
        </ul>
      </article>
    `;
  }).join('');

  return `
    <section
      id="panel-summary"
      class="tab-panel summary-view is-entering"
      role="tabpanel"
      aria-labelledby="tab-summary"
    >
      <div class="summary-stats-grid" aria-label="Resumen global de premios">
        <div class="stat-card">
          <div class="stat-card-top">
            <span>Progreso Total</span>
            ${renderUiIcon('calendar', 'stat-card-icon')}
          </div>
          <p class="stat-card-value">${openedCount} / ${totalDays}</p>
          <p class="stat-card-sub">${percent}% del calendario completado</p>
        </div>

        <div class="stat-card stat-card--gold">
          <div class="stat-card-top">
            <span>Tickets Dorados</span>
            ${renderUiIcon('ticket', 'stat-card-icon')}
          </div>
          <p class="stat-card-value">${ticketsOpened} / ${ticketsTotal}</p>
          <p class="stat-card-sub">Días 10, 16 y 22 + Sorteo VIP (18)</p>
        </div>

        <div class="stat-card stat-card--frost">
          <div class="stat-card-top">
            <span>Premios Fortnite</span>
            ${renderUiIcon('trophy', 'stat-card-icon')}
          </div>
          <p class="stat-card-value">1.800 V+</p>
          <p class="stat-card-sub">2× Gesto, Mochila, 2× 500V, 800V + Gafas Horus X</p>
        </div>

        <div class="stat-card stat-card--twitch">
          <div class="stat-card-top">
            <span>Comunidad Twitch</span>
            ${renderUiIcon('twitch', 'stat-card-icon')}
          </div>
          <p class="stat-card-value">${twitchDaysCount} eventos</p>
          <p class="stat-card-sub">Privadas Subs, Reyes VIP y Regalo Sub</p>
        </div>
      </div>

      <div class="summary-categories">
        ${categoriesHtml}
      </div>
    </section>
  `;
}
