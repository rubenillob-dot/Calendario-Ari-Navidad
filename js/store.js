/**
 * Store de estado, persistencia segura en localStorage y Modo Moderador (sandbox aislado)
 * para el Calendario de Adviento Navideño de ImArixu.
 */

import { CALENDAR_DAYS, DEFAULT_OPENED_DAYS, CATEGORIES } from '../data/calendarData.js';

export const STORAGE_KEYS = Object.freeze({
  OPENED_DAYS: 'imarixu_adviento_opened_v16',
  FX_MODE: 'imarixu_adviento_fx_v2',
  SOUND_ENABLED: 'imarixu_adviento_sound_v1'
});

const VALID_TABS = Object.freeze(['calendar']);
const VALID_FX_MODES = Object.freeze(['full', 'soft', 'off']);
const VALID_CATEGORIES = Object.freeze(['all']);
const TOTAL_DAYS = CALENDAR_DAYS.length;
const DEFAULT_FALLBACK_DAY = 1;

/**
 * Normaliza un número de día válido (1..24) o devuelve null si no es válido.
 * @param {unknown} value
 * @returns {number | null}
 */
function normalizeDay(value) {
  const num = Number(value);
  if (!Number.isInteger(num) || num < 1 || num > TOTAL_DAYS) {
    return null;
  }
  return num;
}

/**
 * Sanitiza, deduplica y ordena ascendentemente una lista de días (1..24).
 * @param {unknown} list
 * @returns {number[]}
 */
function sanitizeDays(list) {
  if (!Array.isArray(list)) return [];
  const unique = new Set();
  for (const item of list) {
    const day = normalizeDay(item);
    if (day !== null) {
      unique.add(day);
    }
  }
  return Array.from(unique).sort((a, b) => a - b);
}

/**
 * Calcula el día actual de diciembre del evento (1..24).
 * En diciembre devuelve el día real acotado a [1, 24].
 * Fuera de diciembre devuelve 1 para señalar el inicio del calendario.
 * @param {Date} [date=new Date()]
 * @returns {number}
 */
export function computeRealCurrentDay(date = new Date()) {
  const target = date instanceof Date && !Number.isNaN(date.getTime()) ? date : new Date();
  if (target.getMonth() === 11) {
    return Math.min(TOTAL_DAYS, Math.max(1, target.getDate()));
  }
  return DEFAULT_FALLBACK_DAY;
}

/**
 * Obtiene una referencia segura a localStorage si está disponible.
 * @param {Storage | null} [customStorage]
 * @returns {Storage | null}
 */
function resolveStorage(customStorage) {
  if (customStorage !== undefined) return customStorage;
  try {
    if (typeof globalThis !== 'undefined' && globalThis.localStorage) {
      return globalThis.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

/**
 * Lee un valor de localStorage sin lanzar errores.
 * @param {Storage | null} storage
 * @param {string} key
 * @returns {string | null}
 */
function safeReadStorage(storage, key) {
  if (!storage) return null;
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

/**
 * Escribe un valor en localStorage sin lanzar errores.
 * @param {Storage | null} storage
 * @param {string} key
 * @param {string} value
 * @returns {boolean}
 */
function safeWriteStorage(storage, key, value) {
  if (!storage) return false;
  try {
    storage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

/**
 * Detecta la preferencia del sistema para movimiento reducido.
 * @param {boolean} [override]
 * @returns {boolean}
 */
function prefersReducedMotion(override) {
  if (typeof override === 'boolean') return override;
  try {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
  } catch {
    return false;
  }
  return false;
}

/**
 * Carga los días reales abiertos desde localStorage.
 * Si no existe clave guardada, arranca con DEFAULT_OPENED_DAYS ([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17] = 17/24 abiertos).
 * Si existe explícitamente '[]', respeta el array vacío.
 * @param {Storage | null} storage
 * @returns {number[]}
 */
function loadInitialOpenedDays(storage) {
  const raw = safeReadStorage(storage, STORAGE_KEYS.OPENED_DAYS);
  if (raw === null) {
    return sanitizeDays(DEFAULT_OPENED_DAYS);
  }
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return sanitizeDays(DEFAULT_OPENED_DAYS);
    }
    return sanitizeDays(parsed);
  } catch {
    return sanitizeDays(DEFAULT_OPENED_DAYS);
  }
}

/**
 * Carga el modo de efectos visuales desde localStorage o según prefers-reduced-motion.
 * @param {Storage | null} storage
 * @param {boolean} [reducedMotionOverride]
 * @returns {'full' | 'soft' | 'off'}
 */
function loadInitialFxMode(storage, reducedMotionOverride) {
  const raw = safeReadStorage(storage, STORAGE_KEYS.FX_MODE);
  if (raw && VALID_FX_MODES.includes(raw)) {
    return /** @type {'full' | 'soft' | 'off'} */ (raw);
  }
  return prefersReducedMotion(reducedMotionOverride) ? 'soft' : 'full';
}

/**
 * Carga la preferencia de sonido navideño desde localStorage (activado por defecto).
 * @param {Storage | null} storage
 * @returns {boolean}
 */
function loadInitialSoundEnabled(storage) {
  const raw = safeReadStorage(storage, STORAGE_KEYS.SOUND_ENABLED);
  if (raw === 'false' || raw === '0') return false;
  if (raw === 'true' || raw === '1') return true;
  return true;
}

/**
 * Crea una instancia del store del Calendario de Adviento.
 * @param {{ storage?: Storage | null, now?: Date, reducedMotion?: boolean }} [options]
 */
export function createStore(options = {}) {
  const storage = resolveStorage(options.storage);
  const realCurrentDay = computeRealCurrentDay(options.now);
  const initialOpened = loadInitialOpenedDays(storage);
  const initialFxMode = loadInitialFxMode(storage, options.reducedMotion);
  const initialSoundEnabled = loadInitialSoundEnabled(storage);

  const state = {
    activeTab: 'calendar',
    categoryFilter: 'all',
    fxMode: initialFxMode,
    soundEnabled: initialSoundEnabled,
    realOpenedDays: [...initialOpened],
    selectedDay: null,
    justOpenedDay: null,
    mod: {
      drawerOpen: false,
      enabled: false,
      simulatedDay: realCurrentDay,
      unlockAll: true,
      mysteryFuture: false,
      sandboxOpenedDays: [...initialOpened]
    }
  };

  let sandboxDirty = false;
  const listeners = new Set();

  function getSnapshot() {
    return {
      activeTab: state.activeTab,
      categoryFilter: state.categoryFilter,
      fxMode: state.fxMode,
      soundEnabled: state.soundEnabled,
      realOpenedDays: [...state.realOpenedDays],
      selectedDay: state.selectedDay,
      justOpenedDay: state.justOpenedDay,
      mod: {
        drawerOpen: state.mod.drawerOpen,
        enabled: state.mod.enabled,
        simulatedDay: state.mod.simulatedDay,
        unlockAll: state.mod.unlockAll,
        mysteryFuture: state.mod.mysteryFuture,
        sandboxOpenedDays: [...state.mod.sandboxOpenedDays]
      }
    };
  }

  function notify() {
    const snapshot = getSnapshot();
    for (const listener of listeners) {
      try {
        listener(snapshot);
      } catch (err) {
        if (typeof console !== 'undefined' && typeof console.error === 'function') {
          console.error('[store] Error en suscriptor:', err);
        }
      }
    }
  }

  function persistRealOpenedDays() {
    safeWriteStorage(storage, STORAGE_KEYS.OPENED_DAYS, JSON.stringify(state.realOpenedDays));
  }

  function persistFxMode() {
    safeWriteStorage(storage, STORAGE_KEYS.FX_MODE, state.fxMode);
  }

  function persistSoundEnabled() {
    safeWriteStorage(storage, STORAGE_KEYS.SOUND_ENABLED, String(state.soundEnabled));
  }

  function getState() {
    return getSnapshot();
  }

  function subscribe(fn) {
    if (typeof fn !== 'function') {
      throw new TypeError('store.subscribe requiere una función');
    }
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  }

  function getEffectiveCurrentDay() {
    return state.mod.enabled ? state.mod.simulatedDay : realCurrentDay;
  }

  function getActiveOpenedDays() {
    return state.mod.enabled ? [...state.mod.sandboxOpenedDays] : [...state.realOpenedDays];
  }

  function isDayOpened(day) {
    const validDay = normalizeDay(day);
    if (validDay === null) return false;
    const activeList = state.mod.enabled ? state.mod.sandboxOpenedDays : state.realOpenedDays;
    return activeList.includes(validDay);
  }

  function isDayAvailableToOpen(day) {
    const validDay = normalizeDay(day);
    if (validDay === null) return false;
    if (state.mod.enabled) {
      return validDay <= state.mod.simulatedDay || state.mod.unlockAll;
    }
    return true;
  }

  /**
   * Abre el modal del día indicado.
   * Por defecto (autoOpen = true), si la casilla está cerrada y disponible (y no oculta
   * por Modo Misterio), la registra como abierta al instante (persistiendo en localStorage
   * en modo real o actualizando el sandbox en Modo Moderador).
   * Con autoOpen = false, abre el modal limpio solo para inspección.
   * @param {number} day
   * @param {{ autoOpen?: boolean }} [options]
   * @returns {{ day: number | null, freshlyOpened: boolean }}
   */
  function selectDay(day, { autoOpen = true } = {}) {
    const validDay = normalizeDay(day);
    if (validDay === null) {
      return { day: null, freshlyOpened: false };
    }

    state.selectedDay = validDay;
    let freshlyOpened = false;

    const isMysteryBlocked = Boolean(
      state.mod.enabled &&
        state.mod.mysteryFuture &&
        !isDayOpened(validDay) &&
        validDay > state.mod.simulatedDay
    );

    if (autoOpen && !isDayOpened(validDay) && isDayAvailableToOpen(validDay) && !isMysteryBlocked) {
      if (state.mod.enabled) {
        state.mod.sandboxOpenedDays = sanitizeDays([...state.mod.sandboxOpenedDays, validDay]);
        sandboxDirty = true;
      } else {
        state.realOpenedDays = sanitizeDays([...state.realOpenedDays, validDay]);
        if (!sandboxDirty) {
          state.mod.sandboxOpenedDays = [...state.realOpenedDays];
        }
        persistRealOpenedDays();
      }
      state.justOpenedDay = validDay;
      freshlyOpened = true;
    } else {
      state.justOpenedDay = null;
    }

    notify();
    return { day: validDay, freshlyOpened };
  }

  /**
   * Marca un día como abierto (por defecto) o cerrado.
   * Opera sobre el sandbox si el Modo Moderador está activo, o sobre el progreso real
   * (con persistencia en localStorage) si el día está disponible en modo normal.
   * @param {number} day
   * @param {boolean} [shouldOpen=true]
   * @returns {{ opened: boolean }}
   */
  function markDayOpened(day, shouldOpen = true) {
    const validDay = normalizeDay(day);
    if (validDay === null) {
      return { opened: false };
    }

    const wantOpen = Boolean(shouldOpen);

    if (state.mod.enabled) {
      const exists = state.mod.sandboxOpenedDays.includes(validDay);
      if (wantOpen && !exists) {
        state.mod.sandboxOpenedDays = sanitizeDays([...state.mod.sandboxOpenedDays, validDay]);
        state.justOpenedDay = validDay;
        sandboxDirty = true;
        notify();
      } else if (!wantOpen && exists) {
        state.mod.sandboxOpenedDays = state.mod.sandboxOpenedDays.filter((d) => d !== validDay);
        if (state.justOpenedDay === validDay) {
          state.justOpenedDay = null;
        }
        sandboxDirty = true;
        notify();
      }
      return { opened: state.mod.sandboxOpenedDays.includes(validDay) };
    }

    if (!isDayAvailableToOpen(validDay)) {
      return { opened: state.realOpenedDays.includes(validDay) };
    }

    const exists = state.realOpenedDays.includes(validDay);
    if (wantOpen && !exists) {
      state.realOpenedDays = sanitizeDays([...state.realOpenedDays, validDay]);
      if (!sandboxDirty) {
        state.mod.sandboxOpenedDays = [...state.realOpenedDays];
      }
      state.justOpenedDay = validDay;
      persistRealOpenedDays();
      notify();
    } else if (!wantOpen && exists) {
      state.realOpenedDays = state.realOpenedDays.filter((d) => d !== validDay);
      if (!sandboxDirty) {
        state.mod.sandboxOpenedDays = [...state.realOpenedDays];
      }
      if (state.justOpenedDay === validDay) {
        state.justOpenedDay = null;
      }
      persistRealOpenedDays();
      notify();
    }

    return { opened: state.realOpenedDays.includes(validDay) };
  }

  /**
   * Alterna el estado abierto/cerrado de un día.
   * @param {number} day
   * @returns {{ opened: boolean }}
   */
  function toggleDayOpened(day) {
    const validDay = normalizeDay(day);
    if (validDay === null) {
      return { opened: false };
    }
    return markDayOpened(validDay, !isDayOpened(validDay));
  }

  function closeModal() {
    if (state.selectedDay === null && state.justOpenedDay === null) return;
    state.selectedDay = null;
    state.justOpenedDay = null;
    notify();
  }

  function setTab(tab) {
    if (!VALID_TABS.includes(tab) || state.activeTab === tab) return;
    state.activeTab = tab;
    notify();
  }

  function setCategoryFilter(cat) {
    if (!VALID_CATEGORIES.includes(cat) || state.categoryFilter === cat) return;
    state.categoryFilter = cat;
    notify();
  }

  function setFxMode(mode) {
    if (!VALID_FX_MODES.includes(mode)) return;
    const changed = state.fxMode !== mode;
    state.fxMode = mode;
    persistFxMode();
    if (changed) {
      notify();
    }
  }

  function cycleFxMode() {
    const idx = VALID_FX_MODES.indexOf(state.fxMode);
    const next = VALID_FX_MODES[(idx + 1) % VALID_FX_MODES.length];
    setFxMode(next);
    return next;
  }

  function setSoundEnabled(enabled) {
    const next = Boolean(enabled);
    const changed = state.soundEnabled !== next;
    state.soundEnabled = next;
    persistSoundEnabled();
    if (changed) {
      notify();
    }
    return state.soundEnabled;
  }

  function toggleSoundEnabled() {
    return setSoundEnabled(!state.soundEnabled);
  }

  function toggleModDrawer(force) {
    const next = typeof force === 'boolean' ? force : !state.mod.drawerOpen;
    if (state.mod.drawerOpen === next) return next;
    state.mod.drawerOpen = next;
    notify();
    return next;
  }

  function setModEnabled(enabled) {
    const next = Boolean(enabled);
    if (state.mod.enabled === next) return;
    if (next && !sandboxDirty) {
      state.mod.sandboxOpenedDays = [...state.realOpenedDays];
    }
    state.mod.enabled = next;
    state.justOpenedDay = null;
    notify();
  }

  function setSimulatedDay(day) {
    const parsed = Number(day);
    if (!Number.isFinite(parsed)) return;
    const clamped = Math.min(TOTAL_DAYS, Math.max(1, Math.trunc(parsed)));
    if (state.mod.simulatedDay === clamped) return;
    state.mod.simulatedDay = clamped;
    notify();
  }

  function setModUnlockAll(val) {
    const next = Boolean(val);
    if (state.mod.unlockAll === next) return;
    state.mod.unlockAll = next;
    notify();
  }

  function setModMysteryFuture(val) {
    const next = Boolean(val);
    if (state.mod.mysteryFuture === next) return;
    state.mod.mysteryFuture = next;
    notify();
  }

  function openAllSandbox() {
    state.mod.sandboxOpenedDays = CALENDAR_DAYS.map((entry) => entry.day);
    state.justOpenedDay = null;
    sandboxDirty = true;
    notify();
  }

  function openUntilDaySandbox(targetDay = state.mod.simulatedDay) {
    const parsed = Number(targetDay);
    const limit = Number.isFinite(parsed)
      ? Math.min(TOTAL_DAYS, Math.max(1, Math.trunc(parsed)))
      : state.mod.simulatedDay;
    state.mod.sandboxOpenedDays = CALENDAR_DAYS.filter((entry) => entry.day <= limit).map(
      (entry) => entry.day
    );
    state.justOpenedDay = null;
    sandboxDirty = true;
    notify();
  }

  function restoreSandboxInitial() {
    state.mod.sandboxOpenedDays = sanitizeDays(DEFAULT_OPENED_DAYS);
    state.justOpenedDay = null;
    sandboxDirty = true;
    notify();
  }

  function clearSandbox() {
    state.mod.sandboxOpenedDays = [];
    state.justOpenedDay = null;
    sandboxDirty = true;
    notify();
  }

  function applySandboxToReal() {
    state.realOpenedDays = sanitizeDays(state.mod.sandboxOpenedDays);
    state.justOpenedDay = null;
    sandboxDirty = false;
    persistRealOpenedDays();
    notify();
  }

  function restoreRealInitial() {
    state.realOpenedDays = sanitizeDays(DEFAULT_OPENED_DAYS);
    if (!sandboxDirty) {
      state.mod.sandboxOpenedDays = [...state.realOpenedDays];
    }
    state.justOpenedDay = null;
    persistRealOpenedDays();
    notify();
  }

  function getStats() {
    const activeSet = new Set(getActiveOpenedDays());
    const byCategory = {};

    for (const key of Object.keys(CATEGORIES)) {
      byCategory[key] = { opened: 0, total: 0 };
    }

    let ticketsTotal = 0;
    let ticketsOpened = 0;

    for (const item of CALENDAR_DAYS) {
      const opened = activeSet.has(item.day);
      if (byCategory[item.category]) {
        byCategory[item.category].total += 1;
        if (opened) {
          byCategory[item.category].opened += 1;
        }
      }
      const entries = Number(item.ticketEntries) || 0;
      ticketsTotal += entries;
      if (opened) {
        ticketsOpened += entries;
      }
    }

    const openedCount = activeSet.size;
    const percent = TOTAL_DAYS > 0 ? Math.round((openedCount / TOTAL_DAYS) * 100) : 0;

    return {
      openedCount,
      totalDays: TOTAL_DAYS,
      percent,
      ticketsTotal,
      ticketsOpened,
      byCategory,
      realOpenedCount: state.realOpenedDays.length,
      effectiveCurrentDay: getEffectiveCurrentDay(),
      realCurrentDay
    };
  }

  return {
    getState,
    subscribe,
    getEffectiveCurrentDay,
    getActiveOpenedDays,
    isDayOpened,
    isDayAvailableToOpen,
    selectDay,
    markDayOpened,
    toggleDayOpened,
    closeModal,
    setTab,
    setCategoryFilter,
    setFxMode,
    cycleFxMode,
    setSoundEnabled,
    toggleSoundEnabled,
    toggleModDrawer,
    setModEnabled,
    setSimulatedDay,
    setModUnlockAll,
    setModMysteryFuture,
    openAllSandbox,
    openUntilDaySandbox,
    restoreSandboxInitial,
    clearSandbox,
    applySandboxToReal,
    restoreRealInitial,
    getStats
  };
}

export const store = createStore();
