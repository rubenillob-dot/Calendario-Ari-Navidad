/**
 * Panel y píldora discreta del Modo Moderador / Preview (sandbox aislado).
 * Permite simular fechas de diciembre, probar casillas 1–24 y gestionar reinicios seguros.
 */

import { CALENDAR_DAYS } from '../../data/calendarData.js';
import { renderUiIcon } from '../../data/illustrations.js';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Renderiza el drawer o la píldora flotante del Modo Moderador.
 * @param {object} state
 * @param {object} stats
 * @param {{ confirmRestore?: boolean }} [options]
 * @returns {string}
 */
export function renderModDrawer(state, stats, { confirmRestore = false } = {}) {
  const mod = state?.mod || {};
  const effectiveDay = stats?.effectiveCurrentDay ?? mod.simulatedDay ?? 4;
  const realOpenedCount = stats?.realOpenedCount ?? (state?.realOpenedDays?.length ?? 0);
  const totalDays = stats?.totalDays ?? CALENDAR_DAYS.length;

  if (!mod.drawerOpen) {
    if (!mod.enabled) {
      return '';
    }

    return `
      <aside class="mod-pill" aria-label="Indicador de Modo Preview activo">
        <button
          type="button"
          class="mod-pill-trigger"
          data-action="toggle-mod"
          aria-expanded="false"
          title="Abrir panel de Modo Moderador (Shift+M)"
        >
          <span class="mod-pill-dot" aria-hidden="true"></span>
          ${renderUiIcon('sliders', 'mod-pill-icon')}
          <span>Modo Preview · Día ${effectiveDay}</span>
        </button>
        <button
          type="button"
          class="mod-pill-exit"
          data-action="mod-disable"
          aria-label="Salir del Modo Preview"
        >
          Salir
        </button>
      </aside>
    `;
  }

  const sandboxSet = new Set(mod.sandboxOpenedDays || []);
  const sandboxCount = sandboxSet.size;
  const simulatedDay = mod.simulatedDay ?? effectiveDay;

  const dayButtonsHtml = CALENDAR_DAYS.map((item) => {
    const isOpened = sandboxSet.has(item.day);
    const isCurrent = item.day === simulatedDay;
    const isSelected = state.selectedDay === item.day;
    const classes = ['mod-day-btn'];
    if (isOpened) classes.push('is-opened');
    if (isCurrent) classes.push('is-current');
    if (isSelected) classes.push('is-selected');

    const statusLabel = isOpened ? 'abierto en sandbox' : 'cerrado en sandbox';
    const safeTitle = escapeHtml(`Día ${item.day}: ${item.title} (${statusLabel})`);

    return `
      <button
        type="button"
        class="${classes.join(' ')}"
        data-action="mod-jump-day"
        data-day="${item.day}"
        title="${safeTitle}"
        aria-label="${safeTitle}"
      >${item.day}</button>
    `;
  }).join('');

  const restoreBlockHtml = confirmRestore
    ? `
      <div class="mod-danger-confirm" role="alert">
        <p class="mod-danger-copy">
          ¿Seguro? Esto sobrescribirá el progreso real guardado en este navegador y dejará abiertos solo los Días 1–4.
        </p>
        <div class="mod-danger-actions">
          <button type="button" class="mod-btn mod-btn--danger-solid" data-action="mod-restore-real-confirm">
            ${renderUiIcon('rotate')}
            <span>Confirmar (1–4)</span>
          </button>
          <button type="button" class="mod-btn" data-action="mod-restore-real-cancel">
            Cancelar
          </button>
        </div>
      </div>
    `
    : `
      <button type="button" class="mod-btn mod-btn--danger" data-action="mod-restore-real-arm">
        ${renderUiIcon('rotate')}
        <span>Restaurar estado inicial (1–4)</span>
      </button>
    `;

  return `
    <aside class="mod-drawer" aria-label="Panel de Modo Moderador y Preview">
      <div class="mod-panel" role="dialog" aria-modal="false" aria-labelledby="mod-panel-title">
        <header class="mod-header">
          <div class="mod-title-group">
            <span class="mod-title-icon" aria-hidden="true">${renderUiIcon('sliders')}</span>
            <div>
              <h2 id="mod-panel-title" class="mod-title">Modo Moderador · Preview</h2>
              <p class="mod-subtitle">Pruebas en directo con sandbox aislado</p>
            </div>
          </div>
          <button
            type="button"
            class="mod-close-btn"
            data-action="toggle-mod"
            aria-label="Cerrar panel de moderador"
          >
            ${renderUiIcon('close')}
          </button>
        </header>

        <div class="mod-body">
          <div class="mod-notice ${mod.enabled ? 'is-active' : ''}">
            ${renderUiIcon('shield', 'mod-notice-icon')}
            <p>
              ${
                mod.enabled
                  ? 'Sandbox activo: tus pruebas NO alteran el progreso real guardado hasta que pulses «Aplicar sandbox al estado real».'
                  : 'El Modo Preview usa un sandbox independiente y no altera el progreso real de localStorage hasta pulsar «Aplicar sandbox al estado real».'
              }
            </p>
          </div>

          <section class="mod-section" aria-label="Control de simulación">
            <div class="mod-section-head">
              <span class="mod-section-title">Simulación en vivo</span>
              <span class="mod-badge ${mod.enabled ? 'mod-badge--gold' : ''}">
                ${mod.enabled ? 'Preview ON' : 'Modo Real'}
              </span>
            </div>

            <label class="mod-toggle-row">
              <span class="mod-toggle-copy">
                <span class="mod-toggle-label">Activar Modo Preview (Sandbox)</span>
                <span class="mod-toggle-hint">Simula días y aperturas sin tocar tu progreso real</span>
              </span>
              <span class="mod-switch">
                <input
                  type="checkbox"
                  data-action="mod-toggle-enabled"
                  ${mod.enabled ? 'checked' : ''}
                  aria-label="Activar Modo Preview en sandbox"
                />
                <span class="mod-switch-track" aria-hidden="true"></span>
              </span>
            </label>

            <div class="mod-slider-wrap">
              <div class="mod-slider-header">
                <label for="mod-sim-day-slider">Fecha simulada de diciembre</label>
                <span class="mod-slider-value" data-mod-sim-label>Día ${simulatedDay}</span>
              </div>
              <input
                id="mod-sim-day-slider"
                class="mod-slider"
                type="range"
                min="1"
                max="${totalDays}"
                step="1"
                value="${simulatedDay}"
                data-action="mod-sim-day"
                aria-label="Simular día de diciembre del 1 al ${totalDays}"
              />
              <div class="mod-slider-ticks" aria-hidden="true">
                <span>1 dic</span>
                <span>12 dic</span>
                <span>24 dic</span>
              </div>
            </div>

            <label class="mod-toggle-row">
              <span class="mod-toggle-copy">
                <span class="mod-toggle-label">Permitir abrir/cerrar cualquier casilla (1–24)</span>
                <span class="mod-toggle-hint">Desbloquea pruebas sobre días futuros en Preview</span>
              </span>
              <span class="mod-switch">
                <input
                  type="checkbox"
                  data-action="mod-toggle-unlock"
                  ${mod.unlockAll ? 'checked' : ''}
                  aria-label="Permitir abrir o cerrar cualquier casilla del 1 al 24"
                />
                <span class="mod-switch-track" aria-hidden="true"></span>
              </span>
            </label>

            <label class="mod-toggle-row">
              <span class="mod-toggle-copy">
                <span class="mod-toggle-label">Modo Misterio en días futuros</span>
                <span class="mod-toggle-hint">Oculta títulos de casillas aún no abiertas en directo</span>
              </span>
              <span class="mod-switch">
                <input
                  type="checkbox"
                  data-action="mod-toggle-mystery"
                  ${mod.mysteryFuture ? 'checked' : ''}
                  aria-label="Activar modo misterio en días futuros"
                />
                <span class="mod-switch-track" aria-hidden="true"></span>
              </span>
            </label>
          </section>

          <section class="mod-section" aria-label="Inspección rápida de días">
            <div class="mod-section-head">
              <span class="mod-section-title">Salto rápido (1–24)</span>
              <span class="mod-badge">${sandboxCount}/${totalDays} sandbox</span>
            </div>
            <div class="mod-day-grid" role="group" aria-label="Abrir modal de cualquier día del calendario">
              ${dayButtonsHtml}
            </div>
          </section>

          <section class="mod-section" aria-label="Acciones del sandbox">
            <div class="mod-section-head">
              <span class="mod-section-title">Acciones Sandbox</span>
            </div>
            <div class="mod-actions-grid">
              <button type="button" class="mod-btn" data-action="mod-open-all">
                Abrir todos (24)
              </button>
              <button type="button" class="mod-btn" data-action="mod-restore-sandbox">
                Restaurar 1–4
              </button>
              <button type="button" class="mod-btn" data-action="mod-clear-sandbox">
                Cerrar todos
              </button>
            </div>
            <button type="button" class="mod-btn mod-btn--primary" data-action="mod-apply-real">
              ${renderUiIcon('check')}
              <span>Aplicar sandbox al estado real</span>
            </button>
          </section>

          <section class="mod-danger-zone" aria-label="Progreso real guardado">
            <div class="mod-section-head">
              <span class="mod-section-title">Estado real (localStorage)</span>
              <span class="mod-badge">${realOpenedCount}/${totalDays} abiertos</span>
            </div>
            ${restoreBlockHtml}
          </section>

          <p class="mod-shortcut-hint">
            Atajo rápido: <kbd>Shift</kbd> + <kbd>M</kbd> · Cerrar: <kbd>Esc</kbd>
          </p>
        </div>
      </div>
    </aside>
  `;
}
