/**
 * Sistema de notificaciones Toast accesible y seguro (sin innerHTML).
 * Máximo 3 toasts simultáneos con salida suave mediante .is-leaving.
 */

const VALID_VARIANTS = new Set(['info', 'success', 'warning']);
const MAX_VISIBLE_TOASTS = 3;
const LEAVE_DURATION_MS = 220;

const activeToasts = [];

function getToastRoot() {
  if (typeof document === 'undefined') return null;
  let root = document.getElementById('toast-root');
  if (!root && document.body) {
    root = document.createElement('div');
    root.id = 'toast-root';
    root.className = 'toast-root';
    root.setAttribute('aria-live', 'polite');
    root.setAttribute('aria-atomic', 'true');
    document.body.appendChild(root);
  }
  return root;
}

function dismissToast(entry) {
  if (!entry || entry.dismissed) return;
  entry.dismissed = true;

  if (entry.timerId !== null) {
    window.clearTimeout(entry.timerId);
    entry.timerId = null;
  }

  const idx = activeToasts.indexOf(entry);
  if (idx !== -1) {
    activeToasts.splice(idx, 1);
  }

  const { el } = entry;
  if (!el || !el.isConnected) return;

  el.classList.add('is-leaving');
  window.setTimeout(() => {
    if (el.isConnected) {
      el.remove();
    }
  }, LEAVE_DURATION_MS);
}

/**
 * Muestra un toast accesible y auto-descartable.
 * @param {string} message
 * @param {{ variant?: 'info' | 'success' | 'warning', duration?: number }} [options]
 */
export function showToast(message, { variant = 'info', duration = 2600 } = {}) {
  const root = getToastRoot();
  if (!root || !message) return;

  const safeVariant = VALID_VARIANTS.has(variant) ? variant : 'info';
  const safeDuration = Number.isFinite(duration) && duration >= 600 ? duration : 2600;

  while (activeToasts.length >= MAX_VISIBLE_TOASTS) {
    dismissToast(activeToasts[0]);
  }

  const toastEl = document.createElement('div');
  toastEl.className = `toast-item toast--${safeVariant}`;
  toastEl.setAttribute('role', 'status');

  const dotEl = document.createElement('span');
  dotEl.className = 'toast-dot';
  dotEl.setAttribute('aria-hidden', 'true');

  const textEl = document.createElement('span');
  textEl.className = 'toast-message';
  textEl.textContent = String(message);

  toastEl.appendChild(dotEl);
  toastEl.appendChild(textEl);
  root.appendChild(toastEl);

  const entry = {
    el: toastEl,
    timerId: null,
    dismissed: false
  };

  activeToasts.push(entry);

  toastEl.addEventListener('click', () => dismissToast(entry), { once: true });
  entry.timerId = window.setTimeout(() => {
    dismissToast(entry);
  }, safeDuration);
}
