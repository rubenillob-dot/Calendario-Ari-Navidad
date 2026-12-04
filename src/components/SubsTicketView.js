import { CHANNEL_INFO, SUBS_AND_TICKET_INFO } from '../data/calendarDays.js';
import { renderIcon } from '../data/icons.js';

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getFeatureDayStatusMeta(dayNum, state, storeApi) {
  const status =
    typeof storeApi?.getDayStatus === 'function' ? storeApi.getDayStatus(dayNum) : 'locked';
  const canOpen =
    typeof storeApi?.canOpenDay === 'function'
      ? storeApi.canOpenDay(dayNum)
      : status !== 'locked';
  const isModUnlock = status === 'locked' && canOpen && Boolean(state?.mod?.enabled);

  let label = `Se abre el ${dayNum} dic`;
  let icon = 'lock';

  if (status === 'opened') {
    label = 'Desbloqueado · Ver detalle';
    icon = 'check';
  } else if (status === 'today') {
    label = 'Disponible HOY · Abrir';
    icon = 'sparkles';
  } else if (status === 'available') {
    label = 'Disponible · Abrir casilla';
    icon = 'chevronRight';
  } else if (isModUnlock) {
    label = 'Preview Mod · Inspeccionar';
    icon = 'eye';
  }

  return { status, canOpen, isModUnlock, label, icon };
}

/**
 * Renderiza la pestaña Modo Subs y Ticket Dorado.
 * @param {object} state
 * @param {object} stats
 * @param {{ getDayStatus?: (day: number) => string, canOpenDay?: (day: number) => boolean }} [storeApi]
 * @returns {string}
 */
export function renderSubsTicketView(state = {}, stats = {}, storeApi) {
  const info = SUBS_AND_TICKET_INFO;
  const ticketUnlocked = Number(stats.ticketEntriesUnlocked ?? 0);
  const totalTickets = Number(stats.totalTicketEntries ?? info.totalTicketEntries ?? 5);

  const howHtml = info.howToParticipate
    .map(
      (step) => `
        <article class="how-card">
          <div class="how-card__icon" aria-hidden="true">
            ${renderIcon(step.icon)}
          </div>
          <div>
            <h3 class="how-card__title">${escapeHtml(step.title)}</h3>
            <p class="how-card__desc">${escapeHtml(step.description)}</p>
          </div>
        </article>
      `,
    )
    .join('');

  const ticketDaysHtml = info.ticketDays
    .map((item) => {
      const meta = getFeatureDayStatusMeta(item.day, state, storeApi);
      const pillText = item.entries > 1 ? `+${item.entries} Entradas · Especial` : `+${item.entries} Entrada`;

      return `
        <button
          type="button"
          class="feature-day-card accent-gold is-${escapeHtml(meta.status)}"
          data-action="open-day"
          data-day="${item.day}"
          ${meta.isModUnlock ? 'data-mod-unlock="true"' : ''}
          ${!meta.canOpen ? 'aria-disabled="true"' : ''}
        >
          <span class="feature-day-card__top">
            <span class="feature-day-card__date">${escapeHtml(item.dateLabel)}</span>
            <span class="feature-day-card__pill">${escapeHtml(pillText)}</span>
          </span>
          <span class="feature-day-card__title">${escapeHtml(item.label)}</span>
          <span class="feature-day-card__footer">
            <span>${escapeHtml(meta.label)}</span>
            ${renderIcon(meta.icon)}
          </span>
        </button>
      `;
    })
    .join('');

  const subsBenefitsHtml = info.subsBenefits
    .map(
      (benefit) => `
        <article class="subs-benefit-card">
          <div class="subs-benefit-card__icon" aria-hidden="true">
            ${renderIcon(benefit.icon)}
          </div>
          <h3 class="subs-benefit-card__title">${escapeHtml(benefit.title)}</h3>
          <p class="subs-benefit-card__desc">${escapeHtml(benefit.description)}</p>
        </article>
      `,
    )
    .join('');

  const subsDaysHtml = info.subsDays
    .map((item) => {
      const meta = getFeatureDayStatusMeta(item.day, state, storeApi);
      const pillText = item.isSpecial ? 'Especial Puente' : 'Modo Subs';

      return `
        <button
          type="button"
          class="feature-day-card accent-twitch is-${escapeHtml(meta.status)}"
          data-action="open-day"
          data-day="${item.day}"
          ${meta.isModUnlock ? 'data-mod-unlock="true"' : ''}
          ${!meta.canOpen ? 'aria-disabled="true"' : ''}
        >
          <span class="feature-day-card__top">
            <span class="feature-day-card__date">${escapeHtml(item.dateLabel)}</span>
            <span class="feature-day-card__pill">${escapeHtml(pillText)}</span>
          </span>
          <span class="feature-day-card__title">${escapeHtml(item.label)}</span>
          <span class="feature-day-card__footer">
            <span>${escapeHtml(meta.label)}</span>
            ${renderIcon(meta.icon)}
          </span>
        </button>
      `;
    })
    .join('');

  return `
    <section
      id="panel-subs"
      class="tab-panel is-active subs-view view-stack"
      role="tabpanel"
      aria-labelledby="tab-subs"
    >
      <div class="section-block">
        <article class="golden-ticket-card" aria-label="Tarjeta oficial del Sorteo del Ticket Dorado">
          <span class="ticket-notch ticket-notch--left" aria-hidden="true"></span>
          <span class="ticket-notch ticket-notch--right" aria-hidden="true"></span>

          <div class="ticket-hero-main">
            <span class="ticket-eyebrow">
              ${renderIcon('ticket')}
              <span>Edición Coleccionista · ImArixu</span>
            </span>

            <h2 class="ticket-headline">${escapeHtml(info.ticketHeadline)}</h2>
            <p class="ticket-subtitle">${escapeHtml(info.ticketSubtitle)}</p>
            <p class="ticket-explanation">${escapeHtml(info.ticketExplanation)}</p>

            <div class="ticket-draw-note">
              ${renderIcon('trophy')}
              <span>${escapeHtml(info.finalDrawNote)}</span>
            </div>
          </div>

          <div class="ticket-perforation" aria-hidden="true"></div>

          <div class="ticket-hero-stub">
            <span class="ticket-stub-label">Entradas desbloqueadas</span>
            <div class="ticket-stub-counter" aria-label="${ticketUnlocked} de ${totalTickets} participaciones desbloqueadas">
              <strong>${ticketUnlocked}</strong>
              <span>/${totalTickets}</span>
            </div>
            <p class="ticket-stub-caption">
              Participaciones del bote reveladas en el calendario
            </p>
            <span class="ticket-stub-serial">IMARIXU · DIC-24</span>
          </div>
        </article>

        <div class="how-grid">
          ${howHtml}
        </div>
      </div>

      <div class="section-block">
        <div class="section-head">
          <div>
            <span class="section-kicker">4 fechas doradas · 5 participaciones</span>
            <h2 class="section-title">Casillas del Ticket Dorado</h2>
            <p class="section-desc">
              Pulsa cualquier día disponible (o actívalo en Modo Preview) para inspeccionar su premio y condiciones.
            </p>
          </div>
        </div>

        <div class="feature-days-grid">
          ${ticketDaysHtml}
        </div>
      </div>

      <div class="section-block">
        <div class="subs-showcase">
          <div class="subs-showcase__header">
            <div>
              <span class="section-kicker">Comunidad Twitch</span>
              <h2 class="section-title">${escapeHtml(info.subsHeadline)}</h2>
              <p class="section-desc">${escapeHtml(info.subsDescription)}</p>
            </div>

            <a
              class="subs-twitch-cta"
              href="${escapeHtml(CHANNEL_INFO.twitchUrl)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              ${renderIcon('twitch')}
              <span>Apoyar o ver en Twitch</span>
              ${renderIcon('external')}
            </a>
          </div>

          <div class="subs-benefits-grid">
            ${subsBenefitsHtml}
          </div>

          <div class="feature-days-grid" aria-label="Días dedicados a Modo Subs">
            ${subsDaysHtml}
          </div>
        </div>
      </div>
    </section>
  `;
}
