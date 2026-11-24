import React, { useEffect, useRef, useState } from 'react';
import { soundEngine } from '../utils/audioSynth';

export const CoinCursor = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const particlesRef = useRef([]);
  const canvasRef = useRef(null);
  const lastChimeRef = useRef(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });

      // Detectar si está sobre botón o enlace
      const target = e.target;
      const isClickable =
        target.closest('button') ||
        target.closest('a') ||
        target.closest('input') ||
        target.closest('.clickable') ||
        target.tagName === 'BUTTON' ||
        target.tagName === 'A';
      setIsPointer(Boolean(isClickable));

      // Generar partículas tipo "estrella fugaz de platita"
      createParticles(e.clientX, e.clientY);

      // Sonido esporádico suave de moneda al mover rápido
      const now = Date.now();
      if (now - lastChimeRef.current > 1200 && soundEngine.isPlaying) {
        soundEngine.playCoinChime();
        lastChimeRef.current = now;
      }
    };

    const handleMouseDown = (e) => {
      setIsActive(true);
      // Ráfaga extra de monedas al hacer clic
      for (let i = 0; i < 8; i++) {
        createParticle(e.clientX, e.clientY, true);
      }
      if (soundEngine.isPlaying) {
        soundEngine.playCoinChime();
      }
    };

    const handleMouseUp = () => setIsActive(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  const symbols = ['🪙', 'S/.', '💰', '✨', '🪙', 'S/. 1', '✨', '🪙'];

  const createParticle = (x, y, isBurst = false) => {
    const angle = Math.random() * Math.PI * 2;
    const speed = isBurst ? Math.random() * 4 + 2 : Math.random() * 2 + 0.5;
    const symbol = symbols[Math.floor(Math.random() * symbols.length)];

    particlesRef.current.push({
      x: x + (Math.random() * 10 - 5),
      y: y + (Math.random() * 10 - 5),
      vx: Math.cos(angle) * speed + (Math.random() * 1 - 0.5),
      vy: Math.sin(angle) * speed + 1.2, // gravedad hacia abajo
      alpha: 1,
      scale: isBurst ? Math.random() * 0.6 + 0.8 : Math.random() * 0.4 + 0.6,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 8,
      symbol,
      isText: symbol.includes('S/.'),
      life: isBurst ? 45 : 30
    });
  };

  const createParticles = (x, y) => {
    // 2 a 3 partículas por cada movimiento suave
    const count = Math.random() > 0.4 ? 2 : 1;
    for (let i = 0; i < count; i++) {
      createParticle(x, y, false);
    }
  };

  // Canvas loop para renderizar la lluvia de monedas y símbolos de dinero
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08; // gravedad suave
        p.rotation += p.rotationSpeed;
        p.alpha -= 1 / p.life;

        if (p.alpha <= 0) {
          particlesRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.scale(p.scale, p.scale);

        if (p.isText) {
          ctx.font = 'bold 13px Inter, sans-serif';
          ctx.fillStyle = '#f59e0b';
          ctx.shadowColor = 'rgba(234, 88, 12, 0.6)';
          ctx.shadowBlur = 6;
          ctx.fillText(p.symbol, -10, 4);
        } else {
          ctx.font = '15px sans-serif';
          ctx.fillText(p.symbol, -8, 6);
        }

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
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
        className={`custom-coin-cursor ${isPointer ? 'is-pointer' : ''} ${isActive ? 'is-active' : ''}`}
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`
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
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#ea580c" floodOpacity="0.45" />
            </filter>
          </defs>

          {/* Borde exterior acanalado de la moneda de 1 Sol */}
          <circle cx="50" cy="50" r="47" fill="url(#solRimGrad)" filter="url(#glow)" />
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

