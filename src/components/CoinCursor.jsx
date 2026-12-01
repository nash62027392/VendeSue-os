import React, { useEffect, useRef } from 'react';
import { soundEngine } from '../utils/audioSynth';

const PARTICLE_SYMBOLS = ['🪙', 'S/.', '💰', '✨', '🪙', 'S/. 1', '✨', '🪙'];
const MAX_PARTICLES = 45;
const SPAWN_INTERVAL_MS = 28;
const MIN_SPAWN_DIST_SQ = 36; // 6px minimum movement between trail spawns
const SPRITE_SIZE = 44;

/**
 * Pre-render particle glyphs onto tiny offscreen canvases once so the frame
 * loop only needs fast drawImage calls instead of fillText + shadowBlur.
 */
function buildSymbolSprites() {
  const sprites = new Map();
  const half = SPRITE_SIZE / 2;

  for (const symbol of new Set(PARTICLE_SYMBOLS)) {
    const offscreen = document.createElement('canvas');
    offscreen.width = SPRITE_SIZE;
    offscreen.height = SPRITE_SIZE;
    const octx = offscreen.getContext('2d');
    octx.textAlign = 'center';
    octx.textBaseline = 'middle';

    if (symbol.includes('S/.')) {
      octx.font = 'bold 13px Inter, sans-serif';
      octx.fillStyle = '#f59e0b';
      octx.shadowColor = 'rgba(234, 88, 12, 0.55)';
      octx.shadowBlur = 5;
      octx.fillText(symbol, half, half);
    } else {
      octx.font = '15px sans-serif';
      octx.fillText(symbol, half, half);
    }

    sprites.set(symbol, offscreen);
  }

  return sprites;
}

export const CoinCursor = () => {
  const cursorRef = useRef(null);
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const lastChimeRef = useRef(0);

  useEffect(() => {
    const cursorEl = cursorRef.current;
    const canvas = canvasRef.current;
    if (!cursorEl || !canvas) return;

    const ctx = canvas.getContext('2d');
    const sprites = buildSymbolSprites();
    const halfSprite = SPRITE_SIZE / 2;

    let animationFrameId = null;
    let lastTarget = null;
    let lastSpawnTime = 0;
    let lastSpawnX = -1000;
    let lastSpawnY = -1000;
    let isPointer = false;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const render = () => {
      const particles = particlesRef.current;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08; // gravedad suave
        p.rotation += p.rotationSpeed;
        p.alpha -= 1 / p.life;

        if (p.alpha <= 0) {
          particles[i] = particles[particles.length - 1];
          particles.pop();
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        if (p.scale !== 1) {
          ctx.scale(p.scale, p.scale);
        }
        ctx.drawImage(p.sprite, -halfSprite, -halfSprite);
        ctx.restore();
      }

      if (particles.length > 0) {
        animationFrameId = requestAnimationFrame(render);
      } else {
        animationFrameId = null;
      }
    };

    const ensureRenderLoop = () => {
      if (animationFrameId === null) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const spawnParticle = (x, y, isBurst = false) => {
      const particles = particlesRef.current;
      if (particles.length >= MAX_PARTICLES) {
        if (!isBurst) return;
        particles.shift();
      }

      const angle = Math.random() * Math.PI * 2;
      const speed = isBurst ? Math.random() * 4 + 2 : Math.random() * 2 + 0.5;
      const symbol = PARTICLE_SYMBOLS[Math.floor(Math.random() * PARTICLE_SYMBOLS.length)];

      particles.push({
        x: x + (Math.random() * 10 - 5),
        y: y + (Math.random() * 10 - 5),
        vx: Math.cos(angle) * speed + (Math.random() * 1 - 0.5),
        vy: Math.sin(angle) * speed + 1.2,
        alpha: 1,
        scale: isBurst ? Math.random() * 0.6 + 0.8 : Math.random() * 0.4 + 0.6,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 8,
        sprite: sprites.get(symbol),
        life: isBurst ? 45 : 30
      });
    };

    const handleMouseMove = (e) => {
      // Actualiza el DOM directamente sin re-renderizar React para evitar lag
      cursorEl.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;

      const target = e.target;
      if (target !== lastTarget) {
        lastTarget = target;
        const clickable =
          target instanceof Element &&
          Boolean(target.closest('button, a, input, select, textarea, .clickable'));
        if (clickable !== isPointer) {
          isPointer = clickable;
          cursorEl.classList.toggle('is-pointer', clickable);
        }
      }

      const now = performance.now();
      const dx = e.clientX - lastSpawnX;
      const dy = e.clientY - lastSpawnY;
      if (now - lastSpawnTime >= SPAWN_INTERVAL_MS && dx * dx + dy * dy >= MIN_SPAWN_DIST_SQ) {
        lastSpawnTime = now;
        lastSpawnX = e.clientX;
        lastSpawnY = e.clientY;
        const count = Math.random() > 0.4 ? 2 : 1;
        for (let i = 0; i < count; i++) {
          spawnParticle(e.clientX, e.clientY, false);
        }
        ensureRenderLoop();
      }

      // Sonido esporádico suave de moneda al mover rápido
      if (soundEngine.isPlaying) {
        const wallNow = Date.now();
        if (wallNow - lastChimeRef.current > 1200) {
          soundEngine.playCoinChime();
          lastChimeRef.current = wallNow;
        }
      }
    };

    const handleMouseDown = (e) => {
      cursorEl.classList.add('is-active');
      for (let i = 0; i < 8; i++) {
        spawnParticle(e.clientX, e.clientY, true);
      }
      ensureRenderLoop();
      if (soundEngine.isPlaying) {
        soundEngine.playCoinChime();
      }
    };

    const handleMouseUp = () => {
      cursorEl.classList.remove('is-active');
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <>
      {/* Canvas para las partículas estelares de monedas */}
      <canvas
        ref={canvasRef}
        className="coin-particles-canvas"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          zIndex: 99998
        }}
      />

      {/* Cursor personalizado de Moneda de 1 Sol Peruano */}
      <div
        ref={cursorRef}
        className="custom-coin-cursor"
        style={{
          transform: 'translate3d(-100px, -100px, 0)'
        }}
      >
        <svg
          viewBox="0 0 100 100"
          className="sol-coin-svg"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="solGoldGrad" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FFFBEB" />
              <stop offset="35%" stopColor="#FCD34D" />
              <stop offset="70%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" />
            </radialGradient>
            <linearGradient id="solRimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FEF3C7" />
              <stop offset="50%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
          </defs>

          {/* Borde exterior acanalado de la moneda de 1 Sol */}
          <circle cx="50" cy="50" r="47" fill="url(#solRimGrad)" />
          <circle cx="50" cy="50" r="43" fill="url(#solGoldGrad)" stroke="#78350F" strokeWidth="1.5" />
          <circle cx="50" cy="50" r="39" fill="none" stroke="#FEF3C7" strokeWidth="1" strokeDasharray="2,2" />

          {/* Gráfico central de la moneda de 1 Sol: Escudo / Número 1 y SOL */}
          <text
            x="50"
            y="48"
            textAnchor="middle"
            fill="#78350F"
            fontSize="26"
            fontWeight="900"
            fontFamily="Impact, Arial Black, sans-serif"
          >
            1
          </text>
          <text
            x="50"
            y="65"
            textAnchor="middle"
            fill="#92400E"
            fontSize="12"
            fontWeight="bold"
            fontFamily="Arial, sans-serif"
            letterSpacing="1"
          >
            SOL
          </text>
          <text
            x="50"
            y="76"
            textAnchor="middle"
            fill="#78350F"
            fontSize="7"
            fontWeight="bold"
            fontFamily="Arial, sans-serif"
          >
            PERÚ
          </text>

          {/* Destello de brillo */}
          <circle cx="34" cy="30" r="4" fill="#FFFFFF" opacity="0.6" />
          <circle cx="38" cy="26" r="2" fill="#FFFFFF" opacity="0.8" />
        </svg>

        {/* Destellos de estrella fugaz */}
        <div className="cursor-sparkle"></div>
      </div>
    </>
  );
};

