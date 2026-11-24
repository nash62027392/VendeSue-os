import React, { useState, useEffect } from 'react';
import { CoinCursor } from './components/CoinCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { CatalogSection } from './components/CatalogSection';
import { VendorsSection } from './components/VendorsSection';
import { InteractiveMap } from './components/InteractiveMap';
import { DynamicsSection } from './components/DynamicsSection';
import { StoriesAndTipsSection } from './components/StoriesAndTipsSection';
import { Footer } from './components/Footer';
import { LoginModal } from './components/LoginModal';
import './App.css';

const STORAGE_KEY_USER = 'vendesuenos_user_v1';

export default function App() {
  const [activeSection, setActiveSection] = useState('inicio');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [loginInitialType, setLoginInitialType] = useState('vendedor');
  const [highlightedVendorId, setHighlightedVendorId] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_USER);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // ignore
    }
    return null;
  });

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 4000);
  };

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    try {
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
    } catch (e) {
      // ignore
    }
    if (user.type === 'vendedor') {
      showToast(`¡Bienvenido ${user.name}! Tu puesto "${user.booth}" ha sido registrado en VendeSueños Iquitos.`);
    } else {
      showToast(`¡Bienvenido ${user.name}! Gracias por apoyar a los vendedores de Iquitos.`);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem(STORAGE_KEY_USER);
    } catch (e) {
      // ignore
    }
    showToast('Sesión cerrada correctamente.');
  };

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectVendorFromOtherSection = (vendorId) => {
    setHighlightedVendorId(vendorId);
    scrollToSection('vendedores');
    setTimeout(() => {
      const el = document.getElementById(`vendor-${vendorId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 300);
  };

  return (
    <div className="vendesuenos-app">
      {/* 1. Cursor de Moneda de 1 Sol Peruano + lluvia estelar de platita */}
      <CoinCursor />

      {/* 2. Barra de Navegación idéntica a la imagen del usuario */}
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenLogin={() => {
          setLoginInitialType('vendedor');
          setIsLoginModalOpen(true);
        }}
        user={currentUser}
        onLogout={handleLogout}
      />

      {/* 3. Hero Section con diseño y textos exactos a la imagen */}
      <HeroSection
        onOpenSellerLogin={() => {
          setLoginInitialType('vendedor');
          setIsLoginModalOpen(true);
        }}
        onExploreCatalog={() => scrollToSection('catalogo')}
        onGoToMap={() => scrollToSection('mapa')}
      />

      {/* 4. ¿Qué es VendeSueños y cuál es su propósito? */}
      <AboutSection />

      {/* 5. Catálogo de Productos Amazónicos con contacto directo por WhatsApp */}
      <CatalogSection onSelectVendor={handleSelectVendorFromOtherSection} />

      {/* 6. Emprendedores de Iquitos: Perfiles, Historias, Dónde encontrarlos y Contacto */}
      <VendorsSection highlightedVendorId={highlightedVendorId} />

      {/* 7. Ubicación de los Vendedores Ambulantes: Mapa Interactivo de Iquitos */}
      <InteractiveMap onSelectVendor={handleSelectVendorFromOtherSection} />

      {/* 8. Dinámicas: Ruleta del Emprendimiento, Producto de la Semana, Buscador, Muro de Apoyo y Encuesta */}
      <DynamicsSection onSelectVendor={handleSelectVendorFromOtherSection} />

      {/* 9. Historias que Inspiran y Consejos Sencillos para Vendedores y Compradores */}
      <StoriesAndTipsSection onSelectVendor={handleSelectVendorFromOtherSection} />

      {/* 10. Footer Comunitario */}
      <Footer onNavigate={scrollToSection} />

      {/* 11. Modal de Inicio de Sesión / Registro para Vendedor o Comprador */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        initialType={loginInitialType}
      />

      {/* Notificación flotante Toast */}
      {toastMessage && (
        <div className="vendesuenos-floating-toast animate-slide-in">
          <span className="toast-sparkle">🪙</span>
          <span className="toast-text">{toastMessage}</span>
          <button className="toast-close-btn" onClick={() => setToastMessage(null)}>✕</button>
        </div>
      )}
    </div>
  );
}
