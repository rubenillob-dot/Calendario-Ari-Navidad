/**
 * Motor de sonidos navideños procedurales (Web Audio API) para el
 * Calendario de Adviento Navideño de ImArixu.
 * 100% autónomo (sin archivos externos), con selección aleatoria sin
 * repetición consecutiva y envolventes suaves de campanillas y cascabeles.
 */

const NOTE = Object.freeze({
  C4: 261.63,
  G4: 392.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  Ds5: 622.25,
  E5: 659.25,
  F5: 698.46,
  Fs5: 739.99,
  G5: 783.99,
  A5: 880.0,
  B5: 987.77,
  C6: 1046.5,
  D6: 1174.66,
  E6: 1318.51,
  G6: 1567.98,
  C7: 2093.0
});

let sharedAudioCtx = null;
let sharedNoiseBuffer = null;
let lastPlayedSoundId = null;

/**
 * Obtiene o inicializa de forma segura el AudioContext compartido.
 * Debe invocarse dentro de un gesto del usuario (click/keydown).
 * @returns {AudioContext | null}
 */
function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (typeof AudioCtx !== 'function') return null;

  try {
    if (!sharedAudioCtx || sharedAudioCtx.state === 'closed') {
      sharedAudioCtx = new AudioCtx();
      sharedNoiseBuffer = null;
    }
    if (sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume().catch(() => {});
    }
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

/**
 * Crea un buffer reutilizable de ruido blanco para los cascabeles.
 * @param {AudioContext} ctx
 * @returns {AudioBuffer}
 */
function getNoiseBuffer(ctx) {
  if (sharedNoiseBuffer && sharedNoiseBuffer.sampleRate === ctx.sampleRate) {
    return sharedNoiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 0.6);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }
  sharedNoiseBuffer = buffer;
  return buffer;
}

/**
 * Crea una salida maestra con compresor suave para evitar distorsión.
 * @param {AudioContext} ctx
 * @param {number} [masterVolume=0.34]
 * @returns {GainNode}
 */
function createMasterBus(ctx, masterVolume = 0.34) {
  const master = ctx.createGain();
  master.gain.value = masterVolume;

  if (typeof ctx.createDynamicsCompressor === 'function') {
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -14;
    compressor.knee.value = 18;
    compressor.ratio.value = 4;
    compressor.attack.value = 0.004;
    compressor.release.value = 0.16;
    master.connect(compressor);
    compressor.connect(ctx.destination);
  } else {
    master.connect(ctx.destination);
  }

  return master;
}

/**
 * Sintetiza una nota cristalina de celesta / campanilla navideña.
 * @param {AudioContext} ctx
 * @param {AudioNode} dest
 * @param {number} freq
 * @param {number} startTime
 * @param {number} duration
 * @param {number} [volume=0.32]
 */
function playBellNote(ctx, dest, freq, startTime, duration, volume = 0.32) {
  if (!Number.isFinite(freq) || freq <= 0) return;
  const safeDur = Math.max(0.08, duration);

  const noteGain = ctx.createGain();
  noteGain.gain.setValueAtTime(0.0001, startTime);
  noteGain.gain.linearRampToValueAtTime(volume, startTime + 0.007);
  noteGain.gain.exponentialRampToValueAtTime(Math.max(0.0001, volume * 0.28), startTime + safeDur * 0.38);
  noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + safeDur);
  noteGain.connect(dest);

  // Fundamental cálida
  const oscMain = ctx.createOscillator();
  oscMain.type = 'sine';
  oscMain.frequency.setValueAtTime(freq, startTime);
  oscMain.connect(noteGain);
  oscMain.start(startTime);
  oscMain.stop(startTime + safeDur + 0.03);

  // Armónico de octava (brillo de celesta)
  const overtoneGain = ctx.createGain();
  overtoneGain.gain.setValueAtTime(0.0001, startTime);
  overtoneGain.gain.linearRampToValueAtTime(volume * 0.24, startTime + 0.005);
  overtoneGain.gain.exponentialRampToValueAtTime(0.0001, startTime + safeDur * 0.55);
  overtoneGain.connect(dest);

  const oscOct = ctx.createOscillator();
  oscOct.type = 'triangle';
  oscOct.frequency.setValueAtTime(freq * 2, startTime);
  oscOct.connect(overtoneGain);
  oscOct.start(startTime);
  oscOct.stop(startTime + safeDur * 0.6 + 0.02);

  // Destello metálico de campanilla (parcial agudo breve)
  const chimeGain = ctx.createGain();
  chimeGain.gain.setValueAtTime(0.0001, startTime);
  chimeGain.gain.linearRampToValueAtTime(volume * 0.11, startTime + 0.003);
  chimeGain.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.min(0.24, safeDur * 0.35));
  chimeGain.connect(dest);

  const oscChime = ctx.createOscillator();
  oscChime.type = 'sine';
  oscChime.frequency.setValueAtTime(freq * 2.998, startTime);
  oscChime.connect(chimeGain);
  oscChime.start(startTime);
  oscChime.stop(startTime + Math.min(0.26, safeDur * 0.4) + 0.02);
}

/**
 * Acompañamiento suave de caja de música / arpa invernal.
 * @param {AudioContext} ctx
 * @param {AudioNode} dest
 * @param {number} freq
 * @param {number} startTime
 * @param {number} duration
 * @param {number} [volume=0.14]
 */
function playWarmTone(ctx, dest, freq, startTime, duration, volume = 0.14) {
  const safeDur = Math.max(0.12, duration);
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1450, startTime);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + safeDur);

  const osc = ctx.createOscillator();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, startTime);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(dest);

  osc.start(startTime);
  osc.stop(startTime + safeDur + 0.03);
}

/**
 * Sintetiza una sacudida realista de cascabeles navideños (sleigh bells).
 * @param {AudioContext} ctx
 * @param {AudioNode} dest
 * @param {number} startTime
 * @param {number} [duration=0.22]
 * @param {number} [intensity=0.26]
 */
function playSleighShake(ctx, dest, startTime, duration = 0.22, intensity = 0.26) {
  const noiseSrc = ctx.createBufferSource();
  noiseSrc.buffer = getNoiseBuffer(ctx);

  const highpass = ctx.createBiquadFilter();
  highpass.type = 'highpass';
  highpass.frequency.setValueAtTime(3600, startTime);

  const bandpass = ctx.createBiquadFilter();
  bandpass.type = 'bandpass';
  bandpass.frequency.setValueAtTime(6800, startTime);
  bandpass.Q.value = 1.9;

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.0001, startTime);
  noiseGain.gain.linearRampToValueAtTime(intensity * 0.65, startTime + 0.012);
  noiseGain.gain.exponentialRampToValueAtTime(intensity * 0.28, startTime + duration * 0.45);
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  noiseSrc.connect(highpass);
  highpass.connect(bandpass);
  bandpass.connect(noiseGain);
  noiseGain.connect(dest);

  noiseSrc.start(startTime);
  noiseSrc.stop(startTime + duration + 0.03);

  // Parciales metálicos inarmónicos típicos de cascabeles
  const bellPartials = [3140, 4210, 5580, 6940];
  bellPartials.forEach((freq, idx) => {
    const offset = idx * 0.014;
    const partialDur = Math.max(0.06, duration * 0.65);
    const pGain = ctx.createGain();
    pGain.gain.setValueAtTime(0.0001, startTime + offset);
    pGain.gain.linearRampToValueAtTime(intensity * 0.14, startTime + offset + 0.004);
    pGain.gain.exponentialRampToValueAtTime(0.0001, startTime + offset + partialDur);
    pGain.connect(dest);

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq + (Math.random() - 0.5) * 90, startTime + offset);
    osc.connect(pGain);
    osc.start(startTime + offset);
    osc.stop(startTime + offset + partialDur + 0.02);
  });
}

/**
 * Pequeño destello ascendente al destapar el regalo.
 * @param {AudioContext} ctx
 * @param {AudioNode} dest
 * @param {number} startTime
 */
function playGiftSparkle(ctx, dest, startTime) {
  const notes = [NOTE.C6, NOTE.E6, NOTE.G6];
  notes.forEach((freq, idx) => {
    playBellNote(ctx, dest, freq, startTime + idx * 0.038, 0.22, 0.12);
  });
}

/**
 * Catálogo de melodías y efectos navideños aleatorios al abrir un regalo.
 */
export const CHRISTMAS_SOUNDS = Object.freeze([
  {
    id: 'jingle-bells',
    label: 'Cascabeles · Jingle Bells',
    play(ctx, dest, t) {
      // Motivo clásico: E E E | E G C D E
      const melody = [
        [NOTE.E5, 0.0, 0.18, 0.3],
        [NOTE.E5, 0.14, 0.18, 0.3],
        [NOTE.E5, 0.28, 0.34, 0.34],
        [NOTE.E5, 0.54, 0.18, 0.3],
        [NOTE.G5, 0.68, 0.22, 0.33],
        [NOTE.C5, 0.84, 0.24, 0.3],
        [NOTE.D5, 1.0, 0.18, 0.3],
        [NOTE.E5, 1.12, 0.65, 0.36]
      ];
      for (const [freq, offset, dur, vol] of melody) {
        playBellNote(ctx, dest, freq, t + offset, dur, vol);
      }
      playWarmTone(ctx, dest, NOTE.C4, t + 0.0, 0.55, 0.12);
      playWarmTone(ctx, dest, NOTE.C4, t + 1.12, 0.65, 0.14);
      playWarmTone(ctx, dest, NOTE.G4, t + 1.12, 0.65, 0.11);
      playSleighShake(ctx, dest, t + 0.0, 0.18, 0.24);
      playSleighShake(ctx, dest, t + 0.28, 0.22, 0.26);
      playSleighShake(ctx, dest, t + 1.12, 0.3, 0.3);
    }
  },
  {
    id: 'sleigh-bells',
    label: 'Trineo de Papá Noel',
    play(ctx, dest, t) {
      // Cascabeles festivos + arpegio brillante Cmaj9
      playSleighShake(ctx, dest, t + 0.0, 0.24, 0.3);
      playSleighShake(ctx, dest, t + 0.24, 0.22, 0.26);
      playSleighShake(ctx, dest, t + 0.52, 0.36, 0.32);

      const arpeggio = [NOTE.C5, NOTE.E5, NOTE.G5, NOTE.B5, NOTE.D6, NOTE.E6, NOTE.G6];
      arpeggio.forEach((freq, idx) => {
        playBellNote(ctx, dest, freq, t + 0.08 + idx * 0.085, 0.58, 0.28);
      });
      playWarmTone(ctx, dest, NOTE.C4, t + 0.08, 0.9, 0.13);
      playWarmTone(ctx, dest, NOTE.G4, t + 0.18, 0.9, 0.11);
    }
  },
  {
    id: 'we-wish-you',
    label: 'We Wish You a Merry Christmas',
    play(ctx, dest, t) {
      // Frase icónica: D G G A G F# E E -> G brillante
      const melody = [
        [NOTE.D5, 0.0, 0.22, 0.28],
        [NOTE.G5, 0.17, 0.26, 0.33],
        [NOTE.G5, 0.37, 0.16, 0.28],
        [NOTE.A5, 0.49, 0.16, 0.3],
        [NOTE.G5, 0.61, 0.16, 0.3],
        [NOTE.Fs5, 0.73, 0.18, 0.29],
        [NOTE.E5, 0.86, 0.26, 0.3],
        [NOTE.G5, 1.06, 0.68, 0.36]
      ];
      for (const [freq, offset, dur, vol] of melody) {
        playBellNote(ctx, dest, freq, t + offset, dur, vol);
      }
      playWarmTone(ctx, dest, NOTE.G4, t + 0.17, 0.65, 0.12);
      playWarmTone(ctx, dest, NOTE.B4, t + 1.06, 0.68, 0.12);
      playBellNote(ctx, dest, NOTE.B5, t + 1.09, 0.62, 0.2);
      playSleighShake(ctx, dest, t + 1.06, 0.28, 0.24);
    }
  },
  {
    id: 'deck-the-halls',
    label: 'Deck the Halls · Campanillas',
    play(ctx, dest, t) {
      // Motivo alegre: G F E D C D E C
      const melody = [
        [NOTE.G5, 0.0, 0.3, 0.34],
        [NOTE.F5, 0.22, 0.16, 0.29],
        [NOTE.E5, 0.34, 0.22, 0.31],
        [NOTE.D5, 0.5, 0.2, 0.29],
        [NOTE.C5, 0.66, 0.22, 0.31],
        [NOTE.D5, 0.82, 0.2, 0.3],
        [NOTE.E5, 0.97, 0.22, 0.32],
        [NOTE.C5, 1.13, 0.62, 0.35]
      ];
      for (const [freq, offset, dur, vol] of melody) {
        playBellNote(ctx, dest, freq, t + offset, dur, vol);
      }
      playWarmTone(ctx, dest, NOTE.C4, t + 0.0, 0.6, 0.12);
      playWarmTone(ctx, dest, NOTE.C4, t + 1.13, 0.62, 0.14);
      playGiftSparkle(ctx, dest, t + 1.14);
      playSleighShake(ctx, dest, t + 1.13, 0.26, 0.25);
    }
  },
  {
    id: 'sugar-plum',
    label: 'Hada de Azúcar · Cascanueces',
    play(ctx, dest, t) {
      // Motivo cristalino de celesta de El Cascanueces
      const melody = [
        [NOTE.G5, 0.0, 0.18, 0.3],
        [NOTE.E5, 0.13, 0.18, 0.28],
        [NOTE.G5, 0.26, 0.26, 0.33],
        [NOTE.Fs5, 0.48, 0.22, 0.31],
        [NOTE.Ds5, 0.66, 0.22, 0.29],
        [NOTE.E5, 0.84, 0.45, 0.34]
      ];
      for (const [freq, offset, dur, vol] of melody) {
        playBellNote(ctx, dest, freq, t + offset, dur, vol);
      }
      // Cascada mágica final en Mi
      const tail = [NOTE.E5, NOTE.G5, NOTE.B5, NOTE.E6];
      tail.forEach((freq, idx) => {
        playBellNote(ctx, dest, freq, t + 0.96 + idx * 0.065, 0.56, 0.22);
      });
      playSleighShake(ctx, dest, t + 0.98, 0.25, 0.18);
    }
  },
  {
    id: 'christmas-magic',
    label: 'Estrella Mágica de Navidad',
    play(ctx, dest, t) {
      // Fanfarria brillante de estrella invernal al destapar regalo
      playSleighShake(ctx, dest, t + 0.0, 0.22, 0.24);
      const fanfare = [
        [NOTE.C5, 0.0, 0.24, 0.28],
        [NOTE.E5, 0.09, 0.26, 0.3],
        [NOTE.G5, 0.18, 0.3, 0.32],
        [NOTE.C6, 0.29, 0.44, 0.36],
        [NOTE.E6, 0.44, 0.48, 0.32],
        [NOTE.G6, 0.58, 0.68, 0.32],
        [NOTE.C7, 0.74, 0.78, 0.24]
      ];
      for (const [freq, offset, dur, vol] of fanfare) {
        playBellNote(ctx, dest, freq, t + offset, dur, vol);
      }
      playWarmTone(ctx, dest, NOTE.C4, t + 0.0, 0.95, 0.13);
      playWarmTone(ctx, dest, NOTE.G4, t + 0.29, 0.95, 0.12);
      playSleighShake(ctx, dest, t + 0.58, 0.34, 0.28);
    }
  }
]);

/**
 * Elige un sonido navideño al azar evitando repetir el inmediatamente anterior.
 * @param {string} [forceSoundId]
 * @returns {(typeof CHRISTMAS_SOUNDS)[number]}
 */
function pickRandomChristmasSound(forceSoundId) {
  if (forceSoundId) {
    const exact = CHRISTMAS_SOUNDS.find((item) => item.id === forceSoundId);
    if (exact) {
      lastPlayedSoundId = exact.id;
      return exact;
    }
  }

  const pool =
    CHRISTMAS_SOUNDS.length > 1 && lastPlayedSoundId
      ? CHRISTMAS_SOUNDS.filter((item) => item.id !== lastPlayedSoundId)
      : CHRISTMAS_SOUNDS;

  const chosen = pool[Math.floor(Math.random() * pool.length)] || CHRISTMAS_SOUNDS[0];
  lastPlayedSoundId = chosen.id;
  return chosen;
}

/**
 * Reproduce un sonido navideño aleatorio al abrir un regalo.
 * @param {{ enabled?: boolean, forceSoundId?: string }} [options]
 * @returns {{ played: boolean, soundId: string | null, label: string | null }}
 */
export function playRandomChristmasSound({ enabled = true, forceSoundId } = {}) {
  if (!enabled) {
    return { played: false, soundId: null, label: null };
  }

  const ctx = getAudioContext();
  if (!ctx) {
    return { played: false, soundId: null, label: null };
  }

  try {
    const sound = pickRandomChristmasSound(forceSoundId);
    const master = createMasterBus(ctx, 0.34);
    const startTime = ctx.currentTime + 0.018;
    sound.play(ctx, master, startTime);
    return { played: true, soundId: sound.id, label: sound.label };
  } catch {
    return { played: false, soundId: null, label: null };
  }
}

/**
 * Desbloquea/reanuda el AudioContext dentro de un gesto del usuario
 * para garantizar que los sonidos diferidos tras una animación suenen siempre.
 * @returns {boolean}
 */
export function unlockAudioContext() {
  return Boolean(getAudioContext());
}

/**
 * Pequeño sonido mágico ascendente de suspense mientras el regalo gira antes de abrirse.
 * @param {{ enabled?: boolean, durationSec?: number }} [options]
 * @returns {boolean}
 */
export function playGiftSuspenseSound({ enabled = true, durationSec = 0.95 } = {}) {
  if (!enabled) return false;
  const ctx = getAudioContext();
  if (!ctx) return false;

  try {
    const master = createMasterBus(ctx, 0.22);
    const t = ctx.currentTime + 0.01;
    const step = Math.max(0.08, Math.min(0.16, durationSec / 7));
    const notes = [NOTE.C5, NOTE.D5, NOTE.E5, NOTE.G5, NOTE.A5, NOTE.B5];

    notes.forEach((freq, idx) => {
      playBellNote(ctx, master, freq, t + idx * step, 0.19, 0.14 + idx * 0.018);
    });

    playSleighShake(ctx, master, t + 0.02, Math.min(0.32, durationSec * 0.4), 0.16);
    playSleighShake(ctx, master, t + durationSec * 0.52, Math.min(0.36, durationSec * 0.45), 0.22);
    return true;
  } catch {
    return false;
  }
}

/**
 * Pequeño chasquido mágico de campanilla cuando el personaje levanta la tapa del regalo.
 * @param {{ enabled?: boolean }} [options]
 * @returns {boolean}
 */
export function playLidPopSound({ enabled = true } = {}) {
  if (!enabled) return false;
  const ctx = getAudioContext();
  if (!ctx) return false;

  try {
    const master = createMasterBus(ctx, 0.25);
    const t = ctx.currentTime + 0.01;
    playBellNote(ctx, master, NOTE.G5, t, 0.2, 0.24);
    playBellNote(ctx, master, NOTE.C6, t + 0.055, 0.28, 0.28);
    playBellNote(ctx, master, NOTE.E6, t + 0.11, 0.34, 0.26);
    playSleighShake(ctx, master, t + 0.02, 0.22, 0.22);
    return true;
  } catch {
    return false;
  }
}

/**
 * Pequeño tintineo de confirmación al reactivar el sonido navideño.
 * @returns {boolean}
 */
export function playSoundToggleChime() {
  const ctx = getAudioContext();
  if (!ctx) return false;

  try {
    const master = createMasterBus(ctx, 0.26);
    const t = ctx.currentTime + 0.012;
    playBellNote(ctx, master, NOTE.G5, t, 0.26, 0.28);
    playBellNote(ctx, master, NOTE.C6, t + 0.09, 0.38, 0.32);
    playSleighShake(ctx, master, t + 0.07, 0.16, 0.16);
    return true;
  } catch {
    return false;
  }
}
