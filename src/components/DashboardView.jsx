import React, { useState } from 'react';
import { IconPlus, IconEdit, IconTrash, IconEye, IconFileText, IconSearch } from './icons';

export const DashboardView = ({
  articles,
  onNewArticle,
  onEditArticle,
  onDeleteRequest,
  onPreviewArticle
}) => {
  const [filterCategory, setFilterCategory] = useState('Todas');
  const [searchQuery, setSearchQuery] = useState('');

  // Estadísticas exactas como en Page 5
  const publishedCount = articles.filter((a) => a.status === 'Publicado').length;
  const draftCount = articles.filter((a) => a.status === 'Borrador').length;
  const totalVisits = articles.reduce((acc, curr) => acc + (curr.views || 0), 0);

  // Filtrado de publicaciones
  const filteredArticles = articles.filter((article) => {
    const matchesCategory = filterCategory === 'Todas' || article.category === filterCategory;
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Categorías únicas para filtro
  const categories = ['Todas', ...new Set(articles.map((a) => a.category))];

  return (
    <div className="dashboard-view-container">
      {/* Header */}
      <div className="dashboard-header">
        <h1 className="dashboard-title">Dashboard</h1>
      </div>

      {/* Tarjetas de estadísticas y botón nuevo artículo - Page 5 */}
      <div className="dashboard-stats-grid">
        <div className="stat-card stat-published">
          <div className="stat-label">Publicados</div>
          <div className="stat-number">{String(publishedCount).padStart(2, '0')}</div>
        </div>

        <div className="stat-card stat-drafts">
          <div className="stat-label">Borradores</div>
          <div className="stat-number">{String(draftCount).padStart(2, '0')}</div>
        </div>

        <div className="stat-card stat-visits">
          <div className="stat-label">Visitas</div>
          <div className="stat-number">{String(totalVisits).padStart(3, '0')}</div>
        </div>

        <div className="stat-action-cell">
          <button
            className="btn btn-primary btn-new-article"
            onClick={onNewArticle}
          >
            + Nuevo artículo
          </button>
        </div>
      </div>

      {/* Sección: Publicaciones creadas */}
      <div className="dashboard-section">
        <div className="section-title-bar">
          <h2 className="section-subtitle">Publicaciones creadas</h2>

          <div className="table-controls">
            <div className="search-input-box">
              <IconSearch size={16} className="search-icon" />
              <input
                type="text"
                placeholder="Buscar artículo..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="form-control form-control-sm"
              />
            </div>

            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="form-select form-select-sm"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'Todas' ? 'Todas las categorías' : cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Tabla - Exactamente como en Page 5 */}
        <div className="table-wrapper">
          <table className="cms-table">
            <thead>
              <tr>
                <th className="col-title">Título</th>
                <th className="col-divider">|</th>
                <th className="col-category">Categoría</th>
                <th className="col-divider">|</th>
                <th className="col-status">Estado</th>
                <th className="col-divider">|</th>
                <th className="col-date">Fecha</th>
                <th className="col-divider">|</th>
                <th className="col-actions">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredArticles.length > 0 ? (
                filteredArticles.map((article) => (
                  <tr key={article.id}>
                    <td className="cell-title">
                      <span
                        className="article-link-title"
                        onClick={() => onPreviewArticle(article)}
                        title="Ver vista previa"
                      >
                        {article.title}
                      </span>
                    </td>
                    <td className="cell-divider">|</td>
                    <td className="cell-category">
                      <span className="category-tag">{article.category}</span>
                    </td>
                    <td className="cell-divider">|</td>
                    <td className="cell-status">
                      <span
                        className={`status-pill ${
                          article.status === 'Publicado'
                            ? 'status-published'
                            : 'status-draft'
                        }`}
                      >
                        {article.status}
                      </span>
                    </td>
                    <td className="cell-divider">|</td>
                    <td className="cell-date">{article.date}</td>
                    <td className="cell-divider">|</td>
                    <td className="cell-actions">
                      <div className="actions-button-group">
                        <button
                          className="btn btn-action-edit"
                          onClick={() => onEditArticle(article)}
                          title="Editar artículo"
                        >
                          Editar
                        </button>
                        <button
                          className="btn btn-action-delete"
                          onClick={() => onDeleteRequest(article)}
                          title="Eliminar artículo"
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" className="cell-empty">
                    No se encontraron artículos con los criterios seleccionados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

