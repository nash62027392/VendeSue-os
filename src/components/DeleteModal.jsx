import React from 'react';
import { IconTrash, IconX } from './icons';

export const DeleteModal = ({ isOpen, article, onConfirm, onCancel }) => {
  if (!isOpen || !article) return null;

  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-icon-badge danger">
            <IconTrash size={22} />
          </div>
          <button className="modal-close-btn" onClick={onCancel}>
            <IconX size={18} />
          </button>
        </div>

        <div className="modal-body">
          <h3 className="modal-title">Confirmar y eliminar artículo</h3>
          <p className="modal-description">
            ¿Estás seguro de que deseas eliminar la publicación <strong>"{article.title}"</strong>?
            Esta acción eliminará el artículo del CMS y de la página pública permanentemente.
          </p>
        </div>

        <div className="modal-actions">
          <button className="btn btn-outline" onClick={onCancel}>
            Cancelar
          </button>
          <button className="btn btn-danger" onClick={() => onConfirm(article.id)}>
            Eliminar definitivamente
          </button>
        </div>
      </div>
    </div>
  );
};
