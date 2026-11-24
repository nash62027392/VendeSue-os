import React from 'react';

export const HeroSection = ({ onOpenSellerLogin, onExploreCatalog, onGoToMap }) => {
  return (
    <section id="inicio" className="hero-vendesuenos-container">
      <div className="hero-grid">
        {/* Columna Izquierda: Texto y Llamados a la Acción (Exactos a la imagen) */}
        <div className="hero-left-col">
          <h1 className="hero-main-title">
            <span className="title-black">Cada puesto es un</span><br />
            <span className="title-black">sueño.</span><br />
            <span className="title-orange">Ayudemos a que</span><br />
            <span className="title-orange">crezca.</span>
          </h1>

          <p className="hero-description-text">
            VendeSueños conecta a vendedores ambulantes con compradores de su comunidad, impulsando el trabajo honesto y local con tecnología accesible.
          </p>

          <div className="hero-cta-buttons">
            <button
              type="button"
              className="btn-hero-seller"
              onClick={onOpenSellerLogin}
            >
              <span className="btn-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              </span>
              <span>Soy vendedor</span>
            </button>

            <button
              type="button"
              className="btn-hero-buyer"
              onClick={onExploreCatalog}
            >
              <span className="btn-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
              </span>
              <span>Quiero comprar</span>
            </button>
          </div>

          {/* Estadísticas rápidas de Iquitos */}
          <div className="hero-quick-stats">
            <div className="quick-stat-item">
              <span className="stat-value">100%</span>
              <span className="stat-label">Comercio Loretano</span>
            </div>
            <div className="quick-stat-divider"></div>
            <div className="quick-stat-item">
              <span className="stat-value">S/. 0</span>
              <span className="stat-label">Cero comisiones</span>
            </div>
            <div className="quick-stat-divider"></div>
            <div className="quick-stat-item">
              <span className="stat-value">Yape / Plin</span>
              <span className="stat-label">Pago directo</span>
            </div>
          </div>
        </div>

        {/* Columna Derecha: Tarjeta con imagen de Iquitos y badge de puestos mapeados (Exacto a la imagen) */}
        <div className="hero-right-col">
          <div className="hero-card-frame">
            <div className="hero-image-scene">
              <img
                src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80"
                alt="Emprendedora ambulante de Iquitos"
                className="hero-main-photo"
              />
              <div className="hero-photo-overlay">
                <span className="badge-tag-iquitos">🌴 Iquitos, Capital de Loreto</span>
                <div className="hero-photo-caption">
                  <strong>Doña Rosa Huamán</strong>
                  <span>Carretilla de Aguaje de Tahuayo · Jr. Próspero</span>
                </div>
              </div>
            </div>

            {/* Banner inferior de la tarjeta derecha: Más de 250 puestos mapeados */}
            <div className="hero-card-bottom-banner" onClick={onGoToMap} role="button" tabIndex={0}>
              <div className="banner-left-info">
                <div className="badge-check-circle">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div className="banner-texts">
                  <h4 className="banner-title">Más de 250 puestos mapeados</h4>
                  <p className="banner-subtitle">Encuentra productos cerca de ti hoy</p>
                </div>
              </div>

              <div className="banner-link-action">
                <span>Ver Mapa →</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

