import { CHANNEL_INFO } from '../data/calendarDays.js';
import { renderIcon } from '../data/icons.js';

const FX_LABELS = {
  full: 'FX: Completo',
  soft: 'FX: Suave',
  off: 'FX: Apagado',
};

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getDateStatusLabel(state, stats) {
  const isMod = Boolean(state?.mod?.enabled);
  const effectiveDay = Number(stats?.effectiveCurrentDay ?? 0);

  if (isMod) {
    return effectiveDay > 0 ? `Preview · ${effectiveDay} dic` : 'Preview · Pre-evento';
  }
  if (effectiveDay <= 0) {
    return 'Pre-evento · Diciembre';
  }
  if (effectiveDay >= 24) {
    return 'Nochebuena · 24 dic';
  }
  return `Hoy · ${effectiveDay} dic`;
}

/**
 * Renderiza la cabecera editorial principal del Calendario de Adviento de ImArixu.
 * @param {object} state
 * @param {object} stats
 * @returns {string}
 */
export function renderHeader(state = {}, stats = {}) {
  const fxMode = state.fxMode && FX_LABELS[state.fxMode] ? state.fxMode : 'full';
  const fxLabel = FX_LABELS[fxMode];
  const isModEnabled = Boolean(state.mod?.enabled);
  const openedCount = Number(stats.openedCount ?? 0);
  const totalDays = Number(stats.totalDays ?? 24);
  const dateStatus = getDateStatusLabel(state, stats);

  return `
    <header class="site-header" role="banner">
      <div class="header-brand">
        <div class="brand-emblem" aria-hidden="true">
          ${renderIcon('sparkles')}
        </div>
        <div class="brand-copy">
          <span class="brand-eyebrow">
            <span class="brand-eyebrow-dot" aria-hidden="true"></span>
            ${escapeHtml(CHANNEL_INFO.displayName)} · Especial Twitch
          </span>
          <h1 class="brand-title">${escapeHtml(CHANNEL_INFO.eventTitle)}</h1>
          <p class="brand-subtitle">${escapeHtml(CHANNEL_INFO.seasonLabel)}</p>
        </div>
      </div>

      <div class="header-actions">
        <div
          class="header-status-pill ${isModEnabled ? 'is-preview' : ''}"
          aria-label="Estado actual del calendario: ${escapeHtml(dateStatus)}, ${openedCount} de ${totalDays} casillas abiertas"
        >
          <span class="status-dot" aria-hidden="true"></span>
          <span>${escapeHtml(dateStatus)}</span>
          <span class="header-status-sep" aria-hidden="true">·</span>
          <strong>${openedCount}/${totalDays}</strong>
        </div>

        <button
          type="button"
          class="header-control-btn"
          data-action="cycle-fx"
          aria-label="Cambiar nivel de efectos visuales (actual: ${escapeHtml(fxLabel)})"
          title="Alternar efectos visuales: Completo, Suave o Apagado"
        >
          ${renderIcon('sparkles')}
          <span>${escapeHtml(fxLabel)}</span>
        </button>

        <button
          type="button"
          class="header-control-btn header-control-btn--mod ${isModEnabled ? 'is-active' : ''}"
          data-action="toggle-mod"
          aria-pressed="${isModEnabled ? 'true' : 'false'}"
          title="Abrir panel de Modo Preview / Moderador"
        >
          ${renderIcon('sliders')}
          <span>Moderador</span>
        </button>

        <a
          class="header-twitch-link"
          href="${escapeHtml(CHANNEL_INFO.twitchUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ir al canal oficial de ImArixu en Twitch (se abre en una nueva pestaña)"
        >
          ${renderIcon('twitch')}
          <span>twitch.tv/imarixu</span>
          ${renderIcon('external', 'twitch-ext-icon')}
        </a>
      </div>
    </header>
  `;
}
