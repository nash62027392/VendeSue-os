import React, { useState, useEffect } from 'react';
import { VENDORS_DATA, PRODUCTS_CATALOG } from './data/vendesuenosData';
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
import { ProfileModal } from './components/ProfileModal';
import { MobileTextModalProvider } from './components/MobileUI';
import './App.css';

const STORAGE_KEY_USER = 'vendesuenos_user_v1';
const STORAGE_KEY_VENDORS = 'miventa_vendors_v1';
const STORAGE_KEY_PRODUCTS = 'miventa_products_v1';
const STORAGE_KEY_FAVORITES = 'miventa_favorites_v1';

const ZONE_COORDS_MAP = {
  'Plaza de Armas': { x: 47, y: 38 },
  'Boulevard / Malecón Tarapacá': { x: 63, y: 32 },
  'Mercado de Belén': { x: 54, y: 64 },
  'Plaza 28 de Julio': { x: 34, y: 49 },
  'Puerto Bellavista Nanay': { x: 22, y: 18 },
  'San Juan Bautista': { x: 18, y: 66 },
  'Punchana': { x: 38, y: 24 }
};

export default function App() {
  const [activeSection, setActiveSection] = useState('inicio');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [loginInitialType, setLoginInitialType] = useState('vendedor');
  const [highlightedVendorId, setHighlightedVendorId] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const [isCoinCursorEnabled, setIsCoinCursorEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem('miventa_coin_cursor_v1');
      return saved === null ? true : JSON.parse(saved);
    } catch (e) {
      return true;
    }
  });

  const [vendors, setVendors] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_VENDORS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // ignore
    }
    return VENDORS_DATA;
  });

  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PRODUCTS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // ignore
    }
    return PRODUCTS_CATALOG;
  });

  const [favoriteVendorIds, setFavoriteVendorIds] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_FAVORITES);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // ignore
    }
    return [];
  });

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_USER);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // ignore
    }
    return null;
  });

  const [touristLocation, setTouristLocation] = useState(() => {
    if (currentUser?.type === 'comprador' && currentUser?.stayZone) {
      const c = ZONE_COORDS_MAP[currentUser.stayZone] || { x: 47, y: 38 };
      return { x: c.x, y: c.y, label: currentUser.stayZone };
    }
    return null;
  });

  useEffect(() => {
    if (isCoinCursorEnabled) {
      document.body.classList.add('coin-cursor-enabled');
    } else {
      document.body.classList.remove('coin-cursor-enabled');
    }
    try {
      localStorage.setItem('miventa_coin_cursor_v1', JSON.stringify(isCoinCursorEnabled));
    } catch (e) {
      // ignore
    }
  }, [isCoinCursorEnabled]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_VENDORS, JSON.stringify(vendors));
    } catch (e) {
      // ignore
    }
  }, [vendors]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(products));
    } catch (e) {
      // ignore
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_FAVORITES, JSON.stringify(favoriteVendorIds));
    } catch (e) {
      // ignore
    }
  }, [favoriteVendorIds]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 4500);
  };

  const syncSellerToVendors = (sellerUser) => {
    const vendorEntry = {
      id: sellerUser.vendorId,
      name: sellerUser.name,
      alias: sellerUser.alias || 'Emprendedor Loretano',
      category: sellerUser.category || 'Comida Típica Callejera',
      tagline: `Atendiendo en ${sellerUser.zone} con productos frescos de Iquitos.`,
      boothName: sellerUser.booth,
      image: sellerUser.avatar || '/images/hero-iquitos.jpg',
      coverImage: sellerUser.avatar || '/images/aguaje-iquitos.jpg',
      zone: sellerUser.zone,
      locationDetail: sellerUser.locationDetail || `${sellerUser.zone}, Iquitos`,
      mapCoords: sellerUser.mapCoords || ZONE_COORDS_MAP[sellerUser.zone] || { x: 47, y: 38 },
      hours: sellerUser.hours || '8:00 AM - 6:00 PM',
      phone: sellerUser.phone || '+51 965 000 000',
      paymentMethods: sellerUser.paymentMethods || ['Yape', 'Efectivo'],
      rating: 5.0,
      reviewsCount: 1,
      verified: true,
      story:
        sellerUser.story ||
        `Emprendiendo con "${sellerUser.booth}" en ${sellerUser.zone}, Iquitos. Ofrecemos: ${sellerUser.products || 'productos frescos del día'}.`,
      products: []
    };

    setVendors((prev) => {
      const exists = prev.some((v) => v.id === sellerUser.vendorId);
      if (exists) {
        return prev.map((v) =>
          v.id === sellerUser.vendorId
            ? { ...v, ...vendorEntry, products: v.products }
            : v
        );
      }
      return [vendorEntry, ...prev];
    });
  };

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    try {
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
    } catch (e) {
      // ignore
    }

    if (user.type === 'vendedor') {
      syncSellerToVendors(user);
      showToast(`¡Bienvenido ${user.name}! Tu puesto "${user.booth}" ya está en el mapa. Edita tu perfil o publica productos.`);
    } else {
      const c = ZONE_COORDS_MAP[user.stayZone] || { x: 47, y: 38 };
      setTouristLocation({
        x: c.x,
        y: c.y,
        label: `${user.stayZone}${user.isTourist ? ' (Turista)' : ''}`
      });
      showToast(`¡Bienvenido ${user.name}! Ya puedes editar tu perfil y ver dónde comprar en el mapa.`);
    }

    // Abre el perfil editable automáticamente al iniciar sesión
    setIsProfileModalOpen(true);
  };

  const handleUpdateUser = (updatedUser) => {
    setCurrentUser(updatedUser);
    try {
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(updatedUser));
    } catch (e) {
      // ignore
    }

    if (updatedUser.type === 'vendedor') {
      syncSellerToVendors(updatedUser);
      setProducts((prev) =>
        prev.map((p) =>
          p.vendorId === updatedUser.vendorId
            ? {
              ...p,
              vendorName: updatedUser.name,
              vendorAlias: updatedUser.alias || updatedUser.booth,
              zone: updatedUser.zone,
              phone: updatedUser.phone
            }
            : p
        )
      );
      showToast('¡Perfil de vendedor y ubicación en el mapa actualizados!');
    } else {
      showToast('¡Perfil de comprador actualizado correctamente!');
    }
  };

  const handlePublishProduct = (newProduct) => {
    setProducts((prev) => [newProduct, ...prev]);
    setVendors((prev) =>
      prev.map((v) =>
        v.id === newProduct.vendorId
          ? {
            ...v,
            products: [
              { id: newProduct.id, name: newProduct.name, price: newProduct.priceFormatted, desc: newProduct.description },
              ...(v.products || [])
            ]
          }
          : v
      )
    );
    showToast(`¡Producto "${newProduct.name}" publicado en el catálogo!`);
  };

  const handleDeleteProduct = (prodId) => {
    setProducts((prev) => prev.filter((p) => p.id !== prodId));
    setVendors((prev) =>
      prev.map((v) => ({
        ...v,
        products: (v.products || []).filter((p) => p.id !== prodId)
      }))
    );
    showToast('Producto eliminado de tu puesto.');
  };

  const handleToggleFavorite = (vendorId) => {
    setFavoriteVendorIds((prev) => {
      const exists = prev.includes(vendorId);
      const next = exists ? prev.filter((id) => id !== vendorId) : [...prev, vendorId];
      showToast(exists ? 'Puesto quitado de favoritos.' : '❤️ Puesto guardado en tus favoritos.');
      return next;
    });
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsProfileModalOpen(false);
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
    <MobileTextModalProvider>
      <div className="vendesuenos-app">
      {/* 1. Cursor de Moneda de 1 Sol Peruano + lluvia estelar de platita */}
      {isCoinCursorEnabled && <CoinCursor />}

      {/* 2. Barra de Navegación idéntica a la imagen del usuario */}
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenLogin={() => {
          setLoginInitialType('vendedor');
          setIsLoginModalOpen(true);
        }}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        user={currentUser}
        onLogout={handleLogout}
        isCoinCursorEnabled={isCoinCursorEnabled}
        onToggleCoinCursor={() => setIsCoinCursorEnabled((prev) => !prev)}
      />

      {/* 3. Hero Section con diseño y textos exactos a la imagen */}
      <HeroSection
        onOpenSellerLogin={() => {
          if (currentUser?.type === 'vendedor') {
            setIsProfileModalOpen(true);
          } else {
            setLoginInitialType('vendedor');
            setIsLoginModalOpen(true);
          }
        }}
        onExploreCatalog={() => scrollToSection('catalogo')}
        onGoToMap={() => scrollToSection('mapa')}
      />

      {/* 4. ¿Qué es Mi Venta, Mi Futuro y cuál es su propósito? */}
      <AboutSection />

      {/* 5. Catálogo de Productos Amazónicos con contacto directo por WhatsApp */}
      <CatalogSection products={products} onSelectVendor={handleSelectVendorFromOtherSection} />

      {/* 6. Emprendedores de Iquitos: Perfiles, Historias, Dónde encontrarlos y Contacto */}
      <VendorsSection
        vendors={vendors}
        highlightedVendorId={highlightedVendorId}
        favoriteVendorIds={favoriteVendorIds}
        onToggleFavorite={handleToggleFavorite}
      />

      {/* 7. Ubicación de los Vendedores Ambulantes: Mapa Detallado de Iquitos */}
      <InteractiveMap
        vendors={vendors}
        touristLocation={touristLocation}
        onSetTouristLocation={(loc) => {
          setTouristLocation(loc);
          showToast(`📍 Ubicación marcada en el mapa: ${loc.label}`);
        }}
        onSelectVendor={handleSelectVendorFromOtherSection}
      />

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

      {/* 12. Modal de Perfil Editable (Vendedor: editar puesto y publicar productos | Comprador/Turista: dónde comprar y favoritos) */}
      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        user={currentUser}
        onUpdateUser={handleUpdateUser}
        vendors={vendors}
        products={products}
        onPublishProduct={handlePublishProduct}
        onDeleteProduct={handleDeleteProduct}
        favoriteVendorIds={favoriteVendorIds}
        onToggleFavorite={handleToggleFavorite}
        touristLocation={touristLocation}
        onSetTouristLocation={setTouristLocation}
        onGoToMap={() => scrollToSection('mapa')}
        onSelectVendor={handleSelectVendorFromOtherSection}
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
    </MobileTextModalProvider>
  );
}
