import React, { useState } from 'react';
import { VENDORS_DATA, IQUITOS_MAP_ZONES } from '../data/vendesuenosData';

export const InteractiveMap = ({ onSelectVendor }) => {
  const [selectedVendorPin, setSelectedVendorPin] = useState(VENDORS_DATA[0]);
  const [activeZoneFilter, setActiveZoneFilter] = useState('Todas');

  const filteredVendors = VENDORS_DATA.filter((vendor) => {
    if (activeZoneFilter === 'Todas') return true;
    return vendor.zone.toLowerCase().includes(activeZoneFilter.toLowerCase());
  });

  return (
    <section id="mapa" className="map-vendesuenos-section">
      <div className="section-container">
        <div className="section-title-centered">
          <span className="section-kicker-badge">🗺️ Mapa Comunitario de Loreto</span>
          <h2 className="section-title-large">
            Ubicación en Tiempo Real de los <span className="text-orange-gradient">Vendedores Ambulantes</span>
          </h2>
          <p className="section-lead-subtitle">
            Ubica los puestos ambulantes en las principales esquinas, plazas y mercados de Iquitos. ¡Haz clic en cada punto para ver qué tienen hoy!
          </p>
        </div>

        {/* Filtros de Zonas de Iquitos */}
        <div className="map-zones-filters">
          <button
            type="button"
            className={`zone-filter-pill ${activeZoneFilter === 'Todas' ? 'active' : ''}`}
            onClick={() => setActiveZoneFilter('Todas')}
          >
            📍 Todas las zonas ({VENDORS_DATA.length})
          </button>
          {IQUITOS_MAP_ZONES.map((zone) => (
            <button
              key={zone.id}
              type="button"
              className={`zone-filter-pill ${activeZoneFilter === zone.name ? 'active' : ''}`}
              onClick={() => setActiveZoneFilter(zone.name)}
            >
              <span>{zone.icon}</span> {zone.name}
            </button>
          ))}
        </div>

        {/* Contenedor del Mapa Interactivo de Iquitos */}
        <div className="interactive-map-wrapper">
          <div className="iquitos-map-canvas-area">
            {/* Fondo estilizado que simula el mapa de la península de Iquitos entre el Río Amazonas, Itaya y Nanay */}
            <div className="map-river-nanay">
              <span>Río Nanay ↗</span>
            </div>
            <div className="map-river-itaya">
              <span>Río Itaya / Amazonas ↘</span>
            </div>

            {/* Marcadores de referencia geográfica de Iquitos */}
            <div className="landmark-tag tag-plaza-armas" style={{ left: '46%', top: '34%' }}>
              🏛️ Plaza de Armas
            </div>
            <div className="landmark-tag tag-boulevard" style={{ left: '60%', top: '28%' }}>
              🌅 Malecón Tarapacá
            </div>
            <div className="landmark-tag tag-belen" style={{ left: '52%', top: '68%' }}>
              🛶 Mercado de Belén
            </div>
            <div className="landmark-tag tag-plaza-28" style={{ left: '32%', top: '44%' }}>
              🌴 Plaza 28 de Julio
            </div>
            <div className="landmark-tag tag-bellavista" style={{ left: '20%', top: '14%' }}>
              🐟 Bellavista Nanay
            </div>

            {/* Pines interactivos de los vendedores */}
            {filteredVendors.map((vendor) => {
              const isSelected = selectedVendorPin?.id === vendor.id;

              return (
                <div
                  key={vendor.id}
                  className={`vendor-map-pin ${isSelected ? 'pin-active' : ''}`}
                  style={{
                    left: `${vendor.mapCoords.x}%`,
                    top: `${vendor.mapCoords.y}%`
                  }}
                  onClick={() => setSelectedVendorPin(vendor)}
                >
                  <div className="pin-pulse-ring"></div>
                  <div className="pin-avatar-badge">
                    <img src={vendor.image} alt={vendor.name} />
                  </div>
                  <div className="pin-title-label">
                    <span>{vendor.name.split(' ')[0]}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Tarjeta flotante con detalles del vendedor seleccionado */}
          {selectedVendorPin && (
            <div className="map-selected-vendor-card">
              <div className="selected-card-header">
                <img src={selectedVendorPin.image} alt={selectedVendorPin.name} className="selected-v-avatar" />
                <div className="selected-v-info">
                  <span className="selected-category-pill">{selectedVendorPin.category}</span>
                  <h3 className="selected-v-name">{selectedVendorPin.name}</h3>
                  <p className="selected-v-booth">🏪 {selectedVendorPin.boothName}</p>
                </div>
              </div>

              <div className="selected-card-body">
                <div className="detail-line">
                  <strong>📍 Ubicación exacta:</strong>
                  <span>{selectedVendorPin.locationDetail}</span>
                </div>
                <div className="detail-line">
                  <strong>⏰ Horario:</strong>
                  <span>{selectedVendorPin.hours}</span>
                </div>
                <div className="detail-line">
                  <strong>💳 Pagos:</strong>
                  <span>{selectedVendorPin.paymentMethods.join(' · ')}</span>
                </div>

                <div className="products-mini-list">
                  <strong>🔥 Productos de hoy:</strong>
                  <ul>
                    {selectedVendorPin.products.slice(0, 2).map((p) => (
                      <li key={p.id}>{p.name} ({p.price})</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="selected-card-footer">
                <a
                  href={`https://wa.me/${selectedVendorPin.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('¡Hola! Te vi en el mapa de VendeSueños Iquitos y quiero saber si estás atendiendo ahora.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-map-whatsapp"
                >
                  💬 Pedir por WhatsApp
                </a>
                <button
                  type="button"
                  className="btn-map-view-profile"
                  onClick={() => onSelectVendor(selectedVendorPin.id)}
                >
                  Ver perfil completo
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

