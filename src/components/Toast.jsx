import React from 'react';
import { IconCheck, IconAlertCircle, IconX } from './icons';

export const Toast = ({ toast, onClose }) => {
  if (!toast) return null;

  const isError = toast.type === 'error';

  return (
    <div className={`toast-notification ${isError ? 'toast-error' : 'toast-success'}`}>
      <div className="toast-icon">
        {isError ? <IconAlertCircle size={18} /> : <IconCheck size={18} />}
      </div>
      <div className="toast-message">{toast.message}</div>
      <button className="toast-close" onClick={onClose} aria-label="Cerrar notificación">
        <IconX size={14} />
      </button>
    </div>
  );
};
