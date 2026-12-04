/**
 * AtmosphereEngine · Motor Canvas 2D ligero de nieve y polvo dorado festivo
 * Calendario de Adviento Navideño · ImArixu
 *
 * Modos soportados:
 *  - 'full' : ~56 partículas en desktop (~30 en móvil), 3 planos de profundidad + ~15% motas doradas.
 *  - 'soft' : ~20 partículas en desktop (~14 en móvil), movimiento lento y opacidad reducida.
 *  - 'off'  : canvas limpio y bucle requestAnimationFrame completamente detenido.
 *
 * Optimizaciones:
 *  - Sprites prerenderizados en offscreen canvas (sin crear gradientes por frame).
 *  - devicePixelRatio limitado a 2.
 *  - Resize con debounce (150 ms).
 *  - Pausa automática en pestaña oculta (visibilitychange).
 *  - Respeto reactivo a prefers-reduced-motion: reduce (frame estático ultra sutil).
 */

const VALID_MODES = new Set(['full', 'soft', 'off']);
const GOLD_RATIO = 0.15;
const RESIZE_DEBOUNCE_MS = 150;
const MAX_DPR = 2;
const MAX_DT_SECONDS = 0.05;

const DEPTH_PLANES = [
  // Plano lejano: fino, pausado, muy sutil
  {
    radiusMin: 1.0,
    radiusMax: 1.65,
    speedMin: 11,
    speedMax: 19,
    alphaMin: 0.16,
    alphaMax: 0.3,
    swayAmpMin: 6,
    swayAmpMax: 14,
    swayFreqMin: 0.35,
    swayFreqMax: 0.7,
    driftX: 4,
  },
  // Plano medio: equilibrio natural
  {
    radiusMin: 1.7,
    radiusMax: 2.5,
    speedMin: 20,
    speedMax: 32,
    alphaMin: 0.28,
    alphaMax: 0.45,
    swayAmpMin: 10,
    swayAmpMax: 22,
    swayFreqMin: 0.45,
    swayFreqMax: 0.85,
    driftX: 7,
  },
  // Plano cercano: escaso, ligeramente más cálido/definido
  {
    radiusMin: 2.5,
    radiusMax: 3.5,
    speedMin: 31,
    speedMax: 44,
    alphaMin: 0.38,
    alphaMax: 0.56,
    swayAmpMin: 14,
    swayAmpMax: 28,
    swayFreqMin: 0.55,
    swayFreqMax: 1.0,
    driftX: 10,
  },
];

function rand(min, max) {
  return min + Math.random() * (max - min);
}

/**
 * Crea pequeños sprites radiales reutilizables para evitar allocs y shadowBlur por frame.
 */
function createParticleSprites() {
  const createRadialSprite = (size, stops) => {
    const offscreen = document.createElement('canvas');
    offscreen.width = size;
    offscreen.height = size;
    const octx = offscreen.getContext('2d');
    if (!octx) return null;

    const half = size / 2;
    const grad = octx.createRadialGradient(half, half, 0, half, half, half);
    for (const [offset, color] of stops) {
      grad.addColorStop(offset, color);
    }
    octx.fillStyle = grad;
    octx.fillRect(0, 0, size, size);
    return offscreen;
  };

  const snow = createRadialSprite(32, [
    [0, 'rgba(248, 250, 255, 1)'],
    [0.36, 'rgba(232, 240, 255, 0.78)'],
    [0.7, 'rgba(205, 222, 250, 0.22)'],
    [1, 'rgba(205, 222, 250, 0)'],
  ]);

  const gold = createRadialSprite(40, [
    [0, 'rgba(255, 249, 224, 1)'],
    [0.24, 'rgba(247, 227, 176, 0.88)'],
    [0.56, 'rgba(232, 196, 116, 0.28)'],
    [1, 'rgba(207, 160, 73, 0)'],
  ]);

  return { snow, gold };
}

export class AtmosphereEngine {
  /**
   * @param {HTMLCanvasElement | null} canvas
   * @param {{ mode?: 'full' | 'soft' | 'off', syncHtmlAttribute?: boolean }} [options]
   */
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d', { alpha: true }) : null;
    this.syncHtmlAttribute = options.syncHtmlAttribute !== false;

    const initialAttr =
      typeof document !== 'undefined' ? document.documentElement.dataset.fx : 'full';
    const initialMode = VALID_MODES.has(options.mode)
      ? options.mode
      : VALID_MODES.has(initialAttr)
        ? initialAttr
        : 'full';

    this.mode = initialMode;
    this.width = 0;
    this.height = 0;
    this.dpr = 1;

    this.particles = [];
    this.sprites = typeof document !== 'undefined' ? createParticleSprites() : { snow: null, gold: null };

    this._rafId = null;
    this._running = false;
    this._active = false; // intención del usuario/app (start vs stop)
    this._destroyed = false;
    this._lastTime = 0;
    this._elapsed = 0;
    this._resizeTimer = null;

    this._reducedMotionQuery =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    this._prefersReducedMotion = Boolean(this._reducedMotionQuery?.matches);

    this._onFrame = this._onFrame.bind(this);
    this._onResize = this._onResize.bind(this);
    this._onVisibilityChange = this._onVisibilityChange.bind(this);
    this._onReducedMotionChange = this._onReducedMotionChange.bind(this);

    if (this.canvas && this.ctx) {
      this._bindEvents();
      this._measure();
      this._syncFxAttribute();
    }
  }

  /**
   * Devuelve el modo actual ('full' | 'soft' | 'off').
   */
  getMode() {
    return this.mode;
  }

  /**
   * Indica si el bucle de animación está activo en este instante.
   */
  isRunning() {
    return this._running;
  }

  /**
   * Cambia el modo visual ('full' | 'soft' | 'off').
   * @param {'full' | 'soft' | 'off'} mode
   */
  setMode(mode) {
    if (this._destroyed) return this;
    const normalized = VALID_MODES.has(mode) ? mode : 'full';
    const changed = normalized !== this.mode;
    this.mode = normalized;
    this._syncFxAttribute();

    if (!this.canvas || !this.ctx) return this;

    if (this.mode === 'off') {
      this._cancelLoop();
      this.particles = [];
      this._clear();
      return this;
    }

    if (this.width === 0 || this.height === 0) {
      this._measure();
    }

    if (changed || this.particles.length === 0) {
      this._rebuildParticles();
    }

    if (this._prefersReducedMotion) {
      this._cancelLoop();
      this._renderStaticFrame();
      return this;
    }

    if (this._active && !document.hidden) {
      this._ensureLoop();
    } else if (!this._active) {
      // Si se cambia el modo antes de start(), deja el estado listo y limpio
      this._clear();
    }

    return this;
  }

  /**
   * Inicia el motor atmosférico respetando modo actual, pestaña y reduced-motion.
   */
  start() {
    if (this._destroyed || !this.canvas || !this.ctx) return this;
    this._active = true;
    this._syncFxAttribute();

    if (this.mode === 'off') {
      this._cancelLoop();
      this._clear();
      return this;
    }

    this._measure();
    if (this.particles.length === 0) {
      this._rebuildParticles();
    }

    if (this._prefersReducedMotion) {
      this._cancelLoop();
      this._renderStaticFrame();
      return this;
    }

    if (!document.hidden) {
      this._ensureLoop();
    }

    return this;
  }

  /**
   * Detiene la animación (conservando el motor reutilizable para un futuro start()).
   */
  stop() {
    this._active = false;
    this._cancelLoop();
    return this;
  }

  /**
   * Limpia listeners, detiene el bucle y libera referencias.
   */
  destroy() {
    if (this._destroyed) return;
    this._destroyed = true;
    this._active = false;
    this._cancelLoop();

    if (this._resizeTimer !== null) {
      window.clearTimeout(this._resizeTimer);
      this._resizeTimer = null;
    }

    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', this._onResize);
    }
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this._onVisibilityChange);
    }
    if (this._reducedMotionQuery) {
      if (typeof this._reducedMotionQuery.removeEventListener === 'function') {
        this._reducedMotionQuery.removeEventListener('change', this._onReducedMotionChange);
      } else if (typeof this._reducedMotionQuery.removeListener === 'function') {
        this._reducedMotionQuery.removeListener(this._onReducedMotionChange);
      }
    }

    this._clear();
    this.particles = [];
    this.sprites = { snow: null, gold: null };
    this.ctx = null;
    this.canvas = null;
  }

  /* ------------------------------------------------------------------------
     Métodos internos
     ------------------------------------------------------------------------ */

  _bindEvents() {
    window.addEventListener('resize', this._onResize, { passive: true });
    document.addEventListener('visibilitychange', this._onVisibilityChange);

    if (this._reducedMotionQuery) {
      if (typeof this._reducedMotionQuery.addEventListener === 'function') {
        this._reducedMotionQuery.addEventListener('change', this._onReducedMotionChange);
      } else if (typeof this._reducedMotionQuery.addListener === 'function') {
        this._reducedMotionQuery.addListener(this._onReducedMotionChange);
      }
    }
  }

  _syncFxAttribute() {
    if (this.syncHtmlAttribute && typeof document !== 'undefined') {
      document.documentElement.dataset.fx = this.mode;
    }
  }

  _measure() {
    if (!this.canvas || !this.ctx) return;
    const width = Math.max(window.innerWidth || 0, 1);
    const height = Math.max(window.innerHeight || 0, 1);
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);

    this.width = width;
    this.height = height;
    this.dpr = dpr;

    const targetW = Math.round(width * dpr);
    const targetH = Math.round(height * dpr);

    if (this.canvas.width !== targetW || this.canvas.height !== targetH) {
      this.canvas.width = targetW;
      this.canvas.height = targetH;
    }

    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  _getTargetCount() {
    if (this.mode === 'off') return 0;
    const isSoft = this.mode === 'soft' || this._prefersReducedMotion;

    if (isSoft) {
      if (this.width < 640) return 14;
      if (this.width < 960) return 18;
      return 20;
    }

    // Modo 'full'
    if (this.width < 640) return 30;
    if (this.width < 960) return 44;
    return 56;
  }

  _pickDepthPlane() {
    const r = Math.random();
    if (r < 0.48) return 0; // mayoría lejana para profundidad serena
    if (r < 0.84) return 1; // plano medio
    return 2; // pocos copos cercanos
  }

  _createParticle(isGold, randomY = true) {
    const planeIndex = this._pickDepthPlane();
    const plane = DEPTH_PLANES[planeIndex];

    if (isGold) {
      // Motas doradas flotantes tipo polvo festivo
      return {
        kind: 'gold',
        plane: planeIndex,
        x: rand(0, this.width),
        y: randomY ? rand(0, this.height) : rand(this.height * 0.15, this.height + 16),
        radius: rand(1.5, 2.9),
        vy: rand(-9.5, -3.2), // flotación ascendente ultra sutil
        vx: rand(-5, 5),
        swayAmp: rand(8, 22),
        swayFreq: rand(0.35, 0.85),
        phase: rand(0, Math.PI * 2),
        baseAlpha: rand(0.24, 0.56),
        twinkleFreq: rand(0.7, 1.8),
        twinklePhase: rand(0, Math.PI * 2),
      };
    }

    return {
      kind: 'snow',
      plane: planeIndex,
      x: rand(0, this.width),
      y: randomY ? rand(0, this.height) : rand(-24, -4),
      radius: rand(plane.radiusMin, plane.radiusMax),
      vy: rand(plane.speedMin, plane.speedMax),
      vx: rand(-plane.driftX * 0.4, plane.driftX),
      swayAmp: rand(plane.swayAmpMin, plane.swayAmpMax),
      swayFreq: rand(plane.swayFreqMin, plane.swayFreqMax),
      phase: rand(0, Math.PI * 2),
      baseAlpha: rand(plane.alphaMin, plane.alphaMax),
      twinkleFreq: rand(0.4, 1.1),
      twinklePhase: rand(0, Math.PI * 2),
    };
  }

  _rebuildParticles() {
    const count = this._getTargetCount();
    const goldCount = Math.max(count > 0 ? 1 : 0, Math.round(count * GOLD_RATIO));
    const list = [];

    for (let i = 0; i < count; i += 1) {
      list.push(this._createParticle(i < goldCount, true));
    }

    // Ordenar por plano de profundidad (lejos -> cerca) para una composición limpia
    list.sort((a, b) => a.plane - b.plane);
    this.particles = list;
  }

  _ensureLoop() {
    if (this._running || this._destroyed) return;
    this._running = true;
    this._lastTime = performance.now();
    this._rafId = window.requestAnimationFrame(this._onFrame);
  }

  _cancelLoop() {
    if (this._rafId !== null) {
      window.cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
    this._running = false;
  }

  _clear() {
    if (!this.ctx || !this.canvas) return;
    this.ctx.save();
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.restore();
  }

  _onFrame(now) {
    if (!this._running || this._destroyed) return;

    const rawDt = (now - this._lastTime) / 1000;
    this._lastTime = now;
    const dt = Math.min(Math.max(rawDt, 0), MAX_DT_SECONDS);
    this._elapsed += dt;

    this._update(dt);
    this._draw(this.mode === 'soft' ? 0.56 : 1);

    this._rafId = window.requestAnimationFrame(this._onFrame);
  }

  _update(dt) {
    const speedScale = this.mode === 'soft' ? 0.45 : 1;
    const w = this.width;
    const h = this.height;
    const margin = 26;

    for (let i = 0; i < this.particles.length; i += 1) {
      const p = this.particles[i];
      p.y += p.vy * speedScale * dt;
      p.x += p.vx * speedScale * dt;

      if (p.kind === 'snow') {
        if (p.y > h + margin) {
          p.y = -margin * 0.5;
          p.x = rand(0, w);
        }
      } else if (p.y < -margin) {
        p.y = h + margin * 0.5;
        p.x = rand(0, w);
      }

      if (p.x > w + margin) {
        p.x = -margin * 0.5;
      } else if (p.x < -margin) {
        p.x = w + margin * 0.5;
      }
    }
  }

  _draw(opacityScale = 1) {
    const ctx = this.ctx;
    if (!ctx) return;

    ctx.clearRect(0, 0, this.width, this.height);

    const { snow: snowSprite, gold: goldSprite } = this.sprites;
    const t = this._elapsed;

    for (let i = 0; i < this.particles.length; i += 1) {
      const p = this.particles[i];
      const swayX = Math.sin(t * p.swayFreq + p.phase) * p.swayAmp;
      const drawX = p.x + swayX;
      const drawY = p.y;

      const twinkle =
        p.kind === 'gold'
          ? 0.55 + 0.45 * Math.sin(t * p.twinkleFreq + p.twinklePhase)
          : 0.85 + 0.15 * Math.sin(t * p.twinkleFreq + p.twinklePhase);

      const alpha = Math.min(1, Math.max(0, p.baseAlpha * twinkle * opacityScale));
      if (alpha < 0.01) continue;

      const sprite = p.kind === 'gold' ? goldSprite : snowSprite;
      const spriteSize = p.radius * (p.kind === 'gold' ? 5.2 : 4.0);

      ctx.globalAlpha = alpha;
      if (sprite) {
        ctx.drawImage(sprite, drawX - spriteSize / 2, drawY - spriteSize / 2, spriteSize, spriteSize);
      } else {
        ctx.beginPath();
        ctx.arc(drawX, drawY, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.kind === 'gold' ? '#e8c474' : '#f2f5ff';
        ctx.fill();
      }
    }

    ctx.globalAlpha = 1;
  }

  /**
   * Renderiza una única escena quieta y ultra sutil cuando prefers-reduced-motion está activo.
   */
  _renderStaticFrame() {
    if (!this.ctx) return;
    if (this.mode === 'off') {
      this._clear();
      return;
    }
    this._draw(this.mode === 'soft' ? 0.42 : 0.58);
  }

  _onResize() {
    if (this._destroyed) return;
    if (this._resizeTimer !== null) {
      window.clearTimeout(this._resizeTimer);
    }

    this._resizeTimer = window.setTimeout(() => {
      this._resizeTimer = null;
      if (this._destroyed || !this.canvas || !this.ctx) return;

      const prevW = this.width || 1;
      const prevH = this.height || 1;
      this._measure();

      if (this.mode === 'off') {
        this._clear();
        return;
      }

      const targetCount = this._getTargetCount();
      if (this.particles.length !== targetCount) {
        this._rebuildParticles();
      } else {
        // Reescalar posiciones suavemente al nuevo viewport
        const scaleX = this.width / prevW;
        const scaleY = this.height / prevH;
        for (let i = 0; i < this.particles.length; i += 1) {
          this.particles[i].x *= scaleX;
          this.particles[i].y *= scaleY;
        }
      }

      if (this._prefersReducedMotion) {
        this._renderStaticFrame();
      }
    }, RESIZE_DEBOUNCE_MS);
  }

  _onVisibilityChange() {
    if (this._destroyed || !this._active || this.mode === 'off' || this._prefersReducedMotion) {
      return;
    }

    if (document.hidden) {
      this._cancelLoop();
    } else {
      this._ensureLoop();
    }
  }

  _onReducedMotionChange(event) {
    this._prefersReducedMotion = Boolean(event.matches);
    if (this._destroyed || this.mode === 'off') return;

    this._rebuildParticles();
    if (this._prefersReducedMotion) {
      this._cancelLoop();
      if (this._active) {
        this._renderStaticFrame();
      }
    } else if (this._active && !document.hidden) {
      this._ensureLoop();
    }
  }
}

/**
 * Factory principal para inicializar el motor atmosférico sobre #atmosphere-canvas.
 * @param {HTMLCanvasElement | null} canvas
 * @param {{ mode?: 'full' | 'soft' | 'off', syncHtmlAttribute?: boolean }} [options]
 * @returns {AtmosphereEngine}
 */
export function createAtmosphereEngine(canvas, options) {
  return new AtmosphereEngine(canvas, options);
}
