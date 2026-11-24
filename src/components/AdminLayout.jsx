import React from 'react';
import { IconLayout, IconFileText, IconPlus, IconLogOut, IconExternalLink, IconShield } from './icons';

export const AdminLayout = ({
  currentView,
  onNavigateView,
  onLogout,
  onGoToPublic,
  children
}) => {
  return (
    <div className="cms-app-container">
      {/* Sidebar - Matching Page 4 and 5 */}
      <aside className="cms-sidebar">
        <div className="cms-sidebar-header">
          <h2 className="cms-brand-title">Panel CMS</h2>
          <span className="cms-brand-subtitle">Escuela Segura</span>
        </div>

        <nav className="cms-sidebar-nav">
          <button
            className={`cms-nav-item ${currentView === 'dashboard' ? 'active' : ''}`}
            onClick={() => onNavigateView('dashboard')}
          >
            <IconLayout size={18} />
            <span>Dashboard</span>
          </button>

          <button
            className={`cms-nav-item ${currentView === 'articulos' ? 'active' : ''}`}
            onClick={() => onNavigateView('articulos')}
          >
            <IconFileText size={18} />
            <span>Artículos</span>
          </button>

          <button
            className={`cms-nav-item ${currentView === 'nuevo-articulo' ? 'active' : ''}`}
            onClick={() => onNavigateView('nuevo-articulo')}
          >
            <IconPlus size={18} />
            <span>Nuevo artículo</span>
          </button>
        </nav>

        <div className="cms-sidebar-footer">
          <button
            className="cms-nav-item cms-view-public-btn"
            onClick={onGoToPublic}
            title="Ver sitio público"
          >
            <IconExternalLink size={16} />
            <span>Ver sitio público</span>
          </button>

          <button
            className="cms-nav-item cms-logout-btn"
            onClick={onLogout}
          >
            <IconLogOut size={16} />
            <span>Cerrar sesión</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="cms-main-content">
        {children}
      </main>
    </div>
  );
};

