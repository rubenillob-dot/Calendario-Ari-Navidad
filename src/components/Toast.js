/**
 * Sistema ligero de notificaciones Toast en #toast-root.
 * Construye DOM limpio sin XSS, soporta variantes semánticas y limita a 3 toasts activos.
 */

import { renderIcon } from '../data/icons.js';
import { getEffectiveFxMode } from '../engine/motion.js';

const MAX_TOASTS = 3;
const LEAVE_DURATION_MS = 210;
const VALID_VARIANTS = new Set(['info', 'success', 'warning']);

const VARIANT_ICON = {
  info: 'sparkles',
  success: 'check',
  warning: 'bell',
};

function dismissToast(toastEl) {
  if (!toastEl || toastEl.dataset.dismissing === 'true') {
    return;
  }
  toastEl.dataset.dismissing = 'true';

  if (toastEl._toastTimer) {
    window.clearTimeout(toastEl._toastTimer);
    toastEl._toastTimer = null;
  }

  if (getEffectiveFxMode() === 'off') {
    toastEl.remove();
    return;
  }

  toastEl.classList.add('is-leaving');
  window.setTimeout(() => {
    toastEl.remove();
  }, LEAVE_DURATION_MS);
}

/**
 * Muestra una notificación discreta en #toast-root.
 * @param {string} message
 * @param {{ variant?: 'info' | 'success' | 'warning', duration?: number }} [options]
 * @returns {HTMLElement | null}
 */
export function showToast(message, { variant = 'info', duration = 2600 } = {}) {
  if (typeof document === 'undefined' || !message) {
    return null;
  }

  const root = document.getElementById('toast-root');
  if (!root) {
    return null;
  }

  const normalizedVariant = VALID_VARIANTS.has(variant) ? variant : 'info';
  const safeDuration = Math.max(900, Number(duration) || 2600);

  // Limitar a un máximo de 3 toasts simultáneos (descartando los más antiguos)
  const activeToasts = Array.from(root.querySelectorAll('.toast-item:not([data-dismissing="true"])'));
  while (activeToasts.length >= MAX_TOASTS) {
    const oldest = activeToasts.shift();
    if (oldest) {
      dismissToast(oldest);
    }
  }

  const item = document.createElement('div');
  item.className = `toast-item toast--${normalizedVariant}`;
  item.setAttribute('role', normalizedVariant === 'warning' ? 'alert' : 'status');

  const iconWrap = document.createElement('span');
  iconWrap.className = 'toast-icon';
  iconWrap.setAttribute('aria-hidden', 'true');
  iconWrap.innerHTML = renderIcon(VARIANT_ICON[normalizedVariant]);

  const textEl = document.createElement('span');
  textEl.className = 'toast-text';
  textEl.textContent = String(message);

  item.append(iconWrap, textEl);
  root.appendChild(item);

  item._toastTimer = window.setTimeout(() => {
    dismissToast(item);
  }, safeDuration);

  return item;
}
