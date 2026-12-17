/**
 * Modal de apertura e inspección de cada día del Calendario de Adviento.
 * Incluye cabecera tematizada, escenario de ilustración con data-burst-origin,
 * sello rojo "YA ABIERTO", bloque de anuncio copiable y barra de navegación
 * para el Modo Moderador.
 */

import { CATEGORIES, CHANNEL_INFO } from '../../data/calendarData.js';
import { renderIllustration, renderUiIcon } from '../../data/illustrations.js';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const MODAL_SNOW_SVG = `<svg class="modal-snow-svg" viewBox="0 0 580 28" preserveAspectRatio="none" aria-hidden="true">
  <path
    d="M0,14 C0,5 12,0 28,0 L552,0 C568,0 580,5 580,14 L580,18 C554,27 528,11 492,18 C456,25 432,11 394,19 C356,27 328,12 290,18 C252,24 222,10 184,18 C146,26 116,12 78,19 C44,25 22,14 0,18 Z"
    fill="#f5faff"
  />
  <path
    d="M0,18 C22,14 44,25 78,19 C116,12 146,26 184,18 C222,10 252,24 290,18 C328,12 356,27 394,19 C432,11 456,25 492,18 C528,11 554,27 580,18 L580,21 C554,28 528,14 492,21 C456,28 432,14 394,22 C356,28 328,15 290,21 C252,27 222,13 184,21 C146,28 116,15 78,22 C44,28 22,17 0,21 Z"
    fill="#b7d3f2"
    opacity="0.72"
  />
</svg>`;

function resolveModalTheme(dayObj, { isOpened, mysteryHidden }) {
  if (mysteryHidden) return 'mystery';
  if (isOpened) return 'opened';
  if (dayObj.theme === 'opened-gold') return 'gold';
  return dayObj.theme || 'setup';
}

/**
 * Renderiza el HTML completo del modal de un día.
 * @param {object} dayObj
 * @param {{
 *   isOpened?: boolean,
 *   canToggle?: boolean,
 *   isJustOpened?: boolean,
 *   modEnabled?: boolean,
 *   mysteryHidden?: boolean
 * }} [options]
 * @returns {string}
 */
export function renderDayModal(
  dayObj,
  {
    isOpened = false,
    canToggle = false,
    isJustOpened = false,
    modEnabled = false,
    mysteryHidden = false
  } = {}
) {
  if (!dayObj) return '';

  const themeKey = resolveModalTheme(dayObj, { isOpened, mysteryHidden });
  const isMinimalOpened = Boolean(isOpened && dayObj.hidePrize && !mysteryHidden);
  const isDirectReveal = Boolean(dayObj.day >= 18 && !mysteryHidden && !isMinimalOpened);
  const category = CATEGORIES[dayObj.category] || { label: 'Sorpresa Navideña' };
  const conditions = Array.isArray(dayObj.howToParticipate) ? dayObj.howToParticipate : [];
  const prevDay = Math.max(1, dayObj.day - 1);
  const nextDay = Math.min(24, dayObj.day + 1);

  const toggleBtnHtml = canToggle
    ? `
      <button
        type="button"
        class="btn-modal-toggle${isOpened ? ' is-opened' : ''}"
        data-action="toggle-day-open"
        data-day="${dayObj.day}"
      >
        ${renderUiIcon(isOpened ? 'rotate' : 'sparkles')}
        <span>${isOpened ? 'Cerrar casilla' : 'Abrir esta casilla'}</span>
      </button>
    `
    : '';

  const bodyContentHtml = mysteryHidden
    ? `
      <div class="modal-mystery-note" id="modal-day-desc">
        <strong>Modo Misterio del Moderador activado.</strong><br />
        El contenido del Día ${dayObj.day} permanecerá oculto en pantalla hasta que abras la casilla en directo
        o desactives el modo misterio desde el panel de moderación.
      </div>
    `
    : isMinimalOpened
      ? `
      <p class="modal-description modal-description--minimal" id="modal-day-desc">
        Esta casilla ya ha sido abierta.
      </p>
    `
      : isDirectReveal
        ? `
      ${
        isOpened && dayObj.winner
          ? `
            <div class="modal-winner-banner" role="status">
              <span class="modal-winner-icon" aria-hidden="true">${renderUiIcon('trophy')}</span>
              <div class="modal-winner-copy">
                <span class="modal-winner-label">Ganador del sorteo</span>
                <p class="modal-winner-text">El ganador ha sido <strong>${escapeHtml(dayObj.winner)}</strong></p>
              </div>
            </div>
          `
          : ''
      }

      ${
        conditions.length > 0
          ? `
            <div class="modal-section" id="modal-day-desc">
              <h3 class="modal-section-title">
                ${renderUiIcon('info')}
                <span>Cómo participar</span>
              </h3>
              <ul class="modal-conditions">
                ${conditions
                  .map(
                    (step) => `
                      <li class="modal-condition-item">
                        <span class="modal-condition-bullet" aria-hidden="true">
                          ${renderUiIcon('check')}
                        </span>
                        <span>${escapeHtml(step)}</span>
                      </li>
                    `
                  )
                  .join('')}
              </ul>
            </div>
          `
          : ''
      }
    `
        : `
      ${
        isOpened && dayObj.winner
          ? `
            <div class="modal-winner-banner" role="status">
              <span class="modal-winner-icon" aria-hidden="true">${renderUiIcon('trophy')}</span>
              <div class="modal-winner-copy">
                <span class="modal-winner-label">Ganador del sorteo</span>
                <p class="modal-winner-text">El ganador ha sido <strong>${escapeHtml(dayObj.winner)}</strong></p>
              </div>
            </div>
          `
          : ''
      }

      <p class="modal-description" id="modal-day-desc">${escapeHtml(dayObj.description)}</p>

      ${
        conditions.length > 0
          ? `
            <div class="modal-section">
              <h3 class="modal-section-title">
                ${renderUiIcon('info')}
                <span>Cómo participar y condiciones rápidas</span>
              </h3>
              <ul class="modal-conditions">
                ${conditions
                  .map(
                    (step) => `
                      <li class="modal-condition-item">
                        <span class="modal-condition-bullet" aria-hidden="true">
                          ${renderUiIcon('check')}
                        </span>
                        <span>${escapeHtml(step)}</span>
                      </li>
                    `
                  )
                  .join('')}
              </ul>
            </div>
          `
          : ''
      }

      <div class="modal-section modal-announcement-box">
        <h3 class="modal-section-title">
          ${renderUiIcon('sparkles')}
          <span>Anuncio listo para Twitch / Discord</span>
        </h3>
        <p class="modal-announcement-text">${escapeHtml(dayObj.announcement)}</p>
        <button
          type="button"
          class="btn-copy"
          data-action="copy-announcement"
          data-day="${dayObj.day}"
        >
          ${renderUiIcon('copy')}
          <span data-copy-label>Copiar anuncio para chat / Discord</span>
        </button>
      </div>
    `;

  const actionsHtml = isDirectReveal
    ? modEnabled && toggleBtnHtml
      ? `<div class="modal-actions">${toggleBtnHtml}</div>`
      : ''
    : `
      <div class="modal-actions">
        ${toggleBtnHtml}
        <a
          class="btn-modal-twitch"
          href="${escapeHtml(CHANNEL_INFO.twitchUrl)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ${renderUiIcon('twitch')}
          <span>Ver directo en Twitch</span>
          ${renderUiIcon('external')}
        </a>
      </div>
    `;

  const modBarHtml = modEnabled
    ? `
      <div class="modal-mod-bar" aria-label="Navegación rápida de moderador">
        <button
          type="button"
          class="modal-mod-nav"
          data-action="mod-nav-day"
          data-dir="-1"
          data-day="${prevDay}"
          ${dayObj.day <= 1 ? 'disabled' : ''}
        >
          ${renderUiIcon('chevronLeft')}
          <span>Anterior</span>
        </button>

        <span class="modal-mod-label">Moderador · Día ${dayObj.day} de 24</span>

        <button
          type="button"
          class="modal-mod-nav"
          data-action="mod-nav-day"
          data-dir="1"
          data-day="${nextDay}"
          ${dayObj.day >= 24 ? 'disabled' : ''}
        >
          <span>Siguiente</span>
          ${renderUiIcon('chevronRight')}
        </button>
      </div>
    `
    : '';

  return `
    <div class="modal-backdrop is-open" data-modal-day="${dayObj.day}">
      <div class="modal-scrim" data-action="close-modal" aria-hidden="true"></div>

      <div
        class="modal-dialog is-open modal-theme-${escapeHtml(themeKey)}"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-day-title"
        aria-describedby="modal-day-desc"
        tabindex="-1"
      >
        <div class="modal-snow-cap" aria-hidden="true">
          ${MODAL_SNOW_SVG}
        </div>

        <div class="modal-scroll-wrap">
          <div class="modal-header">
            <div class="modal-header-top">
              <div class="modal-pills">
                <span class="modal-day-pill">Día ${dayObj.day} · ${escapeHtml(dayObj.dateLabel)}</span>
                ${!isMinimalOpened && !isDirectReveal ? `<span class="modal-cat-pill">${escapeHtml(category.label)}</span>` : ''}
                ${!mysteryHidden && !isMinimalOpened && dayObj.valueTag ? `<span class="modal-value-pill">${escapeHtml(dayObj.valueTag)}</span>` : ''}
              </div>

              <button
                type="button"
                class="modal-close-btn"
                data-action="close-modal"
                aria-label="Cerrar ventana del día ${dayObj.day}"
              >
                ${renderUiIcon('close')}
              </button>
            </div>

            ${
              isMinimalOpened
                ? `<div class="modal-stage modal-stage--minimal" data-burst-origin>
                    <h2 class="modal-stamp modal-stamp--solo${isJustOpened ? ' is-fresh-stamp' : ''}" id="modal-day-title">
                      YA ABIERTO
                    </h2>
                  </div>`
                : isDirectReveal
                  ? `<div class="modal-stage modal-stage--direct" data-burst-origin>
                      <h2 class="modal-title modal-title--lead" id="modal-day-title">
                        ${escapeHtml(dayObj.title)}
                      </h2>

                      <div class="modal-stage-halo">
                        <div class="modal-artwork">
                          ${renderIllustration(dayObj.icon, 'modal-artwork-svg')}
                        </div>

                        ${
                          isOpened
                            ? `<span class="modal-stamp${isJustOpened ? ' is-fresh-stamp' : ''}">YA ABIERTO</span>`
                            : ''
                        }
                      </div>
                    </div>`
                  : `<div class="modal-stage" data-burst-origin>
                      <div class="modal-stage-halo">
                        ${
                          mysteryHidden
                            ? `<div class="modal-artwork mystery-emblem" aria-hidden="true">
                                <span>?</span>
                                <span class="mystery-emblem-icon">${renderUiIcon('gift')}</span>
                              </div>`
                            : `<div class="modal-artwork">
                                ${renderIllustration(dayObj.icon, 'modal-artwork-svg')}
                              </div>`
                        }

                        ${
                          isOpened
                            ? `<span class="modal-stamp${isJustOpened ? ' is-fresh-stamp' : ''}">YA ABIERTO</span>`
                            : ''
                        }
                      </div>

                      <h2 class="modal-title" id="modal-day-title">
                        ${escapeHtml(mysteryHidden ? 'Sorpresa bloqueada' : dayObj.title)}
                      </h2>
                    </div>`
            }
          </div>

          <div class="modal-body${isDirectReveal ? ' modal-body--direct' : ''}">
            ${bodyContentHtml}

            ${actionsHtml}
          </div>

          ${modBarHtml}
        </div>
      </div>
    </div>
  `;
}
