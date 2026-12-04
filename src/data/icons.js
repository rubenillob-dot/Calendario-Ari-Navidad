/**
 * Biblioteca de iconos SVG vectoriales para el Calendario de Adviento de ImArixu.
 * Todos los iconos comparten retícula 24x24 y trazo uniforme (1.75px),
 * excepto el logotipo oficial de Twitch que utiliza relleno limpio.
 */

const STROKE_ATTRS =
  'xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';

const FILL_ATTRS =
  'xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"';

function strokeIcon(body) {
  return `<svg ${STROKE_ATTRS}>${body}</svg>`;
}

function fillIcon(body) {
  return `<svg ${FILL_ATTRS}>${body}</svg>`;
}

export const ICONS = {
  twitch: fillIcon(
    '<path fill-rule="evenodd" clip-rule="evenodd" d="M4.785 2 2.5 5.429v14.142h4.571V22h2.286l2.429-2.429h3.428L21.5 13.286V2H4.785Zm15.001 10.571-2.857 2.858h-4.572l-2.428 2.428v-2.428H6.5V3.714h13.286v8.857Z"/><path d="M16.643 6.857h-1.714v4.857h1.714V6.857ZM12.071 6.857h-1.714v4.857h1.714V6.857Z"/>'
  ),

  snowflake: strokeIcon(
    '<path d="M12 2.5v19M4.5 7.25l15 9.5M19.5 7.25l-15 9.5"/><path d="M9.75 4.75 12 7l2.25-2.25M9.75 19.25 12 17l2.25 2.25M5.25 10.25 7.5 9l-.75-2.5M18.75 13.75 16.5 15l.75 2.5M18.75 10.25 16.5 9l.75-2.5M5.25 13.75 7.5 15l-.75 2.5"/>'
  ),

  star: strokeIcon(
    '<path d="m12 2.75 2.85 5.77 6.37.93-4.61 4.49 1.09 6.34L12 17.28l-5.7 3 1.09-6.34-4.61-4.49 6.37-.93L12 2.75Z"/>'
  ),

  sparkles: strokeIcon(
    '<path d="M12 3l1.65 4.85L18.5 9.5l-4.85 1.65L12 16l-1.65-4.85L5.5 9.5l4.85-1.65L12 3Z"/><path d="M19 15l.75 2.25L22 18l-2.25.75L19 21l-.75-2.25L16 18l2.25-.75L19 15Z"/><path d="M5 16.5l.55 1.45L7 18.5l-1.45.55L5 20.5l-.55-1.45L3 18.5l1.45-.55L5 16.5Z"/>'
  ),

  gift: strokeIcon(
    '<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v7.5A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V12"/><path d="M12 8v13"/><path d="M12 8H8.75a2.25 2.25 0 1 1 0-4.5C11 3.5 12 8 12 8Z"/><path d="M12 8h3.25a2.25 2.25 0 1 0 0-4.5C13 3.5 12 8 12 8Z"/>'
  ),

  crown: strokeIcon(
    '<path d="M3 17.5 4.75 7.5 9.25 11.5 12 5.5l2.75 6 4.5-4L21 17.5H3Z"/><path d="M4.5 20.5h15"/>'
  ),

  ticket: strokeIcon(
    '<path d="M3 8.5A1.5 1.5 0 0 1 4.5 7h15A1.5 1.5 0 0 1 21 8.5v1.75a1.75 1.75 0 0 0 0 3.5v1.75a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 15.5v-1.75a1.75 1.75 0 0 0 0-3.5V8.5Z"/><path d="M9.5 7v2M9.5 11v2M9.5 15v2"/><path d="M14.5 10.5l.6 1.2 1.3.2-.95.92.22 1.28-1.17-.61-1.17.61.22-1.28-.95-.92 1.3-.2.6-1.2Z"/>'
  ),

  gamepad: strokeIcon(
    '<path d="M6.5 7.5h11a4 4 0 0 1 3.92 3.22l.82 4.1A3 3 0 0 1 19.3 18.5a2.9 2.9 0 0 1-2.25-1.08l-1.5-1.92h-7.1l-1.5 1.92a2.9 2.9 0 0 1-2.25 1.08 3 3 0 0 1-2.94-3.68l.82-4.1A4 4 0 0 1 6.5 7.5Z"/><path d="M8 10v4M6 12h4"/><path d="M15.5 11h.01M17.5 13h.01"/>'
  ),

  pickaxe: strokeIcon(
    '<path d="M4.5 19.5 14.5 9.5"/><path d="M11.5 4.25c3.2.55 6.05 2.25 8.25 5.25-1.55-.4-3.15-.3-4.6.45l-1.15-1.15c.75-1.45.85-3.05.45-4.55Z"/><path d="M14.2 7.2 16.8 9.8"/><path d="M9.25 4.5a11.5 11.5 0 0 1 10.25 10.25"/>'
  ),

  music: strokeIcon(
    '<path d="M9 17.5V6.5l10-2v11"/><circle cx="6.75" cy="17.5" r="2.25"/><circle cx="16.75" cy="15.5" r="2.25"/>'
  ),

  palette: strokeIcon(
    '<path d="M12 3a9 9 0 0 0 0 18h1.25a2.25 2.25 0 0 0 1.6-3.84 1.75 1.75 0 0 1 1.24-2.98H17.5A3.5 3.5 0 0 0 21 10.68 8.95 8.95 0 0 0 12 3Z"/><path d="M7.5 10.5h.01M10.5 7.5h.01M14.5 7.5h.01M16.5 10.5h.01"/>'
  ),

  shield: strokeIcon(
    '<path d="M12 3 4.5 6.25v5.5c0 4.65 3.15 8.25 7.5 9.5 4.35-1.25 7.5-4.85 7.5-9.5v-5.5L12 3Z"/><path d="m9.25 12 2 2 3.75-4"/>'
  ),

  users: strokeIcon(
    '<path d="M15.5 20v-1.75a3.5 3.5 0 0 0-3.5-3.5H7a3.5 3.5 0 0 0-3.5 3.5V20"/><circle cx="9.5" cy="8.25" r="3.25"/><path d="M20.5 20v-1.75a3.5 3.5 0 0 0-2.5-3.35"/><path d="M14.75 5.2a3.25 3.25 0 0 1 0 6.1"/>'
  ),

  trophy: strokeIcon(
    '<path d="M7.5 4h9v5.25a4.5 4.5 0 0 1-9 0V4Z"/><path d="M7.5 6H4.5v1.75A3.25 3.25 0 0 0 7.75 11"/><path d="M16.5 6h3v1.75A3.25 3.25 0 0 1 16.25 11"/><path d="M12 13.75V18"/><path d="M8.25 20.5h7.5l-.75-2.5h-6l-.75 2.5Z"/>'
  ),

  flame: strokeIcon(
    '<path d="M12.25 2.75c.65 2.9-.75 4.7-2.2 6.15-1.35 1.35-2.55 2.85-2.55 5.1a4.75 4.75 0 0 0 9.5 0c0-3.5-2.1-6.15-4.75-11.25Z"/><path d="M12 18.75a2.1 2.1 0 0 1-2.1-2.1c0-1.15.8-1.95 2.1-3.15 1.3 1.2 2.1 2 2.1 3.15a2.1 2.1 0 0 1-2.1 2.1Z"/>'
  ),

  dice: strokeIcon(
    '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8.25 8.25h.01M15.75 8.25h.01M12 12h.01M8.25 15.75h.01M15.75 15.75h.01"/>'
  ),

  lock: strokeIcon(
    '<rect x="4.5" y="11" width="15" height="9.5" rx="2"/><path d="M8 11V7.75a4 4 0 0 1 8 0V11"/><path d="M12 15.25v1.5"/>'
  ),

  check: strokeIcon('<path d="m4.5 12.75 5 5 10-10.5"/>'),

  copy: strokeIcon(
    '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5"/>'
  ),

  external: strokeIcon(
    '<path d="M14.5 4.5h5v5"/><path d="M10.5 13.5 19.5 4.5"/><path d="M18.5 13.5v5a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 18.5V7a1.5 1.5 0 0 1 1.5-1.5h5"/>'
  ),

  sliders: strokeIcon(
    '<path d="M4 6.5h9M17 6.5h3M4 12h3M11 12h9M4 17.5h11M19 17.5h1"/><circle cx="15" cy="6.5" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="17.5" r="2"/>'
  ),

  eye: strokeIcon(
    '<path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.75"/>'
  ),

  rotate: strokeIcon(
    '<path d="M4 12a8 8 0 1 0 2.35-5.65L4 8.7"/><path d="M4 4.25V8.7h4.45"/>'
  ),

  chevronLeft: strokeIcon('<path d="m14.75 6-6 6 6 6"/>'),

  chevronRight: strokeIcon('<path d="m9.25 6 6 6-6 6"/>'),

  close: strokeIcon('<path d="m6 6 12 12M18 6 6 18"/>'),

  calendar: strokeIcon(
    '<rect x="3.5" y="4.75" width="17" height="15.75" rx="2"/><path d="M8 2.75v3.5M16 2.75v3.5M3.5 9.5h17"/><path d="M8.5 13.25h.01M12 13.25h.01M15.5 13.25h.01M8.5 16.75h.01M12 16.75h.01"/>'
  ),

  book: strokeIcon(
    '<path d="M12 6.5c-2-1.75-5.25-2-8-1.5v13.5c2.75-.5 6-.25 8 1.5 2-1.75 5.25-2 8-1.5V5c-2.75-.5-6-.25-8 1.5Z"/><path d="M12 6.5V20"/>'
  ),

  bell: strokeIcon(
    '<path d="M6.25 16.5h11.5l-1.35-2.1A4 4 0 0 1 15.75 12v-1.75a3.75 3.75 0 1 0-7.5 0V12a4 4 0 0 1-.65 2.4l-1.35 2.1Z"/><path d="M10.25 19.25a2 2 0 0 0 3.5 0"/><path d="M12 4.25V3"/>'
  ),

  candy: strokeIcon(
    '<path d="M14.75 8.5a2.75 2.75 0 1 0-5.5 0V19a1.75 1.75 0 1 1-3.5 0V8.5a6.25 6.25 0 1 1 12.5 0 1.75 1.75 0 1 1-3.5 0Z"/><path d="M5.75 12.5 9.25 11M5.75 16.5 9.25 15M12 2.5l1.25 3.25"/>'
  ),

  tree: strokeIcon(
    '<path d="M12 3.25 6.5 10.5h3L5.25 16.75h13.5L14.5 10.5h3L12 3.25Z"/><path d="M12 16.75V21M9.5 21h5"/>'
  ),

  wand: strokeIcon(
    '<path d="M4.25 19.75 15.5 8.5"/><path d="m13 7 4 4"/><path d="M15.5 3.25v1.5M19.75 7.5h1.5M18.75 4.25l1-1M18.75 10.75l1 1M12.25 4.25l-1-1"/>'
  ),

  video: strokeIcon(
    '<rect x="3" y="6.5" width="12.5" height="11" rx="2"/><path d="m15.5 10.25 5.5-2.75v9l-5.5-2.75v-3.5Z"/>'
  ),

  target: strokeIcon(
    '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.75"/><circle cx="12" cy="12" r="1.25"/>'
  ),

  heart: strokeIcon(
    '<path d="M12 20s-7.5-4.7-7.5-10.25A4.5 4.5 0 0 1 12 6.65a4.5 4.5 0 0 1 7.5 3.1C19.5 15.3 12 20 12 20Z"/>'
  ),
};

function escapeAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

/**
 * Renderiza un icono SVG seguro por nombre con clases CSS opcionales.
 * @param {keyof typeof ICONS} name
 * @param {string} [className='']
 * @returns {string}
 */
export function renderIcon(name, className = '') {
  const svg = ICONS[name] || ICONS.sparkles;
  const trimmed = String(className || '').trim();
  if (!trimmed) {
    return svg;
  }
  const safeClass = escapeAttr(trimmed);
  return svg.replace('<svg ', `<svg class="${safeClass}" `);
}
