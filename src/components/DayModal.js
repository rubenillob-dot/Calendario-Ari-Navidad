import { CHANNEL_INFO, PRIZE_CATEGORIES } from '../data/calendarDays.js';
import { renderIcon } from '../data/icons.js';

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getStatusLabel(status, isMod) {
  if (status === 'opened') {
    return isMod ? 'Abierta en sandbox' : 'Casilla abierta';
  }
  if (status === 'today') {
    return 'Casilla de hoy';
  }
  if (status === 'available') {
    return 'Disponible';
  }
  return isMod ? 'Vista previa (bloqueada en fecha real)' : 'Bloqueada';
}

/**
 * Renderiza el modal de apertura/detalle de un día del calendario.
 * @param {object} dayData
 * @param {'locked' | 'available' | 'today' | 'opened'} status
 * @param {object} state
 * @returns {string}
 */
export function renderDayModal(dayData, status = 'opened', state = {}) {
  if (!dayData) {
    return '';
  }

  const category = PRIZE_CATEGORIES[dayData.category] || PRIZE_CATEGORIES.fortnite;
  const accent = category.accent || 'gold';
  const isFresh = state.justOpenedDay === dayData.day;
  const isMod = Boolean(state.mod?.enabled);
  const sandboxOpened = Array.isArray(state.mod?.sandboxOpenedDays)
    ? state.mod.sandboxOpenedDays.includes(dayData.day)
    : status === 'opened';

  const prevDay = dayData.day > 1 ? dayData.day - 1 : 1;
  const nextDay = dayData.day < 24 ? dayData.day + 1 : 24;
  const hasPrev = dayData.day > 1;
  const hasNext = dayData.day < 24;

  const dialogClasses = [
    'modal-dialog',
    `accent-${accent}`,
    'is-open',
    isFresh ? 'is-fresh-open' : '',
    dayData.isSpecial ? 'is-special' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const conditionsHtml = (dayData.conditions || [])
    .map(
      (item) => `
        <li class="modal-conditions-item">
          <span class="modal-conditions-check" aria-hidden="true">${renderIcon('check')}</span>
          <span>${escapeHtml(item)}</span>
        </li>
      `,
    )
    .join('');

  const ticketBannerHtml =
    Number(dayData.ticketEntries) > 0
      ? `
        <div class="modal-ticket-banner">
          <span class="modal-ticket-banner__icon" aria-hidden="true">${renderIcon('ticket')}</span>
          <p class="modal-ticket-banner__text">
            <strong>+${dayData.ticketEntries} ${dayData.ticketEntries === 1 ? 'participación' : 'participaciones'} para el Ticket Dorado</strong>
            · Acumulable para el gran sorteo final de cierre del Adviento en directo.
          </p>
        </div>
      `
      : '';

  const modBarHtml = isMod
    ? `
      <div class="modal-mod-bar" aria-label="Controles de Modo Moderador">
        <button
          type="button"
          class="modal-mod-btn"
          data-action="mod-nav-day"
          data-day="${prevDay}"
          ${!hasPrev ? 'disabled' : ''}
        >
          ${renderIcon('chevronLeft')}
          <span>Anterior</span>
        </button>

        <button
          type="button"
          class="modal-mod-btn modal-mod-btn--toggle"
          data-action="mod-toggle-day"
          data-day="${dayData.day}"
        >
          ${renderIcon(sandboxOpened ? 'rotate' : 'check')}
          <span>${sandboxOpened ? 'Desmarcar en sandbox' : 'Marcar abierta en sandbox'}</span>
        </button>

        <button
          type="button"
          class="modal-mod-btn"
          data-action="mod-nav-day"
          data-day="${nextDay}"
          ${!hasNext ? 'disabled' : ''}
        >
          <span>Siguiente</span>
          ${renderIcon('chevronRight')}
        </button>
      </div>
    `
    : '';

  return `
    <div class="modal-backdrop is-open" role="presentation">
      <div class="modal-scrim" data-action="close-modal" aria-hidden="true"></div>

      <div
        class="${escapeHtml(dialogClasses)}"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-day-title"
        aria-describedby="modal-day-desc"
        tabindex="-1"
        data-day="${dayData.day}"
        data-accent="${escapeHtml(accent)}"
      >
        <div class="modal-header">
          <div class="modal-header-bar">
            <div class="modal-header-pills">
              <span class="modal-date-pill">Día ${dayData.day} · ${escapeHtml(dayData.dateLabel)}</span>
              <span class="modal-cat-pill">
                ${renderIcon(category.icon)}
                <span>${escapeHtml(category.label)}</span>
              </span>
              ${
                dayData.isSpecial && dayData.specialTag
                  ? `<span class="modal-special-pill">${escapeHtml(dayData.specialTag)}</span>`
                  : ''
              }
            </div>

            <button
              type="button"
              class="modal-close-btn"
              data-action="close-modal"
              aria-label="Cerrar ventana del día ${dayData.day}"
            >
              ${renderIcon('close')}
            </button>
          </div>

          <div class="modal-hero">
            <div class="modal-emblem unwrap-target" data-spark-origin aria-hidden="true">
              ${renderIcon(dayData.icon)}
            </div>
            <div class="modal-hero-copy">
              <h2 id="modal-day-title" class="modal-title">${escapeHtml(dayData.title)}</h2>
              <p class="modal-subtitle">${escapeHtml(dayData.subtitle)}</p>
            </div>
          </div>
        </div>

        <div class="modal-body modal-reward-details unwrap-content">
          <div class="modal-reward-meta">
            <span class="modal-tier-pill">${escapeHtml(dayData.tierLabel)}</span>
            <span class="modal-status-pill ${status === 'opened' ? 'is-opened' : ''}">
              ${status === 'opened' ? renderIcon('check') : ''}
              <span>${escapeHtml(getStatusLabel(status, isMod))}</span>
            </span>
          </div>

          ${ticketBannerHtml}

          <p id="modal-day-desc" class="modal-description">
            ${escapeHtml(dayData.description)}
          </p>

          ${
            dayData.streamerNote
              ? `
                <blockquote class="streamer-note">
                  <p class="streamer-note__quote">“${escapeHtml(dayData.streamerNote)}”</p>
                  <footer class="streamer-note__author">— ${escapeHtml(CHANNEL_INFO.displayName)}</footer>
                </blockquote>
              `
              : ''
          }

          <div class="modal-section-card">
            <h3 class="modal-section-title">
              ${renderIcon('shield')}
              <span>Condiciones rápidas</span>
            </h3>
            <ul class="modal-conditions-list">
              ${conditionsHtml}
            </ul>
          </div>

          <div class="modal-section-card">
            <div class="modal-announcement-head">
              <h3 class="modal-section-title">
                ${renderIcon('sparkles')}
                <span>Anuncio para Twitch / Discord</span>
              </h3>
              <button
                type="button"
                class="btn-copy"
                data-action="copy-announcement"
                data-day="${dayData.day}"
              >
                ${renderIcon('copy')}
                <span>Copiar anuncio</span>
              </button>
            </div>
            <p class="modal-announcement-preview">${escapeHtml(dayData.announcement)}</p>
          </div>

          <div class="modal-actions">
            <a
              class="modal-twitch-btn"
              href="${escapeHtml(CHANNEL_INFO.twitchUrl)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              ${renderIcon('twitch')}
              <span>Abrir directo de ImArixu en Twitch</span>
              ${renderIcon('external')}
            </a>

            <button type="button" class="modal-secondary-btn" data-action="close-modal">
              Cerrar
            </button>
          </div>
        </div>

        ${modBarHtml}
      </div>
    </div>
  `;
}
