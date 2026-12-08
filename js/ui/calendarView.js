/**
 * Vista principal del Calendario de Adviento:
 * Toolbar con progreso, banner de moderador, filtros por categoría
 * y cuadrícula artesanal de las 24 casillas (6×4 en escritorio).
 */

import { CALENDAR_DAYS, CHANNEL_INFO, TWITCH_PARTICIPATION_INFO } from '../../data/calendarData.js';
import { renderIllustration, renderUiIcon } from '../../data/illustrations.js';

const FILTER_OPTIONS = Object.freeze([
  { id: 'all', label: 'Todos' }
]);

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const CARD_SNOW_CAP_SVG = `<svg class="card-snow-svg" viewBox="0 0 240 24" preserveAspectRatio="none" aria-hidden="true">
  <path
    d="M0,0 L240,0 L240,12 C220,21 198,9 172,15 C146,21 128,8 102,16 C76,23 56,9 32,15 C18,18 8,16 0,12 Z"
    fill="#f5faff"
  />
  <path
    d="M0,12 C8,16 18,18 32,15 C56,9 76,23 102,16 C128,8 146,21 172,15 C198,9 220,21 240,12 L240,15 C220,24 198,12 172,18 C146,24 128,11 102,19 C76,26 56,12 32,18 C18,21 8,19 0,15 Z"
    fill="#bdd7f2"
    opacity="0.7"
  />
</svg>`;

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

function renderCard(dayObj, index, { isOpened, isToday, isJustOpened, isMystery }) {
  const variantNum = ((dayObj.day - 1) % 4) + 1;
  const themeClass = isMystery ? 'is-mystery' : `theme-${dayObj.theme}`;
  const isSparkly = !isMystery && !isOpened && (dayObj.theme === 'gold' || dayObj.theme === 'finale');
  const isMinimalOpened = Boolean(isOpened && dayObj.hidePrize);
  const isLongTitle = isOpened && !isMinimalOpened && dayObj.title.length > 26;

  const classes = [
    'advent-card',
    themeClass,
    `card-variant-${variantNum}`,
    'is-entering',
    isOpened ? 'is-opened' : isMystery ? '' : 'is-closed',
    isMinimalOpened ? 'is-opened-minimal' : '',
    isToday ? 'is-today' : '',
    isJustOpened ? 'is-just-opened' : ''
  ]
    .filter(Boolean)
    .join(' ');

  const ariaLabel = isMinimalOpened
    ? `Día ${dayObj.day}, ${dayObj.dateLabel}: Ya abierto`
    : isOpened
      ? `Día ${dayObj.day}, ${dayObj.dateLabel}: ${dayObj.title}.${dayObj.winner ? ` El ganador ha sido ${dayObj.winner}.` : ''} Ya abierto`
      : isMystery
        ? `Día ${dayObj.day}, ${dayObj.dateLabel}: Sorpresa bloqueada`
        : `Día ${dayObj.day}, ${dayObj.dateLabel}: Casilla cerrada.${isToday ? ' Disponible hoy.' : ''} Pulsa para abrir`;

  const closedCtaText = isToday ? '¡Abre la de hoy!' : 'Pulsa para abrir';

  return `
    <div class="advent-card-slot">
      <div class="card-bow" aria-hidden="true">
        ${renderIllustration('redBow', 'card-bow-svg')}
      </div>

      <button
        type="button"
        class="${classes}"
        data-action="open-day"
        data-day="${dayObj.day}"
        style="--stagger-index: ${index};"
        aria-label="${escapeHtml(ariaLabel)}"
      >
        <div class="card-snow-cap" aria-hidden="true">
          ${CARD_SNOW_CAP_SVG}
        </div>
        <div class="card-ornament-layer" aria-hidden="true"></div>

        ${
          isSparkly
            ? `<div class="card-sparkles" aria-hidden="true">
                <span class="sparkle-dot sparkle-dot--1"></span>
                <span class="sparkle-dot sparkle-dot--2"></span>
                <span class="sparkle-dot sparkle-dot--3"></span>
              </div>`
            : ''
        }

        <div class="card-top">
          <span class="card-day-num">${dayObj.day}</span>
          <div class="card-top-badges">
            ${!isMinimalOpened && isToday ? '<span class="today-badge">Hoy</span>' : ''}
            ${
              isMinimalOpened
                ? ''
                : isOpened
                  ? `${dayObj.valueTag ? `<span class="card-value-pill">${escapeHtml(dayObj.valueTag)}</span>` : ''}`
                  : `<span class="card-badge card-badge--closed">${isMystery ? 'Bloqueada' : 'Cerrada'}</span>`
            }
          </div>
        </div>

        ${
          isMinimalOpened
            ? `<div class="opened-stamp-anchor opened-stamp-anchor--center">
                <span class="opened-stamp opened-stamp--solo">YA ABIERTO</span>
              </div>`
            : `<div class="card-artwork-wrap">
                ${
                  isOpened
                    ? `<div class="card-artwork">
                        ${renderIllustration(dayObj.icon, 'card-artwork-svg')}
                      </div>`
                    : isMystery
                      ? `<div class="card-artwork mystery-emblem" aria-hidden="true">
                          <span>?</span>
                          <span class="mystery-emblem-icon">${renderUiIcon('gift')}</span>
                        </div>`
                      : `<div class="card-artwork card-artwork--closed">
                          ${renderIllustration('closedSurprise', 'card-artwork-svg')}
                        </div>`
                }
              </div>

              <div class="card-footer">
                ${
                  isOpened
                    ? `<span class="card-title${isLongTitle ? ' card-title--long' : ''}">${escapeHtml(dayObj.title)}</span>
                       ${
                         dayObj.winner
                           ? `<span class="card-winner">
                                ${renderUiIcon('trophy', 'card-winner-icon')}
                                <span>El ganador ha sido <strong>${escapeHtml(dayObj.winner)}</strong></span>
                              </span>`
                           : ''
                       }`
                    : isMystery
                      ? `<span class="card-title">Sorpresa bloqueada</span>
                         <span class="card-subtitle-mystery">Modo misterio activo</span>`
                      : `<span class="card-title">Sorpresa cerrada</span>
                         <span class="card-closed-cta">${escapeHtml(closedCtaText)}</span>`
                }
              </div>

              ${
                isOpened
                  ? `<div class="opened-stamp-anchor" aria-hidden="true">
                      <span class="opened-stamp">YA ABIERTO</span>
                    </div>`
                  : ''
              }`
        }
      </button>
    </div>
  `;
}

/**
 * Renderiza la pestaña principal del Calendario con toolbar y 24 casillas.
 * @param {object} state
 * @param {object} stats
 * @param {object} [storeApi]
 * @returns {string}
 */
export function renderCalendarView(state = {}, stats = {}, storeApi = null) {
  const openedSet = getActiveOpenedSet(state, storeApi);
  const effectiveCurrentDay = getEffectiveCurrentDay(state, stats, storeApi);
  const activeFilter = state.categoryFilter || 'all';
  const openedCount = Number(stats.openedCount ?? openedSet.size);
  const totalDays = Number(stats.totalDays ?? CALENDAR_DAYS.length);
  const percent = Number(stats.percent ?? Math.round((openedCount / totalDays) * 100));
  const modEnabled = Boolean(state.mod?.enabled);
  const mysteryFuture = Boolean(modEnabled && state.mod?.mysteryFuture);

  const visibleDays =
    activeFilter === 'all'
      ? CALENDAR_DAYS
      : CALENDAR_DAYS.filter((entry) => entry.category === activeFilter);

  const filterButtonsHtml = FILTER_OPTIONS.map((opt) => {
    const isActive = opt.id === activeFilter;
    const count =
      opt.id === 'all'
        ? CALENDAR_DAYS.length
        : Number(stats.byCategory?.[opt.id]?.total ?? CALENDAR_DAYS.filter((d) => d.category === opt.id).length);

    return `
      <button
        type="button"
        class="filter-pill${isActive ? ' is-active' : ''}"
        data-action="filter-category"
        data-category="${escapeHtml(opt.id)}"
        aria-pressed="${isActive ? 'true' : 'false'}"
      >
        <span class="filter-dot filter-dot--${escapeHtml(opt.id)}" aria-hidden="true"></span>
        <span>${escapeHtml(opt.label)}</span>
        <span class="filter-count">(${count})</span>
      </button>
    `;
  }).join('');

  const modBannerHtml = modEnabled
    ? `
      <div class="mod-active-banner" role="status">
        <div class="mod-banner-info">
          <span class="mod-banner-pill">Sandbox Moderador</span>
          <span>
            Simulando <strong>${effectiveCurrentDay} de diciembre</strong> ·
            ${state.mod?.unlockAll ? 'Todas las casillas desbloqueadas' : 'Solo días hasta fecha simulada'}
            ${mysteryFuture ? ' · Modo misterio activo' : ''}
          </span>
        </div>
        <button type="button" class="mod-banner-btn" data-action="toggle-mod">
          ${renderUiIcon('sliders', 'wood-control-icon')}
          <span>Configurar</span>
        </button>
      </div>
    `
    : '';

  const cardsHtml =
    visibleDays.length > 0
      ? visibleDays
          .map((dayObj, idx) => {
            const isOpened =
              storeApi && typeof storeApi.isDayOpened === 'function'
                ? storeApi.isDayOpened(dayObj.day)
                : openedSet.has(dayObj.day);
            const isToday = dayObj.day === effectiveCurrentDay;
            const isJustOpened = state.justOpenedDay === dayObj.day;
            const isMystery = mysteryFuture && !isOpened && dayObj.day > effectiveCurrentDay;

            return renderCard(dayObj, idx, { isOpened, isToday, isJustOpened, isMystery });
          })
          .join('')
      : `<div class="calendar-empty">No hay casillas en esta categoría.</div>`;

  const creatorCode = CHANNEL_INFO.creatorCode || 'ARIXU';
  const twitchChannel = TWITCH_PARTICIPATION_INFO.channelName || CHANNEL_INFO.name;
  const twitchPerksHtml = (TWITCH_PARTICIPATION_INFO.perks || [])
    .map(
      (perk) => `
        <span class="twitch-follow-perk">
          ${renderUiIcon(perk.icon, 'twitch-follow-perk-icon')}
          <span>${escapeHtml(perk.label)}</span>
        </span>
      `
    )
    .join('');

  return `
    <section
      id="panel-calendar"
      class="tab-panel is-entering"
      role="tabpanel"
      aria-labelledby="tab-calendar"
    >
      <aside class="creator-code-banner" aria-label="Código de creador ${escapeHtml(creatorCode)} en la tienda">
        <div class="creator-code-garland" aria-hidden="true"></div>
        <span class="creator-code-ornament creator-code-ornament--left" aria-hidden="true">
          ${renderIllustration('candyCane', 'creator-code-ornament-svg')}
        </span>
        <span class="creator-code-ornament creator-code-ornament--right" aria-hidden="true">
          ${renderIllustration('mistletoe', 'creator-code-ornament-svg')}
        </span>

        <div class="creator-code-content">
          <div class="creator-code-art" aria-hidden="true">
            ${renderIllustration('redGoldBauble', 'creator-code-bauble-svg')}
          </div>

          <div class="creator-code-copy">
            <span class="creator-code-kicker">
              ${renderUiIcon('sparkles', 'creator-code-kicker-icon')}
              <span>Tienda de Fortnite · Código de Creador</span>
            </span>
            <p class="creator-code-headline">
              Apoya el canal usando el código
              <strong class="creator-code-tag">${escapeHtml(creatorCode)}</strong>
              en la tienda
            </p>
            <p class="creator-code-note">
              ¡Gracias por apoyar a ${escapeHtml(CHANNEL_INFO.name)} estas Navidades!
            </p>
          </div>
        </div>

        <button
          type="button"
          class="creator-code-copy-btn"
          data-action="copy-creator-code"
          aria-label="Copiar código ${escapeHtml(creatorCode)} para la tienda"
        >
          ${renderUiIcon('copy')}
          <span data-copy-label>Copiar ${escapeHtml(creatorCode)}</span>
        </button>
      </aside>

      <aside
        class="twitch-follow-banner"
        aria-label="Requisito de seguidor de más de 1 día en Twitch ${escapeHtml(twitchChannel)}"
      >
        <div class="twitch-follow-garland" aria-hidden="true"></div>

        <div class="twitch-follow-content">
          <div class="twitch-follow-art" aria-hidden="true">
            ${renderUiIcon('twitch', 'twitch-follow-art-icon')}
          </div>

          <div class="twitch-follow-copy">
            <span class="twitch-follow-kicker">
              ${renderUiIcon('sparkles', 'twitch-follow-kicker-icon')}
              <span>${escapeHtml(TWITCH_PARTICIPATION_INFO.kicker)}</span>
            </span>
            <p class="twitch-follow-headline">
              <span>${escapeHtml(TWITCH_PARTICIPATION_INFO.headlineLead)}</span>
              <strong class="twitch-follow-channel-tag">${escapeHtml(twitchChannel)}</strong>
            </p>
            <p class="twitch-follow-note">
              ${escapeHtml(TWITCH_PARTICIPATION_INFO.note)}
            </p>
            ${twitchPerksHtml ? `<div class="twitch-follow-perks">${twitchPerksHtml}</div>` : ''}
          </div>
        </div>

        <a
          class="twitch-follow-cta"
          href="${escapeHtml(CHANNEL_INFO.twitchUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="${escapeHtml(TWITCH_PARTICIPATION_INFO.ctaLabel)} (se abre en una nueva pestaña)"
        >
          ${renderUiIcon('twitch')}
          <span>${escapeHtml(TWITCH_PARTICIPATION_INFO.ctaLabel)}</span>
          ${renderUiIcon('external')}
        </a>
      </aside>

      <div class="calendar-toolbar">
        <div class="toolbar-top-row">
          <div class="progress-block">
            <div class="progress-header">
              <span class="progress-label">
                ${renderUiIcon('sparkles', 'progress-label-icon')}
                <span>Progreso del Adviento Navideño</span>
              </span>
              <span class="progress-numbers">${openedCount} / ${totalDays} (${percent}%)</span>
            </div>
            <div
              class="progress-track"
              role="progressbar"
              aria-label="Progreso del calendario de adviento"
              aria-valuemin="0"
              aria-valuemax="${totalDays}"
              aria-valuenow="${openedCount}"
            >
              <div class="progress-fill" style="width: ${Math.min(100, Math.max(0, percent))}%;"></div>
            </div>
          </div>
        </div>

        ${modBannerHtml}

        <div class="filter-row" role="group" aria-label="Filtrar casillas por categoría">
          ${filterButtonsHtml}
        </div>
      </div>

      <div class="advent-grid" aria-label="Cuadrícula de 24 días de Adviento">
        ${cardsHtml}
      </div>
    </section>
  `;
}
