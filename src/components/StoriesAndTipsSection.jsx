import React, { useState } from 'react';
import { TIPS_DATA, VENDORS_DATA } from '../data/vendesuenosData';

export const StoriesAndTipsSection = ({ onSelectVendor }) => {
  const [activeTab, setActiveTab] = useState('vendedores'); // 'vendedores' o 'compradores'

  return (
    <section id="historias" className="stories-tips-vendesuenos-section">
      <div className="section-container">
        {/* Parte 1: Historias que Inspiran */}
        <div className="section-title-centered">
          <span className="section-kicker-badge">📖 Resiliencia y Superación Loretana</span>
          <h2 className="section-title-large">
            Historias que <span className="text-orange-gradient">Inspiran</span>
          </h2>
          <p className="section-lead-subtitle">
            Detrás de cada carretilla hay madrugadas, lluvias torrenciales y una fuerza inquebrantable por sacar adelante a sus familias.
          </p>
        </div>

        <div className="stories-cards-showcase">
          {VENDORS_DATA.slice(0, 3).map((vendor) => (
            <div key={vendor.id} className="story-showcase-card">
              <div className="story-card-image-box">
                <img src={vendor.image} alt={vendor.name} className="story-card-img" />
                <span className="story-badge-location">📍 {vendor.zone}</span>
              </div>

              <div className="story-card-content">
                <span className="story-kicker-tag">{vendor.alias}</span>
                <h3 className="story-vendor-title">{vendor.name}</h3>
                <p className="story-excerpt">
                  "{vendor.story.slice(0, 180)}..."
                </p>

                <div className="story-footer-action">
                  <button
                    type="button"
                    className="btn-read-story-trigger"
                    onClick={() => onSelectVendor(vendor.id)}
                  >
                    Conocer su puesto completo →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Parte 2: Consejos Sencillos (para vendedores y compradores) */}
        <div className="tips-section-wrapper mt-12">
          <div className="section-title-centered">
            <span className="section-kicker-badge">💡 Consejos Sencillos y Prácticos</span>
            <h2 className="section-title-large">
              Guía para una Comunidad Más Fuerte
            </h2>
            <p className="section-lead-subtitle">
              Pautas claras tanto para los emprendedores ambulantes como para los compradores que apoyan el comercio local.
            </p>
          </div>

          <div className="tips-tabs-switcher">
            <button
              type="button"
              className={`tips-tab-btn ${activeTab === 'vendedores' ? 'active' : ''}`}
              onClick={() => setActiveTab('vendedores')}
            >
              🏪 Consejos para Vendedores Ambulantes
            </button>
            <button
              type="button"
              className={`tips-tab-btn ${activeTab === 'compradores' ? 'active' : ''}`}
              onClick={() => setActiveTab('compradores')}
            >
              🛍️ Consejos para Compradores Conscientes
            </button>
          </div>

          <div className="tips-cards-grid">
            {activeTab === 'vendedores'
              ? TIPS_DATA.vendors.map((item, idx) => (
                  <div key={idx} className="tip-box-card">
                    <span className="tip-icon-large">{item.icon}</span>
                    <h4 className="tip-title">{item.title}</h4>
                    <p className="tip-description">{item.tip}</p>
                  </div>
                ))
              : TIPS_DATA.buyers.map((item, idx) => (
                  <div key={idx} className="tip-box-card">
                    <span className="tip-icon-large">{item.icon}</span>
                    <h4 className="tip-title">{item.title}</h4>
                    <p className="tip-description">{item.tip}</p>
                  </div>
                ))}
          </div>
        </div>
      </div>
    </section>
  );
};

