import React from 'react';
import { IconX, IconEye, IconShield } from './icons';

export const ArticleDetailModal = ({ article, onClose }) => {
  if (!article) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card modal-article-reader" onClick={(e) => e.stopPropagation()}>
        <div className="article-reader-header">
          <div className="article-reader-meta">
            <span className="badge category-badge">{article.category}</span>
            <span className="article-reader-date">{article.date}</span>
            <span className="article-reader-views">
              <IconEye size={14} /> {article.views || 0} lecturas
            </span>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Cerrar artículo">
            <IconX size={20} />
          </button>
        </div>

        {article.image && (
          <div className="article-reader-cover">
            <img src={article.image} alt={article.title} />
          </div>
        )}

        <div className="article-reader-body">
          <h2 className="article-reader-title">{article.title}</h2>
          
          <div className="article-reader-summary">
            {article.summary}
          </div>

          <div className="article-reader-content">
            {article.content ? (
              article.content.split('\n\n').map((paragraph, index) => {
                if (paragraph.startsWith('### ')) {
                  return <h3 key={index} className="article-heading-3">{paragraph.replace('### ', '')}</h3>;
                }
                if (paragraph.startsWith('- ') || paragraph.startsWith('1. ')) {
                  const lines = paragraph.split('\n');
                  return (
                    <ul key={index} className="article-list">
                      {lines.map((l, i) => (
                        <li key={i}>{l.replace(/^[-*•]\s+|^\d+\.\s+/, '')}</li>
                      ))}
                    </ul>
                  );
                }
                return <p key={index}>{paragraph}</p>;
              })
            ) : (
              <p>Sin contenido adicional.</p>
            )}
          </div>

          <div className="article-reader-footer">
            <div className="reader-school-tag">
              <IconShield size={16} /> Publicado por <strong>Escuela Segura</strong> · Prevención del ciberbullying
            </div>
            <button className="btn btn-outline" onClick={onClose}>
              Cerrar lectura
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
