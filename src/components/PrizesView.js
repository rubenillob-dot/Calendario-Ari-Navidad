import {
  CALENDAR_DAYS,
  EVENT_RULES,
  FORTNITE_BUDGET_TIERS,
  PRIZE_CATEGORIES,
} from '../data/calendarDays.js';
import { renderIcon } from '../data/icons.js';

const CATEGORY_LIST = Object.values(PRIZE_CATEGORIES);
const CATEGORY_TOTALS = CALENDAR_DAYS.reduce((acc, day) => {
  acc[day.category] = (acc[day.category] || 0) + 1;
  return acc;
}, {});

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * Renderiza la pestaña Premios y Reglas: desglose por categoría,
 * rangos económicos de Fortnite y reglas transparentes del evento.
 * @param {object} state
 * @param {object} stats
 * @returns {string}
 */
export function renderPrizesView(state = {}, stats = {}) {
  const unlockedByCategory = stats.unlockedDaysByCategory || {};

  const categoriesHtml = CATEGORY_LIST.map((cat) => {
    const total = CATEGORY_TOTALS[cat.id] || 0;
    const unlocked = Number(unlockedByCategory[cat.id] || 0);
    const pct = total > 0 ? Math.round((unlocked / total) * 100) : 0;

    return `
      <article class="category-card accent-${escapeHtml(cat.accent)}">
        <div class="category-card__top">
          <div class="category-card__icon" aria-hidden="true">
            ${renderIcon(cat.icon)}
          </div>
          <span class="category-card__badge">${escapeHtml(cat.budgetNote)}</span>
        </div>

        <h3 class="category-card__title">${escapeHtml(cat.label)}</h3>
        <p class="category-card__desc">${escapeHtml(cat.description)}</p>

        <div class="category-card__progress">
          <div class="category-card__progress-row">
            <span>Desbloqueadas</span>
            <strong>${unlocked}/${total} días</strong>
          </div>
          <div class="category-card__bar" aria-hidden="true">
            <div class="category-card__bar-fill" style="width: ${pct}%;"></div>
          </div>
        </div>
      </article>
    `;
  }).join('');

  const tiersHtml = FORTNITE_BUDGET_TIERS.map((tier) => {
    const isFeatured = tier.id === 'skins';
    const daysText =
      tier.days.length === 1
        ? `Día ${tier.days[0]} dic`
        : `Días ${tier.days.join(' y ')} dic`;
    const countLabel =
      tier.countInCalendar === 1 ? '1 casilla' : `${tier.countInCalendar} casillas`;

    return `
      <article class="tier-card ${isFeatured ? 'tier-card--featured' : ''}">
        <div class="tier-card__header">
          <div class="tier-card__icon" aria-hidden="true">
            ${renderIcon(tier.icon)}
          </div>
          <span class="tier-range-pill">${escapeHtml(tier.range)}</span>
        </div>

        <h3 class="tier-card__title">${escapeHtml(tier.title)}</h3>
        <p class="tier-card__desc">${escapeHtml(tier.description)}</p>
        <p class="tier-card__examples"><strong>Ejemplos:</strong> ${escapeHtml(tier.examples)}</p>

        <div class="tier-card__days">
          <span>${escapeHtml(countLabel)}</span>
          <span>${escapeHtml(daysText)}</span>
        </div>
      </article>
    `;
  }).join('');

  const rulesHtml = EVENT_RULES.map((rule) => {
    return `
      <article class="rule-card">
        <div class="rule-card__num" aria-hidden="true">
          <span class="rule-card__index">${escapeHtml(rule.number)}</span>
          <span class="rule-card__icon">${renderIcon(rule.icon)}</span>
        </div>
        <div class="rule-card__body">
          <h3 class="rule-card__title">${escapeHtml(rule.title)}</h3>
          <p class="rule-card__summary">${escapeHtml(rule.summary)}</p>
          <p class="rule-card__detail">${escapeHtml(rule.detail)}</p>
        </div>
      </article>
    `;
  }).join('');

  return `
    <section
      id="panel-prizes"
      class="tab-panel is-active prizes-view view-stack"
      role="tabpanel"
      aria-labelledby="tab-prizes"
    >
      <div class="section-block">
        <div class="section-head">
          <div>
            <span class="section-kicker">Mapa del Calendario</span>
            <h2 class="section-title">5 categorías equilibradas durante 24 días</h2>
            <p class="section-desc">
              Cada casilla alterna recompensas y dinámicas para que siempre haya variedad en directo,
              sin repetir categoría en días seguidos.
            </p>
          </div>
        </div>

        <div class="categories-grid">
          ${categoriesHtml}
        </div>
      </div>

      <div class="section-block">
        <div class="section-head">
          <div>
            <span class="section-kicker">Tienda Fortnite · Presupuesto Transparente</span>
            <h2 class="section-title">Rangos Económicos Fortnite</h2>
            <p class="section-desc">
              Regalos pensados con cabeza y transparencia: 6 casillas con cosméticos de tienda
              entre 200 y 800 pavos, culminando con la skin económica de Nochebuena.
            </p>
          </div>
        </div>

        <div class="tiers-grid">
          ${tiersHtml}
        </div>
      </div>

      <div class="section-block">
        <div class="section-head">
          <div>
            <span class="section-kicker">Claridad ante todo</span>
            <h2 class="section-title">Reglas Transparentes del Adviento</h2>
            <p class="section-desc">
              Todo lo que necesitas saber para participar en igualdad de condiciones en el canal de ImArixu.
            </p>
          </div>
        </div>

        <div class="rules-grid">
          ${rulesHtml}
        </div>
      </div>
    </section>
  `;
}
