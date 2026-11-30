import React, { useState } from 'react';
import { VENDORS_DATA, IQUITOS_MAP_ZONES } from '../data/vendesuenosData';

  const TOURIST_PRESET_SPOTS = [
    { id: 'spot-plaza', label: 'Plaza de Armas (Centro Histórico)', x: 47, y: 37 },
    { id: 'spot-malecon', label: 'Boulevard / Malecón Tarapacá', x: 63, y: 31 },
    { id: 'spot-28', label: 'Plaza 28 de Julio', x: 34, y: 49 },
    { id: 'spot-belen', label: 'Entrada Mercado de Belén', x: 54, y: 63 },
    { id: 'spot-nanay', label: 'Embarcadero Bellavista Nanay', x: 22, y: 18 },
    { id: 'spot-marina', label: 'Av. La Marina / Punchana', x: 38, y: 24 },
    { id: 'spot-quinones', label: 'Av. Quiñones / San Juan', x: 18, y: 66 }
  ];

  export const InteractiveMap = ({
    vendors = VENDORS_DATA,
    touristLocation,
    onSetTouristLocation,
    onSelectVendor
  }) => {
    const [selectedVendorPin, setSelectedVendorPin] = useState(vendors[0] || VENDORS_DATA[0]);
    const [activeZoneFilter, setActiveZoneFilter] = useState('Todas');
    const [isPickingMode, setIsPickingMode] = useState(false);
    const [gpsStatus, setGpsStatus] = useState('');

      const filteredVendors = vendors.filter((vendor) => {
        if (activeZoneFilter === 'Todas') return true;
        return vendor.zone.toLowerCase().includes(activeZoneFilter.toLowerCase());
      });

      // Calcular distancia aproximada en metros y tiempo en motocarro/caminando
      const getDistanceInfo = (from, to) => {
        if (!from || !to) return null;
        const dx = (to.x - from.x) * 42; // escala aproximada del centro de Iquitos (~4.2km ancho)
        const dy = (to.y - from.y) * 28;
        const meters = Math.round(Math.sqrt(dx * dx + dy * dy));
        const walkMins = Math.max(1, Math.round(meters / 75));
        const motoMins = Math.max(1, Math.round(meters / 350));
        return {
          meters,
          label: meters >= 1000 ? `${(meters / 1000).toFixed(1)} km` : `${meters} m`,
          walkMins,
          motoMins
        };
      };

      const handleMapClick = (e) => {
        if (!isPickingMode || !onSetTouristLocation) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = Math.max(5, Math.min(95, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
        const y = Math.max(8, Math.min(92, Math.round(((e.clientY - rect.top) / rect.height) * 100)));
        onSetTouristLocation({
          x,
          y,
          label: `Punto marcado en el mapa (${x}%, ${y}%)`
        });
        setIsPickingMode(false);
        setGpsStatus('¡Ubicación fijada en la calle seleccionada!');
      };

      const handleUseGPS = () => {
        if (!navigator.geolocation) {
          setGpsStatus('Tu navegador no soporta GPS. Usa el selector de zonas.');
          return;
        }
        setGpsStatus('Buscando tu ubicación en Iquitos...');
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const { latitude, longitude } = pos.coords;
            // Mapear coordenadas reales de Iquitos (-3.78 a -3.71 lat, -73.29 a -73.22 lon)
            const inIquitos = latitude < -3.65 && latitude > -3.85 && longitude < -73.15 && longitude > -73.35;
            if (inIquitos && onSetTouristLocation) {
              const x = Math.max(8, Math.min(92, Math.round(((longitude - -73.29) / 0.07) * 100)));
              const y = Math.max(10, Math.min(90, Math.round(((-3.71 - latitude) / 0.07) * 100)));
              onSetTouristLocation({ x, y, label: 'Tu ubicación GPS actual en Iquitos' });
              setGpsStatus('¡Ubicado por GPS en Iquitos!');
            } else if (onSetTouristLocation) {
              // Si está probando fuera de Iquitos, ubicamos en Plaza de Armas como referencia turística
              onSetTouristLocation({ x: 47, y: 37, label: 'Plaza de Armas (Referencia Turística)' });
              setGpsStatus('Ubicado en Plaza de Armas (referencia turística de Iquitos).');
            }
          },
          () => {
            if (onSetTouristLocation) {
              onSetTouristLocation({ x: 47, y: 37, label: 'Plaza de Armas (Centro)' });
            }
            setGpsStatus('Permiso de GPS no concedido. Ubicado en Plaza de Armas.');
          },
          { timeout: 5000 }
        );
      };

      const activeVendor = vendors.find((v) => v.id === selectedVendorPin?.id) || selectedVendorPin || vendors[0];
      const distanceInfo = touristLocation && activeVendor ? getDistanceInfo(touristLocation, activeVendor.mapCoords) : null;

      return (
        <section id="mapa" className="map-vendesuenos-section">
          <div className="section-container">
            <div className="section-title-centered">
              <span className="section-kicker-badge">🗺️ Mapa Detallado de Calles y Puestos de Iquitos</span>
              <h2 className="section-title-large">
                Ubicación en Tiempo Real de los <span className="text-orange-gradient">Vendedores Ambulantes</span>
              </h2>
              <p className="section-lead-subtitle">
                Explora las calles, jirones y plazas de Iquitos. Si eres turista o comprador, ubícate en el mapa para ver la ruta y distancia hacia cada puesto.
              </p>
            </div>

            {/* Barra de Ubicación del Turista / Comprador */}
            <div className="tourist-locator-bar">
              <div className="tourist-locator-title">
                <span>🧳</span>
                <div>
                  <strong>¿Eres turista o comprador? Ubícate en el mapa:</strong>
                  {gpsStatus && <small className="gps-status-msg">{gpsStatus}</small>}
                </div>
              </div>

              <div className="tourist-locator-controls">
                <select
                  className="tourist-spot-select"
                  value={TOURIST_PRESET_SPOTS.find((s) => s.label === touristLocation?.label)?.id || ''}
                  onChange={(e) => {
                    const spot = TOURIST_PRESET_SPOTS.find((s) => s.id === e.target.value);
                    if (spot && onSetTouristLocation) {
                      onSetTouristLocation({ x: spot.x, y: spot.y, label: spot.label });
                      setGpsStatus(`Ubicado en: ${spot.label}`);
                    }
                  }}
                >
                  <option value="">Elegir zona o plaza donde estás...</option>
                  {TOURIST_PRESET_SPOTS.map((spot) => (
                    <option key={spot.id} value={spot.id}>📍 {spot.label}</option>
                  ))}
                </select>

                <button
                  type="button"
                  className={`btn-pick-map-location ${isPickingMode ? 'picking-active' : ''}`}
                  onClick={() => setIsPickingMode((prev) => !prev)}
                >
                  {isPickingMode ? '👆 Haz clic en una calle del mapa...' : '📌 Marcar mi punto en el mapa'}
                </button>

                <button
                  type="button"
                  className="btn-gps-locate"
                  onClick={handleUseGPS}
                >
                  🛰️ Usar mi GPS
                </button>
              </div>
            </div>

            {/* Filtros de Zonas de Iquitos */}
            <div className="map-zones-filters">
              <button
                type="button"
                className={`zone-filter-pill ${activeZoneFilter === 'Todas' ? 'active' : ''}`}
                onClick={() => setActiveZoneFilter('Todas')}
              >
                📍 Todas las zonas ({vendors.length})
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

            {/* Contenedor del Mapa Interactivo de Iquitos con líneas de calles */}
            <div className="interactive-map-wrapper">
                <div
                  className={`iquitos-map-canvas-area ${isPickingMode ? 'cursor-crosshair-pick' : ''}`}
                  onClick={handleMapClick}
                >
                  {/* Mapa SVG Detallado de Calles, Jirones y Ríos de Iquitos */}
                  <svg
                    viewBox="0 0 1000 560"
                    preserveAspectRatio="none"
                    className="iquitos-streets-svg"
                    aria-hidden="true"
                  >
                    {/* Fondo de manzanas urbanas de Iquitos */}
                    <rect width="1000" height="560" fill="#fffaf0" />

                      {/* Río Nanay (Norte / Izquierda) */}
                      <path
                        d="M 0 135 Q 140 120, 260 80 T 520 40 L 1000 0 L 0 0 Z"
                        fill="#bae6fd"
                        opacity="0.85"
                      />
                      <path
                        d="M 0 135 Q 140 120, 260 80 T 520 40"
                        fill="none"
                        stroke="#38bdf8"
                        strokeWidth="4"
                      />

                      {/* Río Itaya / Amazonas (Este / Derecha) */}
                      <path
                        d="M 730 0 Q 700 180, 680 310 T 620 560 L 1000 560 L 1000 0 Z"
                        fill="#bae6fd"
                        opacity="0.85"
                      />
                      <path
                        d="M 730 0 Q 700 180, 680 310 T 620 560"
                        fill="none"
                        stroke="#38bdf8"
                        strokeWidth="4"
                      />

                      {/* Cuadrícula de Calles Secundarias (Manzanas) */}
                      <g stroke="#fed7aa" strokeWidth="2.5" opacity="0.75">
                        <line x1="120" y1="120" x2="120" y2="520" />
                        <line x1="200" y1="100" x2="200" y2="530" />
                        <line x1="280" y1="80" x2="280" y2="540" />
                        <line x1="360" y1="70" x2="360" y2="540" />
                        <line x1="440" y1="60" x2="440" y2="540" />
                        <line x1="520" y1="50" x2="520" y2="540" />
                        <line x1="590" y1="50" x2="590" y2="520" />

                        <line x1="80" y1="160" x2="690" y2="160" />
                        <line x1="80" y1="220" x2="685" y2="220" />
                        <line x1="80" y1="280" x2="680" y2="280" />
                        <line x1="80" y1="340" x2="670" y2="340" />
                        <line x1="80" y1="400" x2="655" y2="400" />
                        <line x1="80" y1="460" x2="640" y2="460" />
                      </g>

                      {/* Avenidas y Jirones Principales de Iquitos */}
                      {/* Av. La Marina (Norte - Punchana / Bellavista Nanay) */}
                      <path d="M 210 100 L 420 155 L 680 155" fill="none" stroke="#fb923c" strokeWidth="5" strokeLinecap="round" />
                      {/* Malecón Tarapacá (Boulevard) */}
                      <path d="M 675 110 L 635 280 L 580 420" fill="none" stroke="#ea580c" strokeWidth="5.5" strokeLinecap="round" />
                      {/* Jr. Próspero (Eje comercial) */}
                      <path d="M 480 95 L 480 455" fill="none" stroke="#ea580c" strokeWidth="5.5" />
                      {/* Jr. Putumayo */}
                      <path d="M 150 205 L 650 205" fill="none" stroke="#f97316" strokeWidth="4.5" />
                      {/* Jr. Morona */}
                      <path d="M 150 250 L 640 250" fill="none" stroke="#f97316" strokeWidth="4" />
                      {/* Jr. Bermúdez (Plaza 28 de Julio) */}
                      <path d="M 340 160 L 340 480" fill="none" stroke="#f97316" strokeWidth="4.5" />
                      {/* Jr. Ramírez Hurtado (Bajada a Belén) */}
                      <path d="M 480 355 L 590 385" fill="none" stroke="#c2410c" strokeWidth="5" strokeLinecap="round" />
                      {/* Av. Abelardo Quiñones (hacia San Juan) */}
                      <path d="M 340 280 L 140 420 L 60 480" fill="none" stroke="#fb923c" strokeWidth="5" strokeLinecap="round" />

                      {/* Plazas Verdes */}
                      <rect x="455" y="192" width="46" height="34" rx="6" fill="#86efac" stroke="#16a34a" strokeWidth="2" />
                      <rect x="318" y="262" width="46" height="36" rx="6" fill="#86efac" stroke="#16a34a" strokeWidth="2" />

                      {/* Nombres de Calles y Ríos sobre las líneas */}
                      <g fontFamily="Inter, sans-serif" fontWeight="700" fontSize="11" fill="#7c2d12">
                        <text x="488" y="140" transform="rotate(90 488 140)">Jr. Próspero</text>
                        <text x="646" y="210" transform="rotate(102 646 210)" fill="#9a3412">Malecón Tarapacá</text>
                        <text x="210" y="199">Jr. Putumayo</text>
                        <text x="210" y="244">Jr. Morona</text>
                        <text x="348" y="345" transform="rotate(90 348 345)">Jr. Bermúdez</text>
                        <text x="275" y="114" transform="rotate(14 275 114)">Av. La Marina</text>
                        <text x="165" y="395" transform="rotate(-35 165 395)">Av. Quiñones (San Juan)</text>
                        <text x="505" y="352" transform="rotate(15 505 352)" fill="#9a3412">Jr. Ramírez Hurtado (Belén)</text>
                      </g>

                      {/* Nombres de Ríos */}
                      <text x="30" y="42" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="15" fill="#0369a1">
                        🌊 Río Nanay (Embarcadero)
                      </text>
                      <text x="755" y="260" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="15" fill="#0369a1">
                        🌊 Río Itaya / Amazonas
                      </text>
                      <text x="770" y="285" fontFamily="Inter, sans-serif" fontWeight="600" fontSize="12" fill="#0284c7">
                        🛶 Zona Fluvial de Belén
                      </text>

                      {/* Línea de ruta punteada desde Turista hasta Vendedor Seleccionado */}
                      {touristLocation && activeVendor && (
                        <line
                          x1={touristLocation.x * 10}
                          y1={touristLocation.y * 5.6}
                          x2={activeVendor.mapCoords.x * 10}
                          y2={activeVendor.mapCoords.y * 5.6}
                          stroke="#2563eb"
                          strokeWidth="4"
                          strokeDasharray="8 6"
                          strokeLinecap="round"
                        />
                      )}
                  </svg>

                  {/* Marcadores de referencia geográfica */}
                  <div className="landmark-tag tag-plaza-armas" style={{ left: '47.5%', top: '37%' }}>
                    🏛️ Plaza de Armas
                  </div>
                    <div className="landmark-tag tag-boulevard" style={{ left: '63%', top: '31%' }}>
                      🌅 Boulevard
                    </div>
                      <div className="landmark-tag tag-belen" style={{ left: '54%', top: '67%' }}>
                        🛶 Belén
                      </div>
                        <div className="landmark-tag tag-plaza-28" style={{ left: '34%', top: '49%' }}>
                          🌴 Plaza 28 de Julio
                        </div>
                          <div className="landmark-tag tag-bellavista" style={{ left: '22%', top: '14%' }}>
                            🐟 Bellavista Nanay
                          </div>

                          {/* Pin de ubicación del Turista / Comprador */}
                          {touristLocation && (
                            <div
                              className="tourist-map-pin"
                              style={{
                                left: `${touristLocation.x}%`,
                                top: `${touristLocation.y}%`
                              }}
                            >
                              <div className="tourist-pulse-ring"></div>
                              <div className="tourist-pin-badge">🧳</div>
                              <div className="tourist-pin-label">Tú estás aquí</div>
                            </div>
                          )}

                          {/* Pines interactivos de los vendedores */}
                          {filteredVendors.map((vendor) => {
                            const isSelected = activeVendor?.id === vendor.id;

                            return (
                              <div
                                key={vendor.id}
                                className={`vendor-map-pin ${isSelected ? 'pin-active' : ''}`}
                                style={{
                                  left: `${vendor.mapCoords.x}%`,
                                  top: `${vendor.mapCoords.y}%`
                                }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedVendorPin(vendor);
                                }}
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

                          {/* Leyenda del mapa */}
                          <div className="map-legend-box">
                            <span><strong>🟠</strong> Puesto ambulante</span>
                            <span><strong>🧳</strong> Tu ubicación</span>
                            <span><strong>---</strong> Ruta sugerida</span>
                          </div>
                        </div>

                          {/* Tarjeta flotante con detalles del vendedor seleccionado y distancia desde el turista */ }
          {activeVendor && (
                          <div className="map-selected-vendor-card">
                            <div className="selected-card-header">
                              <img src={activeVendor.image} alt={activeVendor.name} className="selected-v-avatar" />
                              <div className="selected-v-info">
                                <span className="selected-category-pill">{activeVendor.category}</span>
                                <h3 className="selected-v-name">{activeVendor.name}</h3>
                                <p className="selected-v-booth">🏪 {activeVendor.boothName}</p>
                              </div>
                            </div>

                            {distanceInfo && (
                              <div className="tourist-distance-banner">
                                <span>🧭 A <strong>{distanceInfo.label}</strong> de tu ubicación</span>
                                <small>🚶 {distanceInfo.walkMins} min a pie · 🛺 {distanceInfo.motoMins} min en motocarro</small>
                              </div>
                            )}

                            <div className="selected-card-body">
                              <div className="detail-line">
                                <strong>📍 Ubicación exacta:</strong>
                                <span>{activeVendor.locationDetail}</span>
                              </div>
                              <div className="detail-line">
                                <strong>⏰ Horario:</strong>
                                <span>{activeVendor.hours}</span>
                              </div>
                              <div className="detail-line">
                                <strong>💳 Pagos:</strong>
                                <span>{activeVendor.paymentMethods?.join(' · ')}</span>
                              </div>

                              <div className="products-mini-list">
                                <strong>🔥 Productos de hoy:</strong>
                                <ul>
                                    {
                                      activeVendor.products.slice(0, 3).map((p) => (
                                        <li key={p.id}>{p.name} ({p.price})</li>
                                      ))
                                    }
                  </ul>
                              </div>
                            </div>

                            <div className="selected-card-footer">
                              <a
                                href={`https://wa.me/${activeVendor.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('¡Hola! Te vi en el mapa de Mi Venta, Mi Futuro Iquitos y quiero saber si estás atendiendo ahora.')}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-map-whatsapp"
                              >
                                💬 Pedir por WhatsApp
                              </a>
                              <button
                                type="button"
                                className="btn-map-view-profile"
                                onClick={() => onSelectVendor(activeVendor.id)}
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
