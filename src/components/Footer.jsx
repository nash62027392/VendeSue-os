import React from 'react';
import { MobileExpandableText } from './MobileUI';

export const Footer = ({ onNavigate }) => {
  return (
    <footer className="vendesuenos-footer">
      <div className="section-container">
        <div className="footer-top-grid">
          <div className="footer-brand-col">
            <div className="footer-logo-row">
              <div className="footer-logo-icon">🏪</div>
              <div>
                <h3 className="footer-brand-name">Mi Venta, Mi Futuro</h3>
                <span className="footer-brand-tag">VISIBILIDAD AMBULANTE · IQUITOS</span>
              </div>
            </div>
            <MobileExpandableText
              className="footer-about-text"
              title="Mi Venta, Mi Futuro"
              subtitle="Visibilidad Ambulante · Iquitos"
              maxLength={95}
              text="Plataforma comunitaria dedicada a revalorar, apoyar y conectar a los vendedores ambulantes de Iquitos, Loreto, con tecnología libre, gratuita y solidaria."
            />
            <div className="footer-peru-flag">
              <span>🇵🇪 Hecho con orgullo loretano en la Amazonía Peruana</span>
            </div>
          </div>

          <div className="footer-links-col">
            <h4 className="footer-heading">Secciones</h4>
            <ul className="footer-nav-list">
              <li><button onClick={() => onNavigate('inicio')}>Inicio</button></li>
              <li><button onClick={() => onNavigate('catalogo')}>Catálogo de Productos</button></li>
              <li><button onClick={() => onNavigate('vendedores')}>Emprendedores de Iquitos</button></li>
              <li><button onClick={() => onNavigate('mapa')}>Mapa en Tiempo Real</button></li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h4 className="footer-heading">Comunidad</h4>
            <ul className="footer-nav-list">
              <li><button onClick={() => onNavigate('historias')}>Historias de Vida</button></li>
              <li><button onClick={() => onNavigate('comunidad')}>Muro de Apoyo</button></li>
              <li><button onClick={() => onNavigate('herramientas')}>Ruleta del Emprendimiento</button></li>
              <li><button onClick={() => onNavigate('herramientas')}>Encuesta en Vivo</button></li>
            </ul>
          </div>

          <div className="footer-contact-col">
            <h4 className="footer-heading">Zonas de Atención</h4>
            <p className="footer-contact-item">📍 Mercado de Belén · Jr. Ramírez Hurtado</p>
            <p className="footer-contact-item">📍 Malecón Tarapacá / Boulevard de Iquitos</p>
            <p className="footer-contact-item">📍 Plaza 28 de Julio & Plaza de Armas</p>
            <p className="footer-contact-item">📍 Puerto Bellavista Nanay</p>
            <div className="yape-plin-badge">
              <span>💳 Acepta Yape y Plin en la carretilla</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <p>© {new Date().getFullYear()} Mi Venta, Mi Futuro Iquitos · Cada puesto es un sueño. Ayudemos a que crezca.</p>
          <div className="footer-sub-links">
            <span>Comercio Justo</span>
            <span>·</span>
            <span>Economía Popular</span>
            <span>·</span>
            <span>Loreto - Perú</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

