import React, { useState } from 'react';
import { IconPlus, IconSearch, IconEye, IconEdit, IconTrash } from './icons';

export const ArticlesListView = ({
  articles,
  onNewArticle,
  onEditArticle,
  onDeleteRequest,
  onPreviewArticle
}) => {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = articles.filter((a) => {
    const matchesFilter =
      filter === 'all' ||
      (filter === 'published' && a.status === 'Publicado') ||
      (filter === 'drafts' && a.status === 'Borrador');

    const matchesQuery =
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.category.toLowerCase().includes(query.toLowerCase());

    return matchesFilter && matchesQuery;
  });

  return (
    <div className="articles-list-view">
      <div className="dashboard-header flex-between">
        <div>
          <h1 className="dashboard-title">Todos los Artículos</h1>
          <p className="section-meta-text">Administra las publicaciones informativas y protocolos escolares.</p>
        </div>
        <button className="btn btn-primary" onClick={onNewArticle}>
          <IconPlus size={16} /> Nuevo artículo
        </button>
      </div>

      <div className="list-filters-bar">
        <div className="pill-filters">
          <button
            className={`pill-filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            Todos ({articles.length})
          </button>
          <button
            className={`pill-filter-btn ${filter === 'published' ? 'active' : ''}`}
            onClick={() => setFilter('published')}
          >
            Publicados ({articles.filter((a) => a.status === 'Publicado').length})
          </button>
          <button
            className={`pill-filter-btn ${filter === 'drafts' ? 'active' : ''}`}
            onClick={() => setFilter('drafts')}
          >
            Borradores ({articles.filter((a) => a.status === 'Borrador').length})
          </button>
        </div>

        <div className="search-input-box">
          <IconSearch size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Buscar por título o categoría..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="form-control"
          />
        </div>
      </div>

      <div className="articles-cards-container">
        {filtered.length > 0 ? (
          filtered.map((article) => (
            <div key={article.id} className="article-admin-card">
              <div className="admin-card-image">
                <img src={article.image} alt={article.title} />
                <span
                  className={`status-pill ${
                    article.status === 'Publicado' ? 'status-published' : 'status-draft'
                  }`}
                >
                  {article.status}
                </span>
              </div>
              <div className="admin-card-details">
                <div className="admin-card-meta">
                  <span className="category-tag">{article.category}</span>
                  <span className="date-tag">{article.date}</span>
                  <span className="views-tag">{article.views || 0} lecturas</span>
                </div>
                <h3 className="admin-card-title">{article.title}</h3>
                <p className="admin-card-summary">{article.summary}</p>
                <div className="admin-card-actions">
                  <button
                    className="btn btn-outline-sm"
                    onClick={() => onPreviewArticle(article)}
                  >
                    <IconEye size={14} /> Ver
                  </button>
                  <button
                    className="btn btn-action-edit"
                    onClick={() => onEditArticle(article)}
                  >
                    <IconEdit size={14} /> Editar
                  </button>
                  <button
                    className="btn btn-action-delete"
                    onClick={() => onDeleteRequest(article)}
                  >
                    <IconTrash size={14} /> Eliminar
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state-card">
            <p>No se encontraron publicaciones con los filtros aplicados.</p>
          </div>
        )}
      </div>
    </div>
  );
};

