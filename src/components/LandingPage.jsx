import React from 'react';
import { IconShield, IconEye, IconPhone, IconMail, IconCheck, IconAlertCircle } from './icons';

export const LandingPage = ({ articles, onReadArticle, onScrollToSection }) => {
  // Solo mostramos artículos publicados en la página pública
  const publishedArticles = articles.filter((a) => a.status === 'Publicado');

  return (
    <div className="landing-page">
      {/* 1. Hero Section */}
      <section id="inicio" className="hero-section-container">
        <div className="hero-box">
          <div className="hero-content">
            <h1 className="hero-title">
              Detén el ciberbullying.<br />
              <span className="hero-title-accent">Tu voz importa.</span>
            </h1>
            <p className="hero-subtitle">
              Aprende a identificar, prevenir y denunciar el acoso en línea en nuestra comunidad escolar.
            </p>
            <div className="hero-cta-group">
              <button
                className="btn btn-hero-dark"
                onClick={() => onScrollToSection('recursos')}
              >
                Conoce cómo prevenirlo
              </button>
            </div>
          </div>

          <div className="hero-image-container">
            <div className="hero-image-placeholder">
              <div className="hero-illustration">
                <svg viewBox="0 0 400 300" className="hero-svg" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="400" height="300" rx="16" fill="#EBF2FE" />
                  <circle cx="200" cy="130" r="64" fill="#3B82F6" fillOpacity="0.12" />
                  <path d="M200 80L240 100V136C240 166 220 192 200 200C180 192 160 166 160 136V100L200 80Z" fill="#3B82F6" />
                  <path d="M190 135L198 143L214 125" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                  <rect x="70" y="220" width="260" height="14" rx="7" fill="#93C5FD" fillOpacity="0.5" />
                  <rect x="110" y="244" width="180" height="10" rx="5" fill="#BFDBFE" />
                  <circle cx="100" cy="110" r="16" fill="#60A5FA" fillOpacity="0.3" />
                  <circle cx="300" cy="120" r="20" fill="#60A5FA" fillOpacity="0.3" />
                </svg>
                <div className="hero-badge-tag">[Imagen hero]</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Artículos recientes */}
      <section id="articulos" className="section-container articles-section">
        <div className="section-header">
          <h2 className="section-title">Artículos recientes</h2>
        </div>

        <div className="articles-grid">
          {publishedArticles.length > 0 ? (
            publishedArticles.slice(0, 6).map((article) => (
              <article
                key={article.id}
                className="article-card"
                onClick={() => onReadArticle(article)}
                tabIndex={0}
                role="button"
              >
                <div className="article-card-image-wrapper">
                  {article.image ? (
                    <img
                      src={article.image}
                      alt={article.title}
                      className="article-card-img"
                    />
                  ) : (
                    <div className="article-placeholder-img">
                      <span>[Imagen]</span>
                    </div>
                  )}
                  <span className="card-category-badge">{article.category}</span>
                </div>

                <div className="article-card-content">
                  <h3 className="article-card-title">{article.title}</h3>
                  <p className="article-card-meta">
                    <strong>{article.category}</strong> · <span>{article.date}</span>. {article.summary || article.content?.slice(0, 80) + '...'}
                  </p>
                  <div className="article-card-footer">
                    <span className="read-more-link">Leer artículo completo →</span>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="no-articles-card">
              <p>No hay artículos publicados en este momento.</p>
            </div>
          )}
        </div>
      </section>

      {/* 3. Recursos de ayuda y contactos de emergencia */}
      <section id="recursos" className="section-container resources-section">
        <h2 className="section-title">Recursos de ayuda y contactos de emergencia</h2>

        <div className="help-emergency-grid">
          {/* Tarjeta Verde: Guía de ayuda */}
          <div className="resource-card help-guide-card">
            <h3 className="resource-card-title">Guía de ayuda</h3>
            <ul className="guide-items-list">
              <li>
                <div className="guide-bullet"></div>
                <div className="guide-text">
                  <strong>Cómo actuar si sufres o presencias ciberbullying</strong>
                  <p>Mantén la calma, no respondas a provocaciones y busca apoyo inmediato de un orientador o adulto de confianza.</p>
                </div>
              </li>
              <li>
                <div className="guide-bullet"></div>
                <div className="guide-text">
                  <strong>Cómo guardar evidencias</strong>
                  <p>Toma capturas de pantalla completas sin recortar donde figure el usuario, fecha, hora y contexto del mensaje.</p>
                </div>
              </li>
              <li>
                <div className="guide-bullet"></div>
                <div className="guide-text">
                  <strong>Cómo bloquear y reportar</strong>
                  <p>Emplea los canales oficiales de denuncia dentro de cada red social y formaliza el reporte en el buzón escolar.</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Tarjeta Rosa: Contactos de emergencia escolar */}
          <div id="contacto" className="resource-card emergency-contacts-card">
            <h3 className="resource-card-title">Contactos de emergencia escolar</h3>
            <div className="emergency-contacts-list">
              <div className="emergency-contact-item">
                <span className="emergency-label">Orientación escolar:</span>
                <a href="tel:+34900018018" className="emergency-value">[teléfono: (55) 5123-4567]</a>
              </div>
              <div className="emergency-contact-item">
                <span className="emergency-label">Dirección:</span>
                <a href="mailto:orientacion@escuela.edu" className="emergency-value">[correo: orientacion@escuela.edu]</a>
              </div>
              <div className="emergency-contact-item">
                <span className="emergency-label">Línea de ayuda:</span>
                <span className="emergency-value highlight">[número: 0800-444-SEGURO (24h)]</span>
              </div>
            </div>

            <div className="emergency-note">
              Todos los reportes son tratados con absoluta confidencialidad y rapidez según nuestro protocolo escolar.
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="public-footer">
        <div className="footer-content">
          <p className="footer-copyright">
            © Escuela Segura · Contacto · Privacidad
          </p>
        </div>
      </footer>
    </div>
  );
};

