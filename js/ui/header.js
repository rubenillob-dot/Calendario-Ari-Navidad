/**
 * Cabecera principal: Cartel de madera rústica con nieve, gorro navideño,
 * muérdago y barra de progreso/controles del Calendario de Adviento de ImArixu.
 */

import { CHANNEL_INFO } from '../../data/calendarData.js';
import { renderIllustration, renderUiIcon } from '../../data/illustrations.js';

const FX_LABELS = {
  full: 'Completo',
  soft: 'Suave',
  off: 'Apagado'
};

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const WOOD_SNOW_SVG = `<svg class="wood-snow-svg" viewBox="0 0 1120 36" preserveAspectRatio="none" aria-hidden="true">
  <defs>
    <linearGradient id="wood-snow-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="68%" stop-color="#eaf4ff" />
      <stop offset="100%" stop-color="#b9d6f2" />
    </linearGradient>
  </defs>
  <path
    d="M0,18 C0,6 14,0 32,0 L1088,0 C1106,0 1120,6 1120,18 L1120,24 C1094,34 1064,16 1024,22 C982,28 954,35 908,21 C862,8 824,33 770,22 C718,12 686,34 636,24 C584,14 552,32 500,20 C446,9 412,34 358,23 C304,12 268,35 216,22 C164,9 124,33 76,22 C44,15 18,30 0,24 Z"
    fill="url(#wood-snow-grad)"
  />
</svg>`;

/**
 * Renderiza el cartel navideño de madera y su barra integrada de controles.
 * @param {object} state
 * @param {object} stats
 * @returns {string}
 */
export function renderHeader(state = {}, stats = {}) {
  const openedCount = Number(stats.openedCount ?? 0);
  const totalDays = Number(stats.totalDays ?? 24);
  const percent = Number(stats.percent ?? 0);
  const fxMode = state.fxMode && FX_LABELS[state.fxMode] ? state.fxMode : 'full';
  const fxLabel = FX_LABELS[fxMode];
  const soundEnabled = state.soundEnabled !== false;
  const modEnabled = Boolean(state.mod?.enabled);
  const modActive = Boolean(state.mod?.enabled || state.mod?.drawerOpen);

  return `
    <header class="site-header">
      <div class="wood-header">
        <div class="wood-header-frame" aria-hidden="true"></div>
        <span class="wood-rivet wood-rivet--tl" aria-hidden="true"></span>
        <span class="wood-rivet wood-rivet--tr" aria-hidden="true"></span>
        <span class="wood-rivet wood-rivet--bl" aria-hidden="true"></span>
        <span class="wood-rivet wood-rivet--br" aria-hidden="true"></span>

        <div class="wood-snow-cap" aria-hidden="true">
          ${WOOD_SNOW_SVG}
        </div>

        <div class="wood-ornament wood-ornament--hat" aria-hidden="true">
          ${renderIllustration('headerSantaHat')}
        </div>
        <div class="wood-ornament wood-ornament--mistletoe" aria-hidden="true">
          ${renderIllustration('mistletoe')}
        </div>

        <div class="wood-header-inner">
          <div class="wood-eyebrow">
            ${renderUiIcon('sparkles', 'wood-eyebrow-icon')}
            <span>Edición Especial Navidad · ${escapeHtml(CHANNEL_INFO.name)}</span>
          </div>

          <h1 class="wood-title">${escapeHtml(CHANNEL_INFO.headline)}</h1>
          <p class="wood-subtitle">${escapeHtml(CHANNEL_INFO.subheadline)}</p>

          <div class="wood-utility-bar">
            <div class="wood-utility-group">
              <a
                class="wood-twitch-cta"
                href="${escapeHtml(CHANNEL_INFO.twitchUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir canal oficial de ${escapeHtml(CHANNEL_INFO.name)} en Twitch"
              >
                ${renderUiIcon('twitch', 'wood-twitch-icon')}
                <span>${escapeHtml(CHANNEL_INFO.name)}</span>
                <span class="wood-twitch-handle">twitch.tv/imarixu</span>
              </a>

              <div class="wood-progress-pill" aria-label="Progreso del calendario: ${openedCount} de ${totalDays} días abiertos">
                <span class="wood-progress-dot" aria-hidden="true"></span>
                <span><strong>${openedCount} / ${totalDays}</strong> abiertos</span>
                <span class="wood-progress-percent">${percent}%</span>
              </div>
            </div>

            <div class="wood-utility-group">
              <button
                type="button"
                class="wood-control-btn"
                data-action="toggle-sound"
                aria-pressed="${soundEnabled ? 'true' : 'false'}"
                aria-label="${soundEnabled ? 'Silenciar sonidos navideños al abrir regalos' : 'Activar sonidos navideños al abrir regalos'}"
                title="${soundEnabled ? 'Sonido navideño activado (clic para silenciar)' : 'Sonido navideño silenciado (clic para activar)'}"
              >
                ${renderUiIcon(soundEnabled ? 'volumeOn' : 'volumeOff', 'wood-control-icon')}
                <span>Sonido: ${soundEnabled ? 'ON' : 'OFF'}</span>
              </button>

              <button
                type="button"
                class="wood-control-btn"
                data-action="cycle-fx"
                aria-label="Cambiar nivel de efectos visuales. Actual: ${escapeHtml(fxLabel)}"
                title="Cambiar efectos visuales (Completo / Suave / Apagado)"
              >
                ${renderUiIcon('snow', 'wood-control-icon')}
                <span>FX: ${escapeHtml(fxLabel)}</span>
              </button>

              <button
                type="button"
                class="wood-control-btn${modActive ? ' is-active' : ''}"
                data-action="toggle-mod"
                aria-expanded="${state.mod?.drawerOpen ? 'true' : 'false'}"
                aria-label="Abrir panel de Modo Moderador"
                title="Herramientas de prueba y presentación en directo"
              >
                ${renderUiIcon('sliders', 'wood-control-icon')}
                <span>Moderador</span>
                ${modEnabled ? '<span class="mod-live-dot" aria-hidden="true"></span>' : ''}
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  `;
}
