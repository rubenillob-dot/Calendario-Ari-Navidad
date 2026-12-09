/**
 * Vista Ticket Dorado y Reglas:
 * Tarjeta coleccionable foil dorado (.golden-pass-card), estado interactivo
 * de los 3 Tickets Dorados (10, 16, 22), destacados VIP (18) y Gran Final (24),
 * reglas transparentes del evento y acceso directo al canal de Twitch.
 */

import {
  CALENDAR_DAYS,
  CHANNEL_INFO,
  EVENT_RULES,
  TICKET_DORADO_INFO
} from '../../data/calendarData.js';
import { renderIllustration, renderUiIcon } from '../../data/illustrations.js';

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

/**
 * Renderiza la pestaña Ticket Dorado y Reglas.
 * @param {object} state
 * @param {object} stats
 * @param {object} [storeApi]
 * @returns {string}
 */
export function renderRulesView(state = {}, stats = {}, storeApi = null) {
  const openedSet = getActiveOpenedSet(state, storeApi);
  const ticketsOpened = Number(stats.ticketsOpened ?? 0);
  const ticketsTotal = Number(stats.ticketsTotal ?? TICKET_DORADO_INFO.totalTickets);

  const dayMap = new Map(CALENDAR_DAYS.map((d) => [d.day, d]));

  const ticketSlotsHtml = TICKET_DORADO_INFO.ticketDays
    .map((dayNum, index) => {
      const dayObj = dayMap.get(dayNum);
      const isOpened = openedSet.has(dayNum);
      const statusText = isOpened
        ? 'YA ABIERTO · Ticket desvelado'
        : 'Casilla cerrada · Pulsa para abrir';

      return `
        <button
          type="button"
          class="ticket-slot-btn${isOpened ? ' is-opened' : ' is-closed'}"
          data-action="open-day"
          data-day="${dayNum}"
          aria-label="${
            isOpened
              ? `Ver detalles del Ticket Dorado ${index + 1}, Día ${dayNum}`
              : `Abrir Ticket Dorado ${index + 1} (cerrado), Día ${dayNum}`
          }"
        >
          <span class="ticket-slot-icon" aria-hidden="true">
            ${renderIllustration(isOpened ? 'goldenTicket' : 'closedSurprise')}
          </span>
          <span class="ticket-slot-body">
            <span class="ticket-slot-top">
              <span class="ticket-slot-day">Día ${dayNum} · ${escapeHtml(dayObj?.dateLabel || '')}</span>
              <span class="ticket-slot-pill ${isOpened ? 'ticket-slot-pill--opened' : 'ticket-slot-pill--closed'}">
                ${isOpened ? 'Abierto' : 'Cerrado'}
              </span>
            </span>
            <span class="ticket-slot-title">Ticket Dorado #${index + 1}</span>
            <span class="ticket-slot-status">${escapeHtml(statusText)}</span>
          </span>
        </button>
      `;
    })
    .join('');

  const vipDay = dayMap.get(TICKET_DORADO_INFO.vipDay);
  const finaleDay = dayMap.get(TICKET_DORADO_INFO.finaleDay);
  const vipOpened = openedSet.has(TICKET_DORADO_INFO.vipDay);
  const finaleOpened = openedSet.has(TICKET_DORADO_INFO.finaleDay);

  const rulesHtml = EVENT_RULES.map(
    (rule) => `
      <li class="rule-item">
        <span class="rule-icon-wrap" aria-hidden="true">
          ${renderUiIcon(rule.icon)}
        </span>
        <div>
          <h3 class="rule-title">${escapeHtml(rule.title)}</h3>
          <p class="rule-text">${escapeHtml(rule.text)}</p>
        </div>
      </li>
    `
  ).join('');

  return `
    <section
      id="panel-rules"
      class="tab-panel rules-view is-entering"
      role="tabpanel"
      aria-labelledby="tab-rules"
    >
      <article class="golden-pass-card is-entering" style="--stagger-index: 0;">
        <div class="card-sparkles" aria-hidden="true">
          <span class="sparkle-dot sparkle-dot--1"></span>
          <span class="sparkle-dot sparkle-dot--2"></span>
          <span class="sparkle-dot sparkle-dot--3"></span>
        </div>

        <div class="golden-pass-inner">
          <div class="golden-pass-art card-artwork" aria-hidden="true">
            ${renderIllustration(ticketsOpened > 0 ? 'goldenTicket' : 'closedSurprise')}
          </div>

          <div class="golden-pass-copy">
            <span class="golden-pass-kicker">
              ${renderUiIcon('sparkles', 'wood-eyebrow-icon')}
              <span>${ticketsOpened > 0 ? 'Pase Especial de Coleccionista' : 'Tickets Cerrados · Por Descubrir'}</span>
            </span>
            <h2 class="golden-pass-title">${escapeHtml(TICKET_DORADO_INFO.title)}</h2>
            <p class="golden-pass-summary">${escapeHtml(TICKET_DORADO_INFO.summary)}</p>
          </div>

          <div class="golden-pass-counter" aria-label="${ticketsOpened} de ${ticketsTotal} Tickets Dorados revelados">
            <span class="golden-pass-counter-num">${ticketsOpened} / ${ticketsTotal}</span>
            <span class="golden-pass-counter-label">Tickets abiertos</span>
          </div>
        </div>
      </article>

      <div class="tickets-grid" aria-label="Estado de los 3 Tickets Dorados">
        ${ticketSlotsHtml}
      </div>

      <div class="spotlight-grid" aria-label="Eventos estrella del calendario">
        <button
          type="button"
          class="spotlight-card spotlight-card--vip${vipOpened ? ' is-opened' : ' is-closed'}"
          data-action="open-day"
          data-day="${TICKET_DORADO_INFO.vipDay}"
        >
          <span class="spotlight-art" aria-hidden="true">
            ${renderIllustration(vipOpened ? 'goldenCrown' : 'closedSurprise')}
          </span>
          <span class="spotlight-content">
            <span class="spotlight-tag">Día ${TICKET_DORADO_INFO.vipDay} · ${vipOpened ? 'YA ABIERTO' : 'CERRADA'}</span>
            <span class="spotlight-title">${escapeHtml(vipOpened ? vipDay?.title || 'SORTEO VIP' : 'Sorpresa cerrada')}</span>
            <span class="spotlight-desc">${escapeHtml(
              vipOpened
                ? vipDay?.description || ''
                : 'Casilla cerrada. Pulsa para abrir y desvelar esta jornada especial.'
            )}</span>
          </span>
        </button>

        <button
          type="button"
          class="spotlight-card spotlight-card--finale${finaleOpened ? ' is-opened' : ' is-closed'}"
          data-action="open-day"
          data-day="${TICKET_DORADO_INFO.finaleDay}"
        >
          <span class="spotlight-art" aria-hidden="true">
            ${renderIllustration(finaleOpened ? finaleDay?.icon || 'horusXGlasses' : 'closedSurprise')}
          </span>
          <span class="spotlight-content">
            <span class="spotlight-tag">Día ${TICKET_DORADO_INFO.finaleDay} · ${finaleOpened ? 'YA ABIERTO' : 'CERRADA'}</span>
            <span class="spotlight-title">${escapeHtml(finaleOpened ? finaleDay?.title || 'SORTEO Gafas Horus X' : 'Sorpresa cerrada')}</span>
            <span class="spotlight-desc">${escapeHtml(
              finaleOpened
                ? finaleDay?.description || ''
                : 'Casilla cerrada. Pulsa para abrir y descubrir el gran cierre del calendario.'
            )}</span>
          </span>
        </button>
      </div>

      <article class="rules-card">
        <div class="rules-card-head">
          <h2 class="rules-card-title">Reglas Oficiales y Transparencia del Adviento</h2>
        </div>
        <ul class="rules-list">
          ${rulesHtml}
        </ul>
      </article>

      <div class="rules-cta-bar">
        <div>
          <h3 class="rules-cta-title">¿Listo para participar en directo con ImArixu?</h3>
          <p class="rules-cta-sub">
            Sigue el canal en Twitch, activa la campanita y ten a Ari agregada en Epic Games con 48h de antelación.
          </p>
        </div>

        <a
          class="btn-twitch-primary"
          href="${escapeHtml(CHANNEL_INFO.twitchUrl)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ${renderUiIcon('twitch')}
          <span>Ir a twitch.tv/imarixu</span>
          ${renderUiIcon('external')}
        </a>
      </div>
    </section>
  `;
}
