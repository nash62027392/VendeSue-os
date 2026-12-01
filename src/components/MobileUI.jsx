import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const MobileTextModalContext = createContext(null);

/**
 * Proveedor global del modal flotante para mostrar textos largos completos
 * únicamente cuando el usuario toca "Ver más" desde un dispositivo móvil.
 */
export const MobileTextModalProvider = ({ children }) => {
  const [modalData, setModalData] = useState(null);

  const openTextModal = useCallback(({ title, subtitle, text }) => {
    setModalData({ title, subtitle, text });
  }, []);

  const closeTextModal = useCallback(() => {
    setModalData(null);
  }, []);

  useEffect(() => {
    if (!modalData) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeTextModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalData, closeTextModal]);

  return (
    <MobileTextModalContext.Provider value={{ openTextModal, closeTextModal }}>
      {children}
      {modalData &&
        createPortal(
          <div
            className="mobile-text-modal-backdrop"
            onClick={closeTextModal}
            role="dialog"
            aria-modal="true"
            aria-label={modalData.title || 'Texto completo'}
          >
            <div className="mobile-text-modal-card" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="modal-close-x"
                onClick={closeTextModal}
                aria-label="Cerrar ventana"
              >
                ✕
              </button>

              {modalData.subtitle && (
                <span className="mobile-text-modal-kicker">{modalData.subtitle}</span>
              )}
              {modalData.title && (
                <h3 className="mobile-text-modal-title">{modalData.title}</h3>
              )}

              <div className="mobile-text-modal-body">
                <p>{modalData.text}</p>
              </div>

              <button
                type="button"
                className="mobile-text-modal-close-btn"
                onClick={closeTextModal}
              >
                Cerrar
              </button>
            </div>
          </div>,
          document.body
        )}
    </MobileTextModalContext.Provider>
  );
};

/**
 * En escritorio muestra el texto completo tal cual.
 * En celular (<= 768px), si supera maxLength, recorta visualmente el párrafo
 * y muestra un botón "Ver más" que abre el flotante con el texto completo.
 */
export const MobileExpandableText = ({
  text,
  title,
  subtitle,
  maxLength = 95,
  className = '',
  children
}) => {
  const ctx = useContext(MobileTextModalContext);
  const isLong = typeof text === 'string' && text.trim().length > maxLength;

  if (!isLong) {
    return <p className={className}>{children ?? text}</p>;
  }

  return (
    <div className="mobile-expandable-block">
      <p className={`${className} mobile-text-clamped`.trim()}>{children ?? text}</p>
      <button
        type="button"
        className="btn-mobile-ver-mas"
        onClick={() =>
          ctx?.openTextModal({
            title: title || 'Detalle completo',
            subtitle,
            text
          })
        }
      >
        Ver más ↗
      </button>
    </div>
  );
};

/**
 * En escritorio conserva la grilla original (className).
 * En celular (<= 768px) convierte los cards repetitivos en un carrusel horizontal
 * deslizable con scroll-snap, botones ‹ › e indicadores de página.
 */
export const MobileCarousel = ({ className = '', itemCount = 0, children }) => {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const safeIndex = itemCount > 0 ? Math.min(activeIndex, itemCount - 1) : 0;

  const getStepWidth = () => {
    const track = trackRef.current;
    if (!track || !track.firstElementChild) return 280;
    const cardWidth = track.firstElementChild.getBoundingClientRect().width;
    const style = window.getComputedStyle(track);
    const gap = parseFloat(style.columnGap || style.gap || '14') || 14;
    return cardWidth + gap;
  };

  const scrollToIndex = (index) => {
    const track = trackRef.current;
    if (!track || itemCount <= 1) return;
    const clamped = Math.max(0, Math.min(index, itemCount - 1));
    const step = getStepWidth();
    track.scrollTo({
      left: clamped * step,
      behavior: 'smooth'
    });
    setActiveIndex(clamped);
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || itemCount <= 1) return;
    const step = getStepWidth();
    if (step <= 0) return;
    const idx = Math.round(track.scrollLeft / step);
    const clamped = Math.max(0, Math.min(idx, itemCount - 1));
    if (clamped !== activeIndex) {
      setActiveIndex(clamped);
    }
  };

  return (
    <div className="mobile-carousel-shell">
      <div
        ref={trackRef}
        className={`${className} mobile-carousel-track`.trim()}
        onScroll={handleScroll}
      >
        {children}
      </div>

      {itemCount > 1 && (
        <div className="mobile-carousel-controls" aria-label="Controles de carrusel">
          <button
            type="button"
            className="mobile-carousel-arrow"
            onClick={() => scrollToIndex(safeIndex - 1)}
            disabled={safeIndex === 0}
            aria-label="Tarjeta anterior"
          >
            ‹
          </button>

          <div className="mobile-carousel-dots">
            {Array.from({ length: itemCount }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`mobile-carousel-dot ${idx === safeIndex ? 'active' : ''}`}
                onClick={() => scrollToIndex(idx)}
                aria-label={`Ir a tarjeta ${idx + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            className="mobile-carousel-arrow"
            onClick={() => scrollToIndex(safeIndex + 1)}
            disabled={safeIndex >= itemCount - 1}
            aria-label="Siguiente tarjeta"
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
};

