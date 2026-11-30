import React, { useState, useEffect } from 'react';
import { soundEngine } from '../utils/audioSynth';

const IQUITOS_IMAGES = [
  { label: 'Aguaje / Frutas', url: '/images/aguaje-iquitos.jpg' },
  { label: 'Juane / Tacacho', url: '/images/juane-iquitos.jpg' },
  { label: 'Camu Camu / Refrescos', url: '/images/camucamu-iquitos.jpg' },
  { label: 'Artesanía Chambira', url: '/images/chambira-iquitos.jpg' },
  { label: 'Paiche Asado', url: '/images/paiche-iquitos.jpg' },
  { label: 'Puesto Ambulante', url: '/images/hero-iquitos.jpg' }
];

const ZONE_DEFAULT_COORDS = {
  'Plaza de Armas': { x: 47, y: 38 },
  'Boulevard / Malecón Tarapacá': { x: 63, y: 32 },
  'Mercado de Belén': { x: 54, y: 64 },
  'Plaza 28 de Julio': { x: 34, y: 49 },
  'Puerto Bellavista Nanay': { x: 22, y: 18 },
  'San Juan Bautista': { x: 18, y: 66 },
  'Punchana': { x: 38, y: 24 }
};

export const ProfileModal = ({
  isOpen,
  onClose,
  user,
  onUpdateUser,
  vendors = [],
  products = [],
  onPublishProduct,
  onDeleteProduct,
  favoriteVendorIds = [],
  onToggleFavorite,
  touristLocation,
  onSetTouristLocation,
  onGoToMap,
  onSelectVendor
}) => {
  const [activeTab, setActiveTab] = useState('perfil');

  // Estados editables del perfil
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [avatar, setAvatar] = useState('/images/hero-iquitos.jpg');

  // Campos de vendedor
  const [booth, setBooth] = useState('');
  const [alias, setAlias] = useState('');
  const [category, setCategory] = useState('Comida Típica Callejera');
  const [zone, setZone] = useState('Plaza de Armas');
  const [locationDetail, setLocationDetail] = useState('');
  const [hours, setHours] = useState('8:00 AM - 6:00 PM');
  const [story, setStory] = useState('');
  const [paymentMethods, setPaymentMethods] = useState(['Yape', 'Efectivo']);
  const [mapCoords, setMapCoords] = useState({ x: 47, y: 38 });

  // Campos de comprador / turista
  const [favoriteFood, setFavoriteFood] = useState('');
  const [isTourist, setIsTourist] = useState(false);
  const [originCity, setOriginCity] = useState('');
  const [stayZone, setStayZone] = useState('Plaza de Armas');

  // Formulario de nuevo producto (vendedor)
  const [prodName, setProdName] = useState('');
  const [prodPrice, setProdPrice] = useState('');
  const [prodCategory, setProdCategory] = useState('Comida Típica');
  const [prodDesc, setProdDesc] = useState('');
  const [prodImage, setProdImage] = useState('/images/juane-iquitos.jpg');

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setPhone(user.phone || '');
      setAvatar(user.avatar || (user.type === 'vendedor' ? '/images/hero-iquitos.jpg' : '/images/camucamu-iquitos.jpg'));
      setBooth(user.booth || '');
      setAlias(user.alias || 'Emprendedor Loretano');
      setCategory(user.category || 'Comida Típica Callejera');
      setZone(user.zone || 'Plaza de Armas');
      setLocationDetail(user.locationDetail || `Esquina principal en ${user.zone || 'Iquitos'}`);
      setHours(user.hours || '8:00 AM - 6:00 PM');
      setStory(user.story || 'Emprendiendo en las calles de Iquitos con esfuerzo y calidad para mi familia.');
      setPaymentMethods(user.paymentMethods || ['Yape', 'Efectivo']);
      setMapCoords(user.mapCoords || ZONE_DEFAULT_COORDS[user.zone] || { x: 47, y: 38 });

      setFavoriteFood(user.favorite || '');
      setIsTourist(Boolean(user.isTourist));
      setOriginCity(user.originCity || '');
      setStayZone(user.stayZone || 'Plaza de Armas');
    }
  }, [user, isOpen]);

  if (!isOpen || !user) return null;

  const isSeller = user.type === 'vendedor';

  const handlePhotoUpload = (e, setter) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setter(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const togglePaymentMethod = (method) => {
    setPaymentMethods((prev) =>
      prev.includes(method) ? prev.filter((m) => m !== method) : [...prev, method]
    );
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (isSeller) {
      onUpdateUser({
        ...user,
        name: name.trim(),
        phone: phone.trim() || '+51 965 000 000',
        avatar,
        booth: booth.trim() || 'Mi Puesto Ambulante',
        alias: alias.trim() || 'Emprendedor de Iquitos',
        category,
        zone,
        locationDetail: locationDetail.trim() || zone,
        hours: hours.trim() || '8:00 AM - 6:00 PM',
        story: story.trim(),
        paymentMethods: paymentMethods.length ? paymentMethods : ['Efectivo'],
        mapCoords
      });
    } else {
      const coords = ZONE_DEFAULT_COORDS[stayZone] || { x: 47, y: 38 };
      onUpdateUser({
        ...user,
        name: name.trim(),
        phone: phone.trim(),
        avatar,
        favorite: favoriteFood.trim(),
        isTourist,
        originCity: originCity.trim(),
        stayZone
      });
      if (onSetTouristLocation) {
        onSetTouristLocation({
          x: coords.x,
          y: coords.y,
          label: `${stayZone}${isTourist ? ' (Turista)' : ''}`
        });
      }
    }
    soundEngine.playCoinChime();
  };

  const handleCreateProduct = (e) => {
    e.preventDefault();
    if (!prodName.trim() || !prodPrice) return;
    const numericPrice = parseFloat(prodPrice) || 5;

    onPublishProduct({
      id: `prod-user-${Date.now()}`,
      name: prodName.trim(),
      category: prodCategory,
      price: numericPrice,
      priceFormatted: `S/. ${numericPrice.toFixed(2)}`,
      vendorName: name || user.name,
      vendorAlias: alias || booth || 'Vendedor Local',
      vendorId: user.vendorId,
      zone: zone || 'Iquitos',
      phone: phone || user.phone || '+51965000000',
      badge: '🆕 Recién Publicado',
      image: prodImage,
      description: prodDesc.trim() || 'Producto fresco preparado hoy en las calles de Iquitos.'
    });

    setProdName('');
    setProdPrice('');
    setProdDesc('');
    soundEngine.playWinFanfare();
  };

  const myProducts = products.filter((p) => p.vendorId === user.vendorId);
  const favoriteVendors = vendors.filter((v) => favoriteVendorIds.includes(v.id));

  return (
    <div className="modal-backdrop-vendesuenos" onClick={onClose}>
      <div className="modal-profile-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-x" onClick={onClose} aria-label="Cerrar perfil">✕</button>

        {/* Cabecera del Perfil */}
        <div className="profile-modal-header">
          <img src={avatar} alt={name} className="profile-header-avatar" />
          <div className="profile-header-info">
            <span className="profile-role-pill">
              {isSeller ? '🏪 Perfil de Vendedor Ambulante' : isTourist ? '🧳 Perfil de Turista / Comprador' : '🛍️ Perfil de Comprador'}
            </span>
            <h2 className="profile-header-title">{name || user.name}</h2>
            <p className="profile-header-sub">
              {isSeller ? `Puesto: ${booth || user.booth} · 📍 ${zone}` : `Zona en Iquitos: ${stayZone}`}
            </p>
          </div>
        </div>

        {/* Pestañas internas */}
        <div className="login-tabs-bar">
          <button
            type="button"
            className={`login-tab-btn ${activeTab === 'perfil' ? 'active' : ''}`}
            onClick={() => setActiveTab('perfil')}
          >
            {isSeller ? '✏️ Editar Mi Puesto y Ubicación' : '✏️ Editar Mi Perfil'}
          </button>
          <button
            type="button"
            className={`login-tab-btn ${activeTab === 'actividad' ? 'active' : ''}`}
            onClick={() => setActiveTab('actividad')}
          >
            {isSeller ? `🛒 Mis Productos (${myProducts.length})` : '🗺️ ¿Dónde Comprar? & Favoritos'}
          </button>
        </div>

        {/* CONTENIDO TAB 1: EDICIÓN DE PERFIL */}
        {activeTab === 'perfil' && (
          <form onSubmit={handleSaveProfile} className="profile-edit-form">
            <div className="profile-two-cols">
              <div className="form-group-custom">
                <label>Tu nombre completo:</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="input-custom"
                />
              </div>

              <div className="form-group-custom">
                <label>WhatsApp / Teléfono:</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+51 965 123 456"
                  className="input-custom"
                />
              </div>
            </div>

            {/* Selector de Foto */}
            <div className="form-group-custom">
              <label>Foto de perfil / puesto:</label>
              <div className="profile-photo-picker-row">
                <label className="btn-upload-photo-sm">
                  📷 Subir foto
                  <input type="file" accept="image/*" onChange={(e) => handlePhotoUpload(e, setAvatar)} style={{ display: 'none' }} />
                </label>
                <div className="preset-mini-thumbs">
                  {IQUITOS_IMAGES.map((img, i) => (
                    <img
                      key={i}
                      src={img.url}
                      alt={img.label}
                      title={img.label}
                      className={`mini-thumb-opt ${avatar === img.url ? 'selected' : ''}`}
                      onClick={() => setAvatar(img.url)}
                    />
                  ))}
                </div>
              </div>
            </div>

            {isSeller ? (
              <>
                <div className="profile-two-cols">
                  <div className="form-group-custom">
                    <label>Nombre de tu puesto o carretilla:</label>
                    <input
                      type="text"
                      value={booth}
                      onChange={(e) => setBooth(e.target.value)}
                      required
                      className="input-custom"
                    />
                  </div>
                  <div className="form-group-custom">
                    <label>Tu apodo o especialidad:</label>
                    <input
                      type="text"
                      value={alias}
                      onChange={(e) => setAlias(e.target.value)}
                      placeholder="Ej. El Rey del Tacacho"
                      className="input-custom"
                    />
                  </div>
                </div>

                <div className="profile-two-cols">
                  <div className="form-group-custom">
                    <label>Categoría de venta:</label>
                    <select value={category} onChange={(e) => setCategory(e.target.value)} className="select-custom">
                      <option value="Comida Típica Callejera">Comida Típica Callejera</option>
                      <option value="Frutas Amazónicas">Frutas Amazónicas</option>
                      <option value="Bebidas y Refrescos Heladitos">Bebidas y Refrescos Heladitos</option>
                      <option value="Artesanías Amazónicas">Artesanías Amazónicas</option>
                      <option value="Pescados y Parrilla Amazónica">Pescados y Parrilla Amazónica</option>
                    </select>
                  </div>
                  <div className="form-group-custom">
                    <label>Horario de atención:</label>
                    <input
                      type="text"
                      value={hours}
                      onChange={(e) => setHours(e.target.value)}
                      placeholder="Ej. 7:00 AM - 5:00 PM"
                      className="input-custom"
                    />
                  </div>
                </div>

                <div className="profile-two-cols">
                  <div className="form-group-custom">
                    <label>Zona principal en Iquitos:</label>
                    <select
                      value={zone}
                      onChange={(e) => {
                        const newZ = e.target.value;
                        setZone(newZ);
                        if (ZONE_DEFAULT_COORDS[newZ]) {
                          setMapCoords(ZONE_DEFAULT_COORDS[newZ]);
                        }
                      }}
                      className="select-custom"
                    >
                      {Object.keys(ZONE_DEFAULT_COORDS).map((z) => (
                        <option key={z} value={z}>{z}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group-custom">
                    <label>Esquina o referencia exacta:</label>
                    <input
                      type="text"
                      value={locationDetail}
                      onChange={(e) => setLocationDetail(e.target.value)}
                      placeholder="Ej. Jr. Próspero cdra 5 frente a la botica"
                      className="input-custom"
                    />
                  </div>
                </div>

                {/* Mini-mapa para marcar su ubicación exacta */}
                <div className="form-group-custom">
                  <label>📍 Haz clic en el mini-mapa para ajustar la ubicación exacta de tu puesto:</label>
                  <div
                    className="mini-map-picker"
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const x = Math.max(8, Math.min(92, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
                      const y = Math.max(10, Math.min(90, Math.round(((e.clientY - rect.top) / rect.height) * 100)));
                      setMapCoords({ x, y });
                    }}
                  >
                    <span className="mini-map-label">Plaza de Armas (Centro) · Belén (Abajo) · Nanay (Arriba Izq.)</span>
                    <div className="mini-map-pin" style={{ left: `${mapCoords.x}%`, top: `${mapCoords.y}%` }}>
                      🏪 Aquí ({mapCoords.x}%, {mapCoords.y}%)
                    </div>
                  </div>
                </div>

                <div className="form-group-custom">
                  <label>Métodos de pago aceptados:</label>
                  <div className="payment-checkboxes">
                    {['Yape', 'Plin', 'Efectivo'].map((pm) => (
                      <label key={pm} className="pm-check-pill">
                        <input
                          type="checkbox"
                          checked={paymentMethods.includes(pm)}
                          onChange={() => togglePaymentMethod(pm)}
                        />
                        <span>{pm}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="form-group-custom">
                  <label>Tu historia o mensaje para los clientes:</label>
                  <textarea
                    rows={3}
                    value={story}
                    onChange={(e) => setStory(e.target.value)}
                    className="note-textarea"
                  />
                </div>
              </>
            ) : (
              /* Campos editables Comprador / Turista */
              <>
                <div className="tourist-checkbox-box">
                  <label className="tourist-toggle-label">
                    <input
                      type="checkbox"
                      checked={isTourist}
                      onChange={(e) => setIsTourist(e.target.checked)}
                    />
                    <span>🧳 <strong>Soy turista o visitante en Iquitos</strong> (muestra mi ubicación y rutas en el mapa)</span>
                  </label>
                </div>

                <div className="profile-two-cols">
                  <div className="form-group-custom">
                    <label>¿En qué zona o plaza de Iquitos te encuentras?</label>
                    <select value={stayZone} onChange={(e) => setStayZone(e.target.value)} className="select-custom">
                      {Object.keys(ZONE_DEFAULT_COORDS).map((z) => (
                        <option key={z} value={z}>{z}</option>
                      ))}
                    </select>
                  </div>

                  {isTourist && (
                    <div className="form-group-custom">
                      <label>¿De dónde nos visitas? (Opcional)</label>
                      <input
                        type="text"
                        value={originCity}
                        onChange={(e) => setOriginCity(e.target.value)}
                        placeholder="Ej. Lima, Cusco, España..."
                        className="input-custom"
                      />
                    </div>
                  )}
                </div>

                <div className="form-group-custom">
                  <label>¿Cuál es tu antojo o comida favorita de la selva?</label>
                  <input
                    type="text"
                    value={favoriteFood}
                    onChange={(e) => setFavoriteFood(e.target.value)}
                    placeholder="Ej. Juane de gallina, aguaje, camu camu, artesanías..."
                    className="input-custom"
                  />
                </div>
              </>
            )}

            <div className="profile-form-actions">
              <button type="submit" className="btn-submit-login-orange">
                💾 Guardar Cambios de Mi Perfil
              </button>
              <button
                type="button"
                className="btn-go-to-map-outline"
                onClick={() => {
                  onClose();
                  onGoToMap();
                }}
              >
                🗺️ Ver en el Mapa
              </button>
            </div>
          </form>
        )}

        {/* CONTENIDO TAB 2 PARA VENDEDOR: PUBLICAR Y VER MIS PRODUCTOS */}
        {activeTab === 'actividad' && isSeller && (
          <div className="seller-products-manager">
            <form onSubmit={handleCreateProduct} className="publish-product-box">
              <h3 className="box-subtitle">➕ Publicar un Nuevo Producto en el Catálogo</h3>
              <div className="profile-two-cols">
                <div className="form-group-custom">
                  <label>Nombre del producto:</label>
                  <input
                    type="text"
                    placeholder="Ej. Tacacho con cecina especial"
                    value={prodName}
                    onChange={(e) => setProdName(e.target.value)}
                    required
                    className="input-custom"
                  />
                </div>
                <div className="form-group-custom">
                  <label>Precio (S/.):</label>
                  <input
                    type="number"
                    step="0.50"
                    min="0.50"
                    placeholder="Ej. 12.00"
                    value={prodPrice}
                    onChange={(e) => setProdPrice(e.target.value)}
                    required
                    className="input-custom"
                  />
                </div>
              </div>

              <div className="profile-two-cols">
                <div className="form-group-custom">
                  <label>Categoría:</label>
                  <select value={prodCategory} onChange={(e) => setProdCategory(e.target.value)} className="select-custom">
                    <option value="Comida Típica">Comida Típica</option>
                    <option value="Frutas Frescas">Frutas Frescas</option>
                    <option value="Bebidas">Bebidas</option>
                    <option value="Artesanías">Artesanías</option>
                    <option value="Pescados y Parrilla">Pescados y Parrilla</option>
                  </select>
                </div>
                <div className="form-group-custom">
                  <label>Foto del producto:</label>
                  <div className="profile-photo-picker-row">
                    <label className="btn-upload-photo-sm">
                      📷 Subir
                      <input type="file" accept="image/*" onChange={(e) => handlePhotoUpload(e, setProdImage)} style={{ display: 'none' }} />
                    </label>
                    <div className="preset-mini-thumbs">
                      {IQUITOS_IMAGES.slice(0, 5).map((img, i) => (
                        <img
                          key={i}
                          src={img.url}
                          alt={img.label}
                          title={img.label}
                          className={`mini-thumb-opt ${prodImage === img.url ? 'selected' : ''}`}
                          onClick={() => setProdImage(img.url)}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-group-custom">
                <label>Descripción corta:</label>
                <input
                  type="text"
                  placeholder="Ej. Preparado con plátano bellaco y cecina ahumada al carbón."
                  value={prodDesc}
                  onChange={(e) => setProdDesc(e.target.value)}
                  className="input-custom"
                />
              </div>

              <button type="submit" className="btn-publish-prod-green">
                🚀 Publicar Producto Ahora
              </button>
            </form>

            <div className="my-published-products-list">
              <h3 className="box-subtitle">📦 Productos activos en tu puesto ({myProducts.length})</h3>
              {myProducts.length > 0 ? (
                <div className="mini-products-grid">
                  {myProducts.map((p) => (
                    <div key={p.id} className="mini-prod-item">
                      <img src={p.image} alt={p.name} />
                      <div className="mini-prod-info">
                        <strong>{p.name}</strong>
                        <span>{p.priceFormatted} · {p.category}</span>
                      </div>
                      <button
                        type="button"
                        className="btn-del-mini-prod"
                        onClick={() => onDeleteProduct(p.id)}
                        title="Eliminar producto"
                      >
                        🗑️
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="empty-mini-msg">Aún no has publicado productos propios. ¡Usa el formulario de arriba para mostrar lo que vendes hoy!</p>
              )}
            </div>
          </div>
        )}

        {/* CONTENIDO TAB 2 PARA COMPRADOR / TURISTA: ¿DÓNDE COMPRAR? & FAVORITOS */}
        {activeTab === 'actividad' && !isSeller && (
          <div className="buyer-guide-panel">
            <div className="buyer-location-card">
              <div>
                <strong>📍 Tu punto actual en Iquitos:</strong>
                <p>{touristLocation?.label || stayZone}</p>
              </div>
              <button
                type="button"
                className="btn-open-map-from-profile"
                onClick={() => {
                  onClose();
                  onGoToMap();
                }}
              >
                🗺️ Ver Mi Ruta en el Mapa
              </button>
            </div>

            <h3 className="box-subtitle">❤️ Mis Puestos Favoritos ({favoriteVendors.length})</h3>
            {favoriteVendors.length > 0 ? (
              <div className="buyer-vendors-list">
                {favoriteVendors.map((v) => (
                  <div key={v.id} className="buyer-vendor-row">
                    <img src={v.image} alt={v.name} />
                    <div className="bv-info">
                      <strong>{v.name}</strong>
                      <span>{v.boothName} · 📍 {v.zone}</span>
                    </div>
                    <div className="bv-actions">
                      <button
                        type="button"
                        className="btn-bv-view"
                        onClick={() => {
                          onClose();
                          onSelectVendor(v.id);
                        }}
                      >
                        Ver
                      </button>
                      <button type="button" className="btn-bv-unfav" onClick={() => onToggleFavorite(v.id)}>
                        💔
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="empty-mini-msg">Todavía no guardaste favoritos. Toca el corazón 🤍 en cualquier vendedor de Iquitos para guardarlo aquí.</p>
            )}

            <h3 className="box-subtitle mt-4">🛒 ¿Dónde puedo comprar cerca hoy en Iquitos?</h3>
            <div className="buyer-vendors-list">
              {vendors.map((v) => (
                <div key={v.id} className="buyer-vendor-row">
                  <img src={v.image} alt={v.name} />
                  <div className="bv-info">
                    <strong>{v.name} ({v.category})</strong>
                    <span>📍 {v.locationDetail}</span>
                    <small>⏰ {v.hours} · 💳 {v.paymentMethods?.join(', ')}</small>
                  </div>
                  <div className="bv-actions">
                    <a
                      href={`https://wa.me/${v.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`¡Hola ${v.name}! Estoy en ${stayZone} y quiero ubicarte para comprar.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-bv-wa"
                    >
                      💬 WhatsApp
                    </a>
                    <button
                      type="button"
                      className="btn-bv-view"
                      onClick={() => {
                        onClose();
                        onGoToMap();
                      }}
                    >
                      🗺️ Mapa
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

