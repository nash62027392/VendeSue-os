import React, { useState } from 'react';
import { soundEngine } from '../utils/audioSynth';

export const Navbar = ({
  activeSection,
  onNavigate,
  onOpenLogin,
  onOpenProfile,
  user,
  onLogout,
  isCoinCursorEnabled,
  onToggleCoinCursor
}) => {
  const [isMuted, setIsMuted] = useState(true);

  const toggleSound = () => {
    const newState = soundEngine.toggle();
    setIsMuted(!newState);
  };

  const navItems = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'catalogo', label: 'Catálogo' },
    { id: 'vendedores', label: 'Vendedores' },
    { id: 'historias', label: 'Historias' },
    { id: 'comunidad', label: 'Comunidad' },
    { id: 'mapa', label: 'Mapa' },
    { id: 'herramientas', label: 'Herramientas' }
  ];

  return (
    <header className="vendesuenos-navbar">
      <div className="navbar-inner">
        {/* Logo - Exacto al diseño de la imagen */}
        <div className="navbar-logo" onClick={() => onNavigate('inicio')} role="button" tabIndex={0}>
          <div className="logo-icon-box">
            {/* Ícono de tienda / puesto ambulante */}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="logo-svg">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>
          <div className="logo-text-block">
            <span className="logo-title">Mi Venta, Mi Futuro</span>
            <span className="logo-subtitle">VISIBILIDAD AMBULANTE</span>
          </div>
        </div>

        {/* Barra de navegación en píldora central - Exacta a la imagen */}
        <nav className="navbar-pill-container">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-pill-btn ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Acciones de la derecha: Botón Moneda + Botón de Música Mute + Botón Ingresar */}
        <div className="navbar-actions-right">
          {/* Botón para activar / quitar la monedita del mouse */}
          <button
            type="button"
            className={`audio-toggle-btn ${isCoinCursorEnabled ? 'playing' : ''}`}
            onClick={onToggleCoinCursor}
            title={isCoinCursorEnabled ? 'Quitar monedita del mouse' : 'Activar monedita de 1 Sol en el mouse'}
          >
            <span>{isCoinCursorEnabled ? '🪙' : '🖱️'}</span>
            <span className="audio-label">{isCoinCursorEnabled ? 'Moneda ON' : 'Moneda OFF'}</span>
          </button>

          {/* Botón de Música / Sonido Ambiental de la Amazonía */}
          <button
            type="button"
            className={`audio-toggle-btn ${!isMuted ? 'playing' : ''}`}
            onClick={toggleSound}
            title={isMuted ? 'Activar música amazónica de fondo' : 'Silenciar música'}
          >
            {!isMuted ? (
              <>
                <span className="sound-wave-anim">
                  <span></span><span></span><span></span>
                </span>
                <span className="audio-label">Música ON</span>
              </>
            ) : (
              <>
                <span className="mute-icon">🔇</span>
                <span className="audio-label">Música OFF</span>
              </>
            )}
          </button>

          {/* Botón Ingresar / Perfil de usuario */}
          {user ? (
            <div className="user-profile-badge">
              <button
                type="button"
                className="btn-open-my-profile"
                onClick={onOpenProfile}
                title="Abrir y editar mi perfil"
              >
                <span className="user-avatar-tag">
                  {user.type === 'vendedor' ? '🏪 Mi Puesto' : user.isTourist ? '🧳 Turista' : '🛍️ Comprador'}
                </span>
                <span className="user-name-label">{user.name}</span>
                <span className="edit-pill-tag">✏️ Perfil</span>
              </button>
              <button className="btn-logout-small" onClick={onLogout} title="Cerrar sesión">
                ✕
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn-ingresar-orange"
              onClick={onOpenLogin}
            >
              Ingresar
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
