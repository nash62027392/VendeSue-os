import React, { useState } from 'react';
import { soundEngine } from '../utils/audioSynth';

export const LoginModal = ({ isOpen, onClose, onLoginSuccess, initialType = 'vendedor' }) => {
  const [activeTab, setActiveTab] = useState(initialType); // 'vendedor' o 'comprador'

  // Campos para vendedor
  const [sellerName, setSellerName] = useState('');
  const [sellerBooth, setSellerBooth] = useState('');
  const [sellerPhone, setSellerPhone] = useState('');
  const [sellerZone, setSellerZone] = useState('Plaza de Armas');
  const [sellerProducts, setSellerProducts] = useState('');

  // Campos para comprador
  const [buyerName, setBuyerName] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [buyerFavorite, setBuyerFavorite] = useState('');
  const [isTourist, setIsTourist] = useState(false);
  const [stayZone, setStayZone] = useState('Plaza de Armas');

  if (!isOpen) return null;

  const ZONE_COORDS = {
    'Plaza de Armas': { x: 47, y: 38 },
    'Boulevard / Malecón Tarapacá': { x: 63, y: 32 },
    'Mercado de Belén': { x: 54, y: 64 },
    'Plaza 28 de Julio': { x: 34, y: 49 },
    'Puerto Bellavista Nanay': { x: 22, y: 18 },
    'San Juan Bautista': { x: 18, y: 66 },
    'Punchana': { x: 38, y: 24 }
  };

  const handleSellerSubmit = (e) => {
    e.preventDefault();
    if (!sellerName.trim() || !sellerBooth.trim()) return;

    const userObj = {
      type: 'vendedor',
      vendorId: `v-user-${Date.now()}`,
      name: sellerName.trim(),
      booth: sellerBooth.trim(),
      alias: 'Emprendedor Loretano',
      category: 'Comida Típica Callejera',
      phone: sellerPhone.trim() || '+51 965 000 000',
      zone: sellerZone,
      locationDetail: `${sellerZone}, Iquitos`,
      hours: '8:00 AM - 6:00 PM',
      paymentMethods: ['Yape', 'Efectivo'],
      mapCoords: ZONE_COORDS[sellerZone] || { x: 47, y: 38 },
      avatar: '/images/hero-iquitos.jpg',
      products: sellerProducts.trim()
    };

    soundEngine.playCoinChime();
    onLoginSuccess(userObj);
    onClose();
  };

  const handleBuyerSubmit = (e) => {
    e.preventDefault();
    if (!buyerName.trim()) return;

    const userObj = {
      type: 'comprador',
      name: buyerName.trim(),
      phone: buyerPhone.trim(),
      favorite: buyerFavorite.trim(),
      isTourist,
      stayZone,
      avatar: '/images/camucamu-iquitos.jpg'
    };

    soundEngine.playCoinChime();
    onLoginSuccess(userObj);
    onClose();
  };

  return (
    <div className="modal-backdrop-vendesuenos" onClick={onClose}>
      <div className="modal-login-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-x" onClick={onClose} aria-label="Cerrar modal">✕</button>

        <div className="login-modal-header">
          <div className="login-logo-circle">
            <span>🏪</span>
          </div>
          <h2 className="login-modal-title">Bienvenido a Mi Venta, Mi Futuro</h2>
          <p className="login-modal-subtitle">Conectando a los ambulantes y familias de Iquitos, Loreto</p>
        </div>

        {/* Selector de Pestaña: Vendedor vs Comprador */}
        <div className="login-tabs-bar">
          <button
            type="button"
            className={`login-tab-btn ${activeTab === 'vendedor' ? 'active' : ''}`}
            onClick={() => setActiveTab('vendedor')}
          >
            🏪 Soy Vendedor Ambulante
          </button>
          <button
            type="button"
            className={`login-tab-btn ${activeTab === 'comprador' ? 'active' : ''}`}
            onClick={() => setActiveTab('comprador')}
          >
            🛍️ Soy Comprador / Vecino
          </button>
        </div>

        {/* Formulario Vendedor */}
        {activeTab === 'vendedor' ? (
          <form onSubmit={handleSellerSubmit} className="login-form-body">
            <div className="login-intro-note seller-note">
              📢 <strong>Vendedor Loretano:</strong> Registra tu carretilla para que los clientes te ubiquen en el mapa y te hagan pedidos directos por WhatsApp.
            </div>

            <div className="form-group-custom">
              <label>Tu nombre completo:</label>
              <input
                type="text"
                placeholder="Ej. Don Manuel Pinedo"
                value={sellerName}
                onChange={(e) => setSellerName(e.target.value)}
                required
                className="input-custom"
              />
            </div>

            <div className="form-group-custom">
              <label>Nombre de tu puesto o carretilla:</label>
              <input
                type="text"
                placeholder="Ej. Carretilla 'El Encanto del Aguaje'"
                value={sellerBooth}
                onChange={(e) => setSellerBooth(e.target.value)}
                required
                className="input-custom"
              />
            </div>

            <div className="form-group-custom">
              <label>Número de WhatsApp para pedidos:</label>
              <input
                type="tel"
                placeholder="Ej. 965 123 456"
                value={sellerPhone}
                onChange={(e) => setSellerPhone(e.target.value)}
                className="input-custom"
              />
            </div>

            <div className="form-group-custom">
              <label>Zona en Iquitos donde atiendes:</label>
              <select
                value={sellerZone}
                onChange={(e) => setSellerZone(e.target.value)}
                className="select-custom"
              >
                <option value="Plaza de Armas">Plaza de Armas / Jr. Próspero</option>
                <option value="Boulevard / Malecón Tarapacá">Boulevard / Malecón Tarapacá</option>
                <option value="Mercado de Belén">Mercado de Belén (Venecia Loretana)</option>
                <option value="Plaza 28 de Julio">Plaza 28 de Julio</option>
                <option value="Puerto Bellavista Nanay">Puerto Bellavista Nanay</option>
                <option value="San Juan Bautista">San Juan Bautista / Quiñones</option>
                <option value="Punchana">Punchana / Mercado Clavero</option>
              </select>
            </div>

            <div className="form-group-custom">
              <label>¿Qué productos vendes hoy?:</label>
              <input
                type="text"
                placeholder="Ej. Aguaje shambo, juanes de gallina, refrescos"
                value={sellerProducts}
                onChange={(e) => setSellerProducts(e.target.value)}
                className="input-custom"
              />
            </div>

            <button type="submit" className="btn-submit-login-orange">
              🏪 Acceder / Publicar mi Puesto en el Mapa
            </button>
          </form>
        ) : (
          /* Formulario Comprador */
          <form onSubmit={handleBuyerSubmit} className="login-form-body">
            <div className="login-intro-note buyer-note">
              💛 <strong>Comprador Solidario:</strong> Ingresa para guardar tus puestos favoritos, votar en las encuestas y dejar mensajes en el Muro de Apoyo.
            </div>

            <div className="form-group-custom">
              <label>Tu nombre:</label>
              <input
                type="text"
                placeholder="Ej. Carolina Vargas"
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                required
                className="input-custom"
              />
            </div>

            <div className="form-group-custom">
              <label>Teléfono o WhatsApp (opcional):</label>
              <input
                type="tel"
                placeholder="Ej. 984 000 111"
                value={buyerPhone}
                onChange={(e) => setBuyerPhone(e.target.value)}
                className="input-custom"
              />
            </div>

            <div className="form-group-custom">
              <label>¿Cuál es tu antojo callejero favorito de Iquitos?:</label>
              <input
                type="text"
                placeholder="Ej. Juane de gallina, tacacho, aguaje, camu camu"
                value={buyerFavorite}
                onChange={(e) => setBuyerFavorite(e.target.value)}
                className="input-custom"
              />
            </div>

            <div className="form-group-custom">
              <label>¿En qué zona o plaza de Iquitos te encuentras?</label>
              <select
                value={stayZone}
                onChange={(e) => setStayZone(e.target.value)}
                className="select-custom"
              >
                <option value="Plaza de Armas">Plaza de Armas (Centro)</option>
                <option value="Boulevard / Malecón Tarapacá">Boulevard / Malecón Tarapacá</option>
                <option value="Plaza 28 de Julio">Plaza 28 de Julio</option>
                <option value="Mercado de Belén">Mercado de Belén</option>
                <option value="Puerto Bellavista Nanay">Puerto Bellavista Nanay</option>
                <option value="San Juan Bautista">San Juan Bautista</option>
                <option value="Punchana">Punchana</option>
              </select>
            </div>

            <div className="tourist-checkbox-box">
              <label className="tourist-toggle-label">
                <input
                  type="checkbox"
                  checked={isTourist}
                  onChange={(e) => setIsTourist(e.target.checked)}
                />
                <span>🧳 <strong>Soy turista / visitante en Iquitos</strong> (ver rutas en el mapa)</span>
              </label>
            </div>

            <button type="submit" className="btn-submit-login-orange">
              🛍️ Ingresar como {isTourist ? 'Turista / Comprador' : 'Comprador'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

