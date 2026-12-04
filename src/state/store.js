/**
 * Estado reactivo centralizado del Calendario de Adviento Navideño de ImArixu.
 * Gestiona progreso real persistido en localStorage, preferencias de efectos visuales,
 * cálculo de fecha efectiva de diciembre y sandbox aislado del Modo Preview / Moderador.
 */

import { CALENDAR_DAYS, CHANNEL_INFO, PRIZE_CATEGORIES } from '../data/calendarDays.js';

export const STORAGE_KEYS = Object.freeze({
  OPENED_DAYS: 'imarixu_advent_opened_v1',
  FX_MODE: 'imarixu_advent_fx_v1',
});

const TOTAL_DAYS = CALENDAR_DAYS.length || 24;
const DECEMBER_MONTH_INDEX =
  typeof CHANNEL_INFO?.monthIndex === 'number' ? CHANNEL_INFO.monthIndex : 11;

const VALID_TABS = new Set(['calendar', 'prizes', 'subs']);
const VALID_CATEGORIES = new Set(['all', ...Object.keys(PRIZE_CATEGORIES)]);
const VALID_FX_MODES = ['full', 'soft', 'off'];
const VALID_FX_MODE_SET = new Set(VALID_FX_MODES);
const VALID_STATUS_OVERRIDES = new Set(['none', 'locked', 'today', 'opened']);

const DAY_LOOKUP = new Map(CALENDAR_DAYS.map((entry) => [entry.day, entry]));
const TOTAL_TICKET_ENTRIES = CALENDAR_DAYS.reduce(
  (sum, entry) => sum + (Number(entry.ticketEntries) || 0),
  0,
);
const CATEGORY_IDS = Object.keys(PRIZE_CATEGORIES);

function isValidDay(day) {
  return Number.isInteger(day) && day >= 1 && day <= TOTAL_DAYS;
}

function sanitizeOpenedDays(raw) {
  if (!Array.isArray(raw)) {
    return [];
  }
  const unique = new Set();
  for (const item of raw) {
    const num = Number(item);
    if (Number.isInteger(num) && num >= 1 && num <= TOTAL_DAYS) {
      unique.add(num);
    }
  }
  return Array.from(unique).sort((a, b) => a - b);
}

function getDefaultFxMode() {
  try {
    if (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'soft';
    }
  } catch {
    // Entorno sin matchMedia disponible
  }
  return 'full';
}

function safeReadStorage(key) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return null;
    }
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeWriteStorage(key, value) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return false;
    }
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function loadRealOpenedDays() {
  const raw = safeReadStorage(STORAGE_KEYS.OPENED_DAYS);
  if (!raw) {
    return [];
  }
  try {
    return sanitizeOpenedDays(JSON.parse(raw));
  } catch {
    return [];
  }
}

function persistRealOpenedDays(days) {
  const sanitized = sanitizeOpenedDays(days);
  safeWriteStorage(STORAGE_KEYS.OPENED_DAYS, JSON.stringify(sanitized));
  return sanitized;
}

function loadFxMode() {
  const raw = safeReadStorage(STORAGE_KEYS.FX_MODE);
  if (raw && VALID_FX_MODE_SET.has(raw)) {
    return raw;
  }
  return getDefaultFxMode();
}

function persistFxMode(mode) {
  safeWriteStorage(STORAGE_KEYS.FX_MODE, mode);
}

/**
 * Calcula el día actual del calendario en base a la fecha real.
 * - En diciembre (mes 11): devuelve un entero entre 1 y 24.
 * - Antes de diciembre (meses 0..10): devuelve 0 (pre-evento).
 */
export function computeRealCurrentDay(date = new Date()) {
  const targetDate = date instanceof Date && !Number.isNaN(date.getTime()) ? date : new Date();
  const month = targetDate.getMonth();

  if (month === DECEMBER_MONTH_INDEX) {
    return Math.min(TOTAL_DAYS, Math.max(1, targetDate.getDate()));
  }
  if (month < DECEMBER_MONTH_INDEX) {
    return 0;
  }
  return TOTAL_DAYS;
}

export function createStore({ now = () => new Date() } = {}) {
  const initialRealCurrentDay = computeRealCurrentDay(now());
  const initialRealOpenedDays = loadRealOpenedDays();

  const state = {
    activeTab: 'calendar',
    categoryFilter: 'all',
    fxMode: loadFxMode(),
    realOpenedDays: initialRealOpenedDays,
    selectedDay: null,
    justOpenedDay: null,
    mod: {
      drawerOpen: false,
      enabled: false,
      simulatedDay: initialRealCurrentDay === 0 ? 12 : initialRealCurrentDay,
      unlockAll: true,
      inspectStatusOverride: 'none',
      sandboxOpenedDays: [...initialRealOpenedDays],
    },
  };

  let sandboxModified = false;
  const listeners = new Set();

  function getRealCurrentDay() {
    return computeRealCurrentDay(now());
  }

  function getState() {
    return {
      activeTab: state.activeTab,
      categoryFilter: state.categoryFilter,
      fxMode: state.fxMode,
      realOpenedDays: [...state.realOpenedDays],
      selectedDay: state.selectedDay,
      justOpenedDay: state.justOpenedDay,
      mod: {
        drawerOpen: state.mod.drawerOpen,
        enabled: state.mod.enabled,
        simulatedDay: state.mod.simulatedDay,
        unlockAll: state.mod.unlockAll,
        inspectStatusOverride: state.mod.inspectStatusOverride,
        sandboxOpenedDays: [...state.mod.sandboxOpenedDays],
      },
    };
  }

  function notify() {
    const snapshot = getState();
    for (const listener of listeners) {
      try {
        listener(snapshot);
      } catch (error) {
        console.error('[store] Error en suscriptor:', error);
      }
    }
  }

  function subscribe(fn) {
    if (typeof fn !== 'function') {
      throw new TypeError('store.subscribe requiere una función listener.');
    }
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  }

  function getEffectiveCurrentDay() {
    return state.mod.enabled ? state.mod.simulatedDay : getRealCurrentDay();
  }

  function getActiveOpenedDays() {
    return state.mod.enabled ? [...state.mod.sandboxOpenedDays] : [...state.realOpenedDays];
  }

  function getDayStatus(day) {
    const dayNum = Number(day);
    if (!isValidDay(dayNum)) {
      return 'locked';
    }

    if (state.mod.enabled && state.mod.inspectStatusOverride !== 'none') {
      return state.mod.inspectStatusOverride;
    }

    const activeOpened = state.mod.enabled ? state.mod.sandboxOpenedDays : state.realOpenedDays;
    if (activeOpened.includes(dayNum)) {
      return 'opened';
    }

    const effectiveCurrentDay = getEffectiveCurrentDay();
    if (dayNum === effectiveCurrentDay) {
      return 'today';
    }
    if (dayNum < effectiveCurrentDay) {
      return 'available';
    }
    return 'locked';
  }

  function canOpenDay(day) {
    const dayNum = Number(day);
    if (!isValidDay(dayNum)) {
      return false;
    }
    return getDayStatus(dayNum) !== 'locked' || (state.mod.enabled && state.mod.unlockAll);
  }

  function openDay(day, { previewOnly = false } = {}) {
    const dayNum = Number(day);
    if (!isValidDay(dayNum)) {
      return { opened: false, reason: 'invalid' };
    }

    if (!previewOnly && !canOpenDay(dayNum)) {
      return { opened: false, reason: 'locked' };
    }

    if (previewOnly) {
      state.selectedDay = dayNum;
      state.justOpenedDay = null;
      notify();
      return { opened: true, freshlyOpened: false };
    }

    let freshlyOpened = false;

    if (state.mod.enabled) {
      if (!state.mod.sandboxOpenedDays.includes(dayNum)) {
        state.mod.sandboxOpenedDays = sanitizeOpenedDays([
          ...state.mod.sandboxOpenedDays,
          dayNum,
        ]);
        sandboxModified = true;
        freshlyOpened = true;
      }
    } else if (!state.realOpenedDays.includes(dayNum)) {
      state.realOpenedDays = persistRealOpenedDays([...state.realOpenedDays, dayNum]);
      freshlyOpened = true;
    }

    state.selectedDay = dayNum;
    state.justOpenedDay = freshlyOpened ? dayNum : null;
    notify();

    return { opened: true, freshlyOpened };
  }

  function toggleDayOpenedInSandbox(day) {
    const dayNum = Number(day);
    if (!isValidDay(dayNum) || !state.mod.enabled) {
      return false;
    }

    const exists = state.mod.sandboxOpenedDays.includes(dayNum);
    if (exists) {
      state.mod.sandboxOpenedDays = state.mod.sandboxOpenedDays.filter((d) => d !== dayNum);
      if (state.justOpenedDay === dayNum) {
        state.justOpenedDay = null;
      }
    } else {
      state.mod.sandboxOpenedDays = sanitizeOpenedDays([
        ...state.mod.sandboxOpenedDays,
        dayNum,
      ]);
    }

    sandboxModified = true;
    notify();
    return !exists;
  }

  function closeModal() {
    if (state.selectedDay === null && state.justOpenedDay === null) {
      return;
    }
    state.selectedDay = null;
    state.justOpenedDay = null;
    notify();
  }

  function setTab(tab) {
    if (!VALID_TABS.has(tab) || state.activeTab === tab) {
      return;
    }
    state.activeTab = tab;
    notify();
  }

  function setCategoryFilter(category) {
    if (!VALID_CATEGORIES.has(category) || state.categoryFilter === category) {
      return;
    }
    state.categoryFilter = category;
    notify();
  }

  function setFxMode(mode) {
    if (!VALID_FX_MODE_SET.has(mode) || state.fxMode === mode) {
      return;
    }
    state.fxMode = mode;
    persistFxMode(mode);
    notify();
  }

  function cycleFxMode() {
    const currentIndex = VALID_FX_MODES.indexOf(state.fxMode);
    const nextMode = VALID_FX_MODES[(currentIndex + 1) % VALID_FX_MODES.length];
    setFxMode(nextMode);
    return nextMode;
  }

  function toggleModDrawer(force) {
    const next = typeof force === 'boolean' ? force : !state.mod.drawerOpen;
    if (state.mod.drawerOpen === next) {
      return;
    }
    state.mod.drawerOpen = next;
    notify();
  }

  function setModEnabled(enabled) {
    const next = Boolean(enabled);
    if (state.mod.enabled === next) {
      return;
    }

    if (next && !sandboxModified) {
      state.mod.sandboxOpenedDays = [...state.realOpenedDays];
    }

    state.mod.enabled = next;
    state.justOpenedDay = null;
    notify();
  }

  function setSimulatedDay(day) {
    const parsed = Math.trunc(Number(day));
    if (Number.isNaN(parsed)) {
      return;
    }
    const clamped = Math.min(TOTAL_DAYS, Math.max(0, parsed));
    if (state.mod.simulatedDay === clamped) {
      return;
    }
    state.mod.simulatedDay = clamped;
    notify();
  }

  function setModUnlockAll(val) {
    const next = Boolean(val);
    if (state.mod.unlockAll === next) {
      return;
    }
    state.mod.unlockAll = next;
    notify();
  }

  function setInspectStatusOverride(val) {
    if (!VALID_STATUS_OVERRIDES.has(val) || state.mod.inspectStatusOverride === val) {
      return;
    }
    state.mod.inspectStatusOverride = val;
    notify();
  }

  function openAllSandbox() {
    state.mod.sandboxOpenedDays = Array.from({ length: TOTAL_DAYS }, (_, idx) => idx + 1);
    sandboxModified = true;
    notify();
  }

  function resetSandbox() {
    state.mod.sandboxOpenedDays = [];
    sandboxModified = true;
    if (state.mod.enabled) {
      state.justOpenedDay = null;
    }
    notify();
  }

  function applySandboxToReal() {
    state.realOpenedDays = persistRealOpenedDays(state.mod.sandboxOpenedDays);
    sandboxModified = false;
    notify();
  }

  function resetRealProgress() {
    state.realOpenedDays = persistRealOpenedDays([]);
    if (!sandboxModified) {
      state.mod.sandboxOpenedDays = [];
    }
    if (!state.mod.enabled) {
      state.justOpenedDay = null;
    }
    notify();
  }

  function getStats() {
    const activeOpened = state.mod.enabled ? state.mod.sandboxOpenedDays : state.realOpenedDays;
    const openedCount = activeOpened.length;
    const percent = Math.round((openedCount / TOTAL_DAYS) * 100);

    const unlockedDaysByCategory = {};
    for (const categoryId of CATEGORY_IDS) {
      unlockedDaysByCategory[categoryId] = 0;
    }

    let ticketEntriesUnlocked = 0;
    for (const dayNum of activeOpened) {
      const entry = DAY_LOOKUP.get(dayNum);
      if (!entry) {
        continue;
      }
      if (entry.category && Object.prototype.hasOwnProperty.call(unlockedDaysByCategory, entry.category)) {
        unlockedDaysByCategory[entry.category] += 1;
      }
      ticketEntriesUnlocked += Number(entry.ticketEntries) || 0;
    }

    const realCurrentDay = getRealCurrentDay();
    const effectiveCurrentDay = state.mod.enabled ? state.mod.simulatedDay : realCurrentDay;

    return {
      openedCount,
      totalDays: TOTAL_DAYS,
      percent,
      ticketEntriesUnlocked,
      totalTicketEntries: TOTAL_TICKET_ENTRIES,
      unlockedDaysByCategory,
      realCurrentDay,
      effectiveCurrentDay,
      realOpenedCount: state.realOpenedDays.length,
    };
  }

  return {
    getState,
    subscribe,
    getEffectiveCurrentDay,
    getActiveOpenedDays,
    getDayStatus,
    canOpenDay,
    openDay,
    toggleDayOpenedInSandbox,
    closeModal,
    setTab,
    setCategoryFilter,
    setFxMode,
    cycleFxMode,
    toggleModDrawer,
    setModEnabled,
    setSimulatedDay,
    setModUnlockAll,
    setInspectStatusOverride,
    openAllSandbox,
    resetSandbox,
    applySandboxToReal,
    resetRealProgress,
    getStats,
  };
}

export const store = createStore();
