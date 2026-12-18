/**
 * Motor Canvas 2D ligero para la atmósfera invernal de ImArixu Navidad.
 * - Copos de nieve suaves en 3 planos de profundidad con deriva sinusoidal.
 * - Motas cálidas doradas/ámbar (~18%) estilo bokeh de luces navideñas.
 * - Soporta modos 'full', 'soft', 'off', DPR <= 2, pausa en pestaña oculta y prefers-reduced-motion.
 */

const VALID_MODES = new Set(['full', 'soft', 'off']);
const BOKEH_RATIO = 0.18;
const RESIZE_DEBOUNCE_MS = 140;

const SNOW_PLANES = [
  // Plano lejano
  { weight: 0.45, radiusMin: 1.0, radiusMax: 1.9, speedMin: 14, speedMax: 24, swayMin: 6, swayMax: 14, alphaMin: 0.22, alphaMax: 0.42 },
  // Plano medio
  { weight: 0.37, radiusMin: 1.8, radiusMax: 3.0, speedMin: 26, speedMax: 42, swayMin: 12, swayMax: 24, alphaMin: 0.42, alphaMax: 0.68 },
  // Plano cercano
  { weight: 0.18, radiusMin: 2.8, radiusMax: 4.3, speedMin: 40, speedMax: 62, swayMin: 18, swayMax: 34, alphaMin: 0.62, alphaMax: 0.86 },
];

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function normalizeMode(mode) {
  return VALID_MODES.has(mode) ? mode : 'full';
}

function pickSnowPlane() {
  const r = Math.random();
  if (r < SNOW_PLANES[0].weight) return SNOW_PLANES[0];
  if (r < SNOW_PLANES[0].weight + SNOW_PLANES[1].weight) return SNOW_PLANES[1];
  return SNOW_PLANES[2];
}

function createGlowSprite(size, stops) {
  if (typeof document === 'undefined') return null;
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const sctx = sprite.getContext('2d');
  if (!sctx) return null;

  const half = size / 2;
  const grad = sctx.createRadialGradient(half, half, 0, half, half, half);
  for (const [offset, color] of stops) {
    grad.addColorStop(offset, color);
  }
  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, size, size);
  return sprite;
}

function createParticleSprites() {
  return {
    snow: createGlowSprite(32, [
      [0, 'rgba(248, 251, 255, 1)'],
      [0.45, 'rgba(226, 240, 255, 0.85)'],
      [0.78, 'rgba(219, 234, 254, 0.24)'],
      [1, 'rgba(219, 234, 254, 0)'],
    ]),
    gold: createGlowSprite(48, [
      [0, 'rgba(255, 249, 224, 0.95)'],
      [0.32, 'rgba(255, 223, 112, 0.72)'],
      [0.68, 'rgba(244, 182, 63, 0.22)'],
      [1, 'rgba(244, 182, 63, 0)'],
    ]),
    amber: createGlowSprite(48, [
      [0, 'rgba(255, 241, 210, 0.9)'],
      [0.36, 'rgba(255, 184, 77, 0.65)'],
      [0.72, 'rgba(232, 134, 48, 0.2)'],
      [1, 'rgba(232, 134, 48, 0)'],
    ]),
  };
}

function createNoopController(initialMode) {
  let currentMode = normalizeMode(initialMode);
  return {
    start() {},
    stop() {},
    pause() {},
    resume() {},
    setMode(nextMode) {
      currentMode = normalizeMode(nextMode);
    },
    getMode() {
      return currentMode;
    },
    destroy() {},
  };
}

export function createSnowAtmosphere(canvas, { mode = 'full' } = {}) {
  if (!canvas || typeof canvas.getContext !== 'function') {
    return createNoopController(mode);
  }

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) {
    return createNoopController(mode);
  }

  const sprites = createParticleSprites();
  const motionQuery =
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;

  let currentMode = normalizeMode(mode);
  let prefersReducedMotion = Boolean(motionQuery && motionQuery.matches);
  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let rafId = null;
  let resizeTimer = null;
  let isRunning = false;
  let isPaused = false;
  let isDestroyed = false;
  let lastTime = 0;
  let elapsed = 0;

  function computeParticleCount() {
    if (currentMode === 'off') return 0;
    const area = Math.max(width * height, 1);
    // Densidad calibrada: limpia y elegante en móvil y monitores 1440p/4K
    const base = Math.round(Math.min(120, Math.max(48, area / 15500)));
    if (currentMode === 'soft') {
      return Math.max(22, Math.round(base * 0.42));
    }
    return base;
  }

  function spawnParticle(randomY = true) {
    const isBokeh = Math.random() < BOKEH_RATIO;
    if (isBokeh) {
      const radius = rand(4.5, 11.5);
      return {
        kind: Math.random() < 0.65 ? 'gold' : 'amber',
        x: rand(0, width),
        y: randomY ? rand(0, height) : rand(-radius * 2, height + radius * 2),
        radius,
        vy: rand(-9, 8),
        vx: rand(-5, 5),
        swayAmp: rand(8, 22),
        swayFreq: rand(0.28, 0.65),
        phase: rand(0, Math.PI * 2),
        pulseFreq: rand(0.55, 1.35),
        alpha: rand(0.16, 0.38),
      };
    }

    const plane = pickSnowPlane();
    const radius = rand(plane.radiusMin, plane.radiusMax);
    return {
      kind: 'snow',
      x: rand(0, width),
      y: randomY ? rand(0, height) : -radius * 2.5 - rand(0, 24),
      radius,
      vy: rand(plane.speedMin, plane.speedMax),
      vx: rand(-4, 6),
      swayAmp: rand(plane.swayMin, plane.swayMax),
      swayFreq: rand(0.45, 1.15),
      phase: rand(0, Math.PI * 2),
      pulseFreq: 0,
      alpha: rand(plane.alphaMin, plane.alphaMax),
    };
  }

  function syncParticlePool() {
    const target = computeParticleCount();
    if (particles.length > target) {
      particles.length = target;
      return;
    }
    while (particles.length < target) {
      particles.push(spawnParticle(true));
    }
  }

  function resizeCanvas() {
    if (isDestroyed) return;
    const nextWidth = Math.max(1, window.innerWidth || canvas.clientWidth || 1);
    const nextHeight = Math.max(1, window.innerHeight || canvas.clientHeight || 1);
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);

    const prevWidth = width || nextWidth;
    const prevHeight = height || nextHeight;

    width = nextWidth;
    height = nextHeight;
    dpr = nextDpr;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Reescalar posiciones existentes proporcionalmente para evitar saltos bruscos
    if (particles.length > 0 && (prevWidth !== width || prevHeight !== height)) {
      const sx = width / prevWidth;
      const sy = height / prevHeight;
      for (let i = 0; i < particles.length; i += 1) {
        particles[i].x *= sx;
        particles[i].y *= sy;
      }
    }

    syncParticlePool();
  }

  function clearCanvas() {
    ctx.clearRect(0, 0, width, height);
  }

  function drawFrame(timeSec) {
    clearCanvas();
    if (currentMode === 'off' || particles.length === 0) return;

    const alphaScale = currentMode === 'soft' ? 0.72 : 1;

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      const sprite = sprites[p.kind];
      let alpha = p.alpha * alphaScale;
      let drawX = p.x;

      if (p.kind === 'snow') {
        drawX += Math.sin(timeSec * p.swayFreq + p.phase) * p.swayAmp;
      } else {
        drawX += Math.cos(timeSec * p.swayFreq + p.phase) * p.swayAmp;
        alpha *= 0.72 + 0.28 * Math.sin(timeSec * p.pulseFreq + p.phase);
      }

      const drawSize = p.radius * (p.kind === 'snow' ? 2.6 : 3.2);
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));

      if (sprite) {
        ctx.drawImage(sprite, drawX - drawSize * 0.5, p.y - drawSize * 0.5, drawSize, drawSize);
      } else {
        ctx.fillStyle = p.kind === 'snow' ? '#f8fbff' : '#ffd666';
        ctx.beginPath();
        ctx.arc(drawX, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.globalAlpha = 1;
  }

  function stepParticles(dt) {
    const speedScale = currentMode === 'soft' ? 0.65 : 1;
    const margin = 36;

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      p.y += p.vy * speedScale * dt;
      p.x += p.vx * speedScale * dt;

      if (p.kind === 'snow') {
        if (p.y > height + margin) {
          p.y = -p.radius * 3 - rand(0, 18);
          p.x = rand(0, width);
        }
      } else {
        if (p.y < -margin) p.y = height + margin * 0.6;
        if (p.y > height + margin) p.y = -margin * 0.6;
      }

      if (p.x < -margin) p.x = width + margin * 0.5;
      if (p.x > width + margin) p.x = -margin * 0.5;
    }
  }

  function cancelLoop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function tick(now) {
    if (!isRunning || isPaused || isDestroyed) {
      rafId = null;
      return;
    }
    if (document.hidden || currentMode === 'off' || prefersReducedMotion) {
      rafId = null;
      return;
    }

    const dt = lastTime ? Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000)) : 0.016;
    lastTime = now;
    elapsed += dt;

    stepParticles(dt);
    drawFrame(elapsed);

    rafId = window.requestAnimationFrame(tick);
  }

  function renderOrAnimate() {
    cancelLoop();

    if (isDestroyed) return;
    if (currentMode === 'off') {
      clearCanvas();
      return;
    }

    if (prefersReducedMotion) {
      // Fallback estático sereno respetando prefers-reduced-motion
      drawFrame(0);
      return;
    }

    if (!isRunning || isPaused || document.hidden) {
      return;
    }

    lastTime = 0;
    rafId = window.requestAnimationFrame(tick);
  }

  function handleResize() {
    if (isDestroyed) return;
    if (resizeTimer !== null) {
      window.clearTimeout(resizeTimer);
    }
    resizeTimer = window.setTimeout(() => {
      resizeTimer = null;
      resizeCanvas();
      if (currentMode !== 'off' && (prefersReducedMotion || !isRunning)) {
        drawFrame(elapsed);
      }
    }, RESIZE_DEBOUNCE_MS);
  }

  function handleVisibilityChange() {
    if (isDestroyed) return;
    if (document.hidden) {
      cancelLoop();
    } else if (isRunning) {
      renderOrAnimate();
    }
  }

  function handleMotionPreferenceChange(event) {
    prefersReducedMotion = Boolean(event.matches);
    if (isRunning) {
      renderOrAnimate();
    }
  }

  // Inicialización y listeners
  resizeCanvas();
  window.addEventListener('resize', handleResize, { passive: true });
  document.addEventListener('visibilitychange', handleVisibilityChange);

  if (motionQuery) {
    if (typeof motionQuery.addEventListener === 'function') {
      motionQuery.addEventListener('change', handleMotionPreferenceChange);
    } else if (typeof motionQuery.addListener === 'function') {
      motionQuery.addListener(handleMotionPreferenceChange);
    }
  }

  return {
    start() {
      if (isDestroyed) return;
      isRunning = true;
      resizeCanvas();
      renderOrAnimate();
    },

    stop() {
      isRunning = false;
      isPaused = false;
      cancelLoop();
    },

    pause() {
      if (isDestroyed || isPaused) return;
      isPaused = true;
      cancelLoop();
    },

    resume() {
      if (isDestroyed || !isPaused) return;
      isPaused = false;
      if (isRunning && !document.hidden) {
        renderOrAnimate();
      }
    },

    setMode(nextMode) {
      if (isDestroyed) return;
      currentMode = normalizeMode(nextMode);
      syncParticlePool();
      if (currentMode === 'off') {
        cancelLoop();
        clearCanvas();
        return;
      }
      if (isRunning) {
        renderOrAnimate();
      } else if (prefersReducedMotion) {
        drawFrame(elapsed);
      }
    },

    getMode() {
      return currentMode;
    },

    destroy() {
      if (isDestroyed) return;
      isDestroyed = true;
      isRunning = false;
      cancelLoop();
      if (resizeTimer !== null) {
        window.clearTimeout(resizeTimer);
        resizeTimer = null;
      }
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (motionQuery) {
        if (typeof motionQuery.removeEventListener === 'function') {
          motionQuery.removeEventListener('change', handleMotionPreferenceChange);
        } else if (typeof motionQuery.removeListener === 'function') {
          motionQuery.removeListener(handleMotionPreferenceChange);
        }
      }
      particles = [];
      clearCanvas();
    },
  };
}
