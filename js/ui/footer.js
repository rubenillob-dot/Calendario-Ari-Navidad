/**
 * Escena navideña inferior: Muñeco de nieve, cinta festiva roja y dorada,
 * árbol iluminado y accesos rápidos al canal de ImArixu y Modo Moderador.
 */

import { CHANNEL_INFO } from '../../data/calendarData.js';
import { renderIllustration, renderUiIcon } from '../../data/illustrations.js';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Renderiza el pie de página festivo con escena invernal y cinta troquelada.
 * @param {object} state
 * @param {object} stats
 * @returns {string}
 */
export function renderFooter(state = {}, stats = {}) {
  const openedCount = Number(stats.openedCount ?? 0);
  const totalDays = Number(stats.totalDays ?? 24);
  const modEnabled = Boolean(state.mod?.enabled);

  return `
    <footer class="festive-footer">
      <div class="footer-scene">
        <div class="footer-figure footer-figure--snowman" aria-hidden="true">
          ${renderIllustration('snowman', 'footer-snowman-svg')}
        </div>

        <div class="footer-center">
          <div class="festive-ribbon" role="presentation">
            <span class="festive-ribbon-tail festive-ribbon-tail--left" aria-hidden="true"></span>
            <span class="festive-ribbon-tail festive-ribbon-tail--right" aria-hidden="true"></span>
            <div class="festive-ribbon-body">
              ${renderUiIcon('sparkles', 'festive-ribbon-star')}
              <p class="festive-ribbon-text">${escapeHtml(CHANNEL_INFO.closingRibbon)}</p>
              ${renderUiIcon('sparkles', 'festive-ribbon-star')}
            </div>
          </div>

          <div class="footer-meta">
            <a
              class="footer-link"
              href="${escapeHtml(CHANNEL_INFO.twitchUrl)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              ${renderUiIcon('twitch', 'footer-link-icon')}
              <span>Ver directos en twitch.tv/imarixu</span>
            </a>

            <span class="footer-sep" aria-hidden="true">•</span>

            <span class="footer-note">${openedCount} de ${totalDays} casillas descubiertas</span>

            <span class="footer-sep" aria-hidden="true">•</span>

            <button
              type="button"
              class="footer-mod-btn"
              data-action="toggle-mod"
              aria-label="Abrir herramientas del Modo Moderador"
            >
              ${renderUiIcon('sliders', 'footer-link-icon')}
              <span>${modEnabled ? 'Modo Moderador (Activo)' : 'Modo Moderador'}</span>
            </button>
          </div>
        </div>

        <div class="footer-figure footer-figure--tree" aria-hidden="true">
          ${renderIllustration('villageTree', 'footer-tree-svg')}
        </div>
      </div>
    </footer>
  `;
}
