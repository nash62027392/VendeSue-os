import React, { useState } from 'react';
import { PRODUCTS_CATALOG } from '../data/vendesuenosData';
import { MobileCarousel, MobileExpandableText } from './MobileUI';

export const CatalogSection = ({ products = PRODUCTS_CATALOG, onSelectVendor }) => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'Todos',
    'Comida Típica',
    'Frutas Frescas',
    'Bebidas',
    'Artesanías',
    'Pescados y Parrilla'
  ];

  const filteredProducts = products.filter((prod) => {
    const matchesCategory = selectedCategory === 'Todos' || prod.category === selectedCategory;
    const matchesSearch =
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.vendorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.zone.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const generateWhatsAppLink = (product) => {
    const message = encodeURIComponent(
      `¡Hola ${product.vendorName}! Vi su producto "${product.name}" (${product.priceFormatted}) en Mi Venta, Mi Futuro Iquitos y me gustaría comprarlo. ¿Dónde se encuentra ubicado hoy?`
    );
    return `https://wa.me/${product.phone.replace(/[^0-9]/g, '')}?text=${message}`;
  };

  return (
    <section id="catalogo" className="catalog-vendesuenos-section">
      <div className="section-container">
        <div className="section-title-centered">
          <span className="section-kicker-badge">🛒 Sabores y Creaciones de la Selva</span>
          <h2 className="section-title-large">
            Catálogo de Productos de <span className="text-orange-gradient">Nuestros Ambulantes</span>
          </h2>
          <p className="section-lead-subtitle">
            Compra directamente a los productores y cocineros de las calles de Iquitos. Sin intermediarios, fresco y con el calor de nuestra gente.
          </p>
        </div>

        {/* Barra de Filtros y Búsqueda */}
        <div className="catalog-toolbar">
          <div className="category-pill-filters">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill-item ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="catalog-search-box">
            <span className="search-glass-icon">🔍</span>
            <input
              type="text"
              placeholder="Buscar juane, aguaje, chambira, zona..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="catalog-search-input"
            />
            {searchQuery && (
              <button className="btn-clear-search" onClick={() => setSearchQuery('')}>✕</button>
            )}
          </div>
        </div>

        {/* Grilla de Productos */}
        <MobileCarousel className="products-grid-container" itemCount={filteredProducts.length}>
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div key={product.id} className="product-item-card">
                <div className="product-card-media">
                  <img src={product.image} alt={product.name} className="product-card-img" />
                  {product.badge && (
                    <span className="product-ribbon-badge">{product.badge}</span>
                  )}
                  <span className="product-category-tag">{product.category}</span>
                </div>

                <div className="product-card-content">
                  <div className="product-pricing-row">
                    <span className="product-price-tag">{product.priceFormatted}</span>
                    <span className="product-zone-tag">📍 {product.zone}</span>
                  </div>

                  <h3 className="product-name-heading">{product.name}</h3>
                  <MobileExpandableText
                    className="product-description-snippet"
                    title={product.name}
                    subtitle={`${product.vendorName} · ${product.priceFormatted}`}
                    maxLength={85}
                    text={product.description}
                  />

                  <div className="product-vendor-meta">
                    <div className="vendor-avatar-pill">
                      <span>🏪</span>
                      <div className="vendor-names">
                        <strong className="v-name">{product.vendorName}</strong>
                        <small className="v-alias">{product.vendorAlias}</small>
                      </div>
                    </div>
                  </div>

                  <div className="product-actions-bar">
                    <a
                      href={generateWhatsAppLink(product)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp-direct"
                    >
                      <span className="wa-icon">💬</span>
                      <span>Pedir por WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      className="btn-view-vendor-profile"
                      onClick={() => onSelectVendor(product.vendorId)}
                      title="Ver puesto completo de este vendedor"
                    >
                      Ver puesto
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-catalog-state">
              <span className="empty-icon">🛶</span>
              <h3>No encontramos productos con esa búsqueda</h3>
              <p>Prueba buscando con palabras como "aguaje", "juane", "chambira" o selecciona otra categoría.</p>
              <button className="btn-reset-filters" onClick={() => { setSelectedCategory('Todos'); setSearchQuery(''); }}>
                Ver todos los productos
              </button>
            </div>
          )}
        </MobileCarousel>
      </div>
    </section>
  );
};

