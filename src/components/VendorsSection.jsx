import React, { useState } from 'react';
import { VENDORS_DATA } from '../data/vendesuenosData';
import { MobileCarousel, MobileExpandableText } from './MobileUI';

export const VendorsSection = ({
  vendors = VENDORS_DATA,
  highlightedVendorId,
  favoriteVendorIds = [],
  onToggleFavorite
}) => {
  const [selectedVendorForModal, setSelectedVendorForModal] = useState(null);

  const generateVendorWALink = (vendor) => {
    const message = encodeURIComponent(
      `¡Hola ${vendor.name} (${vendor.alias})! Vi su puesto ambulante "${vendor.boothName}" en Mi Venta, Mi Futuro Iquitos. ¿En qué punto exacto se encuentra hoy y qué productos tiene listos?`
    );
    return `https://wa.me/${vendor.phone.replace(/[^0-9]/g, '')}?text=${message}`;
  };

  return (
    <section id="vendedores" className="vendors-vendesuenos-section">
      <div className="section-container">
        <div className="section-title-centered">
          <span className="section-kicker-badge">🌟 Rostros y Corazón de Nuestra Tierra</span>
          <h2 className="section-title-large">
            Emprendedores de <span className="text-orange-gradient">Iquitos</span>
          </h2>
          <p className="section-lead-subtitle">
            Conoce a los hombres y mujeres que con sus carretillas, canastas y fogones alegran las esquinas de Loreto. Lee sus historias y comunícate con ellos directamente.
          </p>
        </div>

        {/* Lista de Perfiles de Vendedores */}
        <MobileCarousel className="vendors-profiles-grid" itemCount={vendors.length}>
          {vendors.map((vendor) => {
            const isHighlighted = highlightedVendorId === vendor.id;
            const isFavorite = favoriteVendorIds.includes(vendor.id);

            return (
              <div
                key={vendor.id}
                id={`vendor-${vendor.id}`}
                className={`vendor-profile-card ${isHighlighted ? 'is-highlighted-pulse' : ''}`}
              >
                {/* Cabecera de la tarjeta con foto de portada y avatar */}
                <div className="vendor-card-header">
                  <img src={vendor.coverImage} alt={vendor.boothName} className="vendor-cover-banner" />
                  <div className="vendor-avatar-container">
                    <img src={vendor.image} alt={vendor.name} className="vendor-avatar-img" />
                    {vendor.verified && (
                      <span className="badge-verified-vendor" title="Puesto verificado en Iquitos">✓</span>
                    )}
                  </div>
                </div>

                {/* Datos del Vendedor */}
                <div className="vendor-card-body">
                  <div className="vendor-title-block">
                    <span className="vendor-category-pill">{vendor.category}</span>
                    <h3 className="vendor-name-title">{vendor.name}</h3>
                    <div className="vendor-alias-subtitle">"{vendor.alias}"</div>
                    <p className="vendor-booth-name">🏪 {vendor.boothName}</p>
                  </div>

                  <MobileExpandableText
                    className="vendor-tagline-quote"
                    title={vendor.name}
                    subtitle={vendor.boothName}
                    maxLength={70}
                    text={vendor.tagline}
                  >
                    "{vendor.tagline}"
                  </MobileExpandableText>

                  {/* Dónde puedo encontrarlo */}
                  <div className="vendor-info-box">
                    <div className="info-row">
                      <span className="info-icon">📍</span>
                      <div className="info-text">
                        <strong>¿Dónde encontrarlo?</strong>
                        <span>{vendor.locationDetail}</span>
                      </div>
                    </div>

                    <div className="info-row">
                      <span className="info-icon">⏰</span>
                      <div className="info-text">
                        <strong>Horario de atención:</strong>
                        <span>{vendor.hours}</span>
                      </div>
                    </div>

                    <div className="info-row">
                      <span className="info-icon">💳</span>
                      <div className="info-text">
                        <strong>Métodos de pago:</strong>
                        <div className="payment-tags-list">
                          {vendor.paymentMethods.map((pm, i) => (
                            <span key={i} className="payment-tag">{pm}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Qué ofrece */}
                  <div className="vendor-offers-summary">
                    <h4 className="offers-title">🧺 Qué ofrece en su puesto:</h4>
                    <ul className="offers-list">
                      {vendor.products.map((p) => (
                        <li key={p.id}>
                          <strong>{p.name}</strong> — <span className="price-accent">{p.price}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Botones de Acción */}
                  <div className="vendor-card-footer-buttons">
                    <a
                      href={generateVendorWALink(vendor)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-contact-vendor-wa"
                    >
                      <span className="wa-icon">💬</span>
                      <span>Contactar por WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      className="btn-read-full-story"
                      onClick={() => setSelectedVendorForModal(vendor)}
                    >
                      📖 Leer su historia
                    </button>

                    {onToggleFavorite && (
                      <button
                        type="button"
                        className={`btn-favorite-vendor ${isFavorite ? 'is-fav' : ''}`}
                        onClick={() => onToggleFavorite(vendor.id)}
                        title={isFavorite ? 'Quitar de favoritos' : 'Guardar en mis favoritos'}
                      >
                        {isFavorite ? '❤️' : '🤍'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </MobileCarousel>
      </div>

      {/* Modal con Historia Completa del Vendedor */}
      {selectedVendorForModal && (
        <div className="modal-backdrop-vendesuenos" onClick={() => setSelectedVendorForModal(null)}>
          <div className="modal-story-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-x" onClick={() => setSelectedVendorForModal(null)}>✕</button>

            <div className="modal-story-header">
              <img src={selectedVendorForModal.image} alt={selectedVendorForModal.name} className="modal-vendor-avatar" />
              <div>
                <span className="badge-category-tag">{selectedVendorForModal.category}</span>
                <h3 className="modal-vendor-name">{selectedVendorForModal.name}</h3>
                <span className="modal-vendor-alias">"{selectedVendorForModal.alias}"</span>
                <p className="modal-booth-text">📍 {selectedVendorForModal.locationDetail}</p>
              </div>
            </div>

            <div className="modal-story-content">
              <h4 className="story-heading">Su historia de lucha y superación en Iquitos:</h4>
              <p className="story-full-text">
                "{selectedVendorForModal.story}"
              </p>

              <div className="modal-story-highlight-box">
                <span className="quote-icon">“</span>
                <em>Detrás de cada plato o fruta vendida en las calles de Loreto, hay hijos estudiando, padres cuidados y un sueño que avanza cada día.</em>
              </div>
            </div>

            <div className="modal-story-footer">
              <a
                href={generateVendorWALink(selectedVendorForModal)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-contact-vendor-wa"
              >
                <span>💬 Escribirle un mensaje de apoyo / Pedir producto</span>
              </a>
              <button className="btn-close-modal" onClick={() => setSelectedVendorForModal(null)}>
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

