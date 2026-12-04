/**
 * Panel discreto de Modo Preview / Moderador (#mod-root).
 * Permite auditar cualquier día (1-24), simular fechas de diciembre, forzar estados visuales
 * y probar aperturas en un sandbox aislado sin tocar localStorage salvo confirmación explícita.
 */

import { CALENDAR_DAYS } from '../data/calendarDays.js';
import { renderIcon } from '../data/icons.js';

const STATUS_OPTIONS = [
  { id: 'none', label: 'Real' },
  { id: 'locked', label: 'Bloqueada' },
  { id: 'today', label: 'Hoy' },
  { id: 'opened', label: 'Abierta' },
];

function formatSimulatedLabel(day) {
  if (day <= 0) {
    return '0 · Pre-evento';
  }
  if (day === 24) {
    return '24 DIC · Nochebuena';
  }
  return `${day} DIC`;
}

/**
 * Renderiza el drawer o la píldora flotante del Modo Moderador.
 * @param {ReturnType<import('../state/store.js').store.getState>} state
 * @param {ReturnType<import('../state/store.js').store.getStats>} stats
 * @param {{ confirmReset?: boolean }} [options]
 * @returns {string}
 */
export function renderModeratorDrawer(state, stats, { confirmReset = false } = {}) {
  const { mod, selectedDay } = state;

  if (!mod.drawerOpen) {
    if (!mod.enabled) {
      return '';
    }

    const dayLabel =
      stats.effectiveCurrentDay === 0 ? 'Pre-evento' : `Día ${stats.effectiveCurrentDay}`;

    return `
      <div class="mod-pill" role="region" aria-label="Modo Preview activo">
        <button
          type="button"
          class="mod-pill-main"
          data-action="toggle-mod"
          aria-expanded="false"
          title="Abrir panel de Modo Preview / Moderador (Shift+M)"
        >
          <span class="mod-pill-dot" aria-hidden="true"></span>
          <span>Modo Preview · ${dayLabel}</span>
        </button>
        <span class="mod-pill-sep" aria-hidden="true"></span>
        <button
          type="button"
          class="mod-pill-exit"
          data-action="mod-disable"
          title="Desactivar Modo Preview y volver al estado real"
        >
          Salir
        </button>
      </div>
    `;
  }

  const activeOpened = new Set(mod.enabled ? mod.sandboxOpenedDays : state.realOpenedDays);
  const effectiveDay = stats.effectiveCurrentDay;
  const mutedClass = mod.enabled ? '' : ' is-muted';

  const dayPillsHtml = CALENDAR_DAYS.map((entry) => {
    const classes = ['mod-day-pill'];
    if (activeOpened.has(entry.day)) classes.push('is-opened');
    if (entry.day === effectiveDay) classes.push('is-today');
    if (entry.isSpecial) classes.push('is-special');
    if (selectedDay === entry.day) classes.push('is-selected');

    return `
      <button
        type="button"
        class="${classes.join(' ')}"
        data-action="mod-preview-day"
        data-day="${entry.day}"
        title="Día ${entry.day}: ${entry.shortTitle} (Clic: ver modal · Shift+Clic: alternar en sandbox)"
        aria-label="Inspeccionar día ${entry.day}"
      >${entry.day}</button>
    `;
  }).join('');

  const statusSegHtml = STATUS_OPTIONS.map((opt) => {
    const active = mod.inspectStatusOverride === opt.id;
    return `
      <button
        type="button"
        class="mod-seg-btn${active ? ' is-active' : ''}"
        data-action="mod-inspect-status"
        data-status="${opt.id}"
        aria-pressed="${active ? 'true' : 'false'}"
        ${mod.enabled ? '' : 'disabled'}
      >${opt.label}</button>
    `;
  }).join('');

  const resetControlHtml = confirmReset
    ? `
      <div class="mod-confirm-row">
        <button
          type="button"
          class="mod-btn mod-btn--confirm"
          data-action="mod-reset-real-confirm"
        >
          ${renderIcon('rotate')}
          <span>¿Confirmar reinicio?</span>
        </button>
        <button
          type="button"
          class="mod-btn"
          data-action="mod-reset-real-cancel"
        >Cancelar</button>
      </div>
    `
    : `
      <button
        type="button"
        class="mod-btn mod-btn--danger mod-btn--full"
        data-action="mod-reset-real-arm"
        ${stats.realOpenedCount === 0 ? 'disabled' : ''}
      >
        ${renderIcon('rotate')}
        <span>Reiniciar progreso real</span>
      </button>
    `;

  return `
    <aside
      class="mod-drawer"
      role="dialog"
      aria-modal="false"
      aria-labelledby="mod-drawer-title"
    >
      <div class="mod-panel${mod.enabled ? ' is-preview-active' : ''}">
        <div class="mod-header">
          <div class="mod-header-copy">
            <div class="mod-eyebrow">
              ${renderIcon('sliders')}
              <span>Panel de control</span>
            </div>
            <h2 id="mod-drawer-title" class="mod-title">Modo Preview / Moderador</h2>
            <p class="mod-subtitle">
              Las pruebas en sandbox NO alteran tu progreso real de localStorage salvo que lo apliques explícitamente.
            </p>
          </div>
          <button
            type="button"
            class="mod-close-btn"
            data-action="toggle-mod"
            aria-label="Cerrar panel de moderador"
            title="Cerrar panel (Esc)"
          >
            ${renderIcon('close')}
          </button>
        </div>

        <div class="mod-body">
          <!-- Switch principal -->
          <section class="mod-section">
            <button
              type="button"
              class="mod-switch-row"
              data-action="mod-toggle-enabled"
            >
              <span class="mod-switch-copy">
                <span class="mod-switch-title">Activar Modo Preview</span>
                <span class="mod-switch-desc">
                  ${mod.enabled ? 'Sandbox activo · progreso real protegido' : 'Vista real activa · activa para simular'}
                </span>
              </span>
              <span
                class="mod-switch"
                role="switch"
                aria-checked="${mod.enabled ? 'true' : 'false'}"
                aria-hidden="true"
              >
                <span class="mod-switch-thumb"></span>
              </span>
            </button>
          </section>

          <!-- Fecha simulada -->
          <section class="mod-section${mutedClass}">
            <div class="mod-section-head">
              <label for="mod-sim-day-range" class="mod-section-label">Fecha simulada de diciembre</label>
              <span class="mod-section-value" data-mod-sim-label>${formatSimulatedLabel(mod.simulatedDay)}</span>
            </div>
            <div class="mod-slider-wrap">
              <input
                id="mod-sim-day-range"
                type="range"
                class="mod-slider"
                min="0"
                max="24"
                step="1"
                value="${mod.simulatedDay}"
                data-action="mod-sim-day"
                ${mod.enabled ? '' : 'disabled'}
              />
              <div class="mod-slider-scale" aria-hidden="true">
                <span>0 · Pre</span>
                <span>6</span>
                <span>12</span>
                <span>18</span>
                <span>24 · Cierre</span>
              </div>
            </div>
          </section>

          <!-- Desbloqueo libre -->
          <section class="mod-section${mutedClass}">
            <button
              type="button"
              class="mod-switch-row"
              data-action="mod-toggle-unlock"
              ${mod.enabled ? '' : 'disabled'}
            >
              <span class="mod-switch-copy">
                <span class="mod-switch-title">Permitir abrir cualquier día (1–24)</span>
                <span class="mod-switch-desc">Ignora bloqueos de fecha al hacer clic en casillas.</span>
              </span>
              <span
                class="mod-switch"
                role="switch"
                aria-checked="${mod.unlockAll ? 'true' : 'false'}"
                aria-hidden="true"
              >
                <span class="mod-switch-thumb"></span>
              </span>
            </button>
          </section>

          <!-- Inspector visual de estados -->
          <section class="mod-section${mutedClass}">
            <div class="mod-section-head">
              <span class="mod-section-label">Inspector visual de estados</span>
              <span class="mod-hint">Solo vista</span>
            </div>
            <div class="mod-seg-control" role="group" aria-label="Forzar estado visual de casillas">
              ${statusSegHtml}
            </div>
          </section>

          <!-- Selector rápido de casillas 1..24 -->
          <section class="mod-section">
            <div class="mod-section-head">
              <span class="mod-section-label">Inspección rápida (días 1–24)</span>
              <span class="mod-hint">${renderIcon('eye')}</span>
            </div>
            <div class="mod-day-pills">
              ${dayPillsHtml}
            </div>
            <p class="mod-hint">
              Clic: previsualizar modal sin marcar abierto.${mod.enabled ? ' Shift+clic: alternar abierto en sandbox.' : ''}
            </p>
          </section>

          <!-- Acciones del sandbox -->
          <section class="mod-section${mutedClass}">
            <div class="mod-section-head">
              <span class="mod-section-label">Acciones de Sandbox</span>
              <span class="mod-section-value">${mod.sandboxOpenedDays.length}/24</span>
            </div>
            <div class="mod-actions-row">
              <button
                type="button"
                class="mod-btn"
                data-action="mod-open-all"
                ${mod.enabled ? '' : 'disabled'}
              >Abrir los 24 (sandbox)</button>
              <button
                type="button"
                class="mod-btn"
                data-action="mod-reset-sandbox"
                ${mod.enabled ? '' : 'disabled'}
              >Vaciar sandbox</button>
            </div>
            <button
              type="button"
              class="mod-btn mod-btn--gold mod-btn--full"
              data-action="mod-apply-real"
              ${mod.enabled ? '' : 'disabled'}
            >
              ${renderIcon('check')}
              <span>Aplicar sandbox al progreso real</span>
            </button>
          </section>

          <!-- Zona de progreso real -->
          <section class="mod-danger-zone" aria-label="Progreso real guardado">
            <div class="mod-danger-head">
              <span class="mod-danger-title">Progreso real (localStorage)</span>
              <span class="mod-danger-count">${stats.realOpenedCount}/24 guardados</span>
            </div>
            ${resetControlHtml}
          </section>

          <p class="mod-shortcut-note">
            Atajo rápido: <kbd class="mod-kbd">Shift</kbd> + <kbd class="mod-kbd">M</kbd>
          </p>
        </div>
      </div>
    </aside>
  `;
}
