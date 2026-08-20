import React, { useState, useEffect } from 'react';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategoryFilter } from './components/CategoryFilter';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { ShuarMap } from './components/ShuarMap';
import { ShuarCultureSection } from './components/ShuarCultureSection';
import { Footer } from './components/Footer';
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { api } from './services/api';
import { Product, Order, SiteSettings } from './types';
import { initialSiteSettings } from './data/seedData';
import { Sparkles, RefreshCw, AlertCircle } from 'lucide-react';

export default function App() {
  // Navigation / View state
  const [currentView, setCurrentView] = useState<'store' | 'admin'>('store');
  const [adminToken, setAdminToken] = useState<string | null>(() => {
    return localStorage.getItem('mi_huerto_admin_token');
  });

  // Settings & Catalog state
  const [settings, setSettings] = useState<SiteSettings>(initialSiteSettings);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Modals state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [trackingCodeToInspect, setTrackingCodeToInspect] = useState<string>('');

  // Check URL hash for /admin on initial load
  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash === '#admin' || window.location.pathname.startsWith('/admin')) {
        setCurrentView('admin');
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Fetch products & settings from backend
  const fetchStoreData = async () => {
    try {
      setIsLoading(true);
      const [productsData, settingsData] = await Promise.all([
        api.getProducts({ category: selectedCategory, search: searchQuery }),
        api.getSettings()
      ]);
      setProducts(productsData);
      if (settingsData.settings) {
        setSettings(settingsData.settings);
      }
    } catch (err) {
      console.warn('Error loading store data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchStoreData();
  }, [selectedCategory, searchQuery]);

  // Scroll to section helper
  const scrollToSection = (id: string) => {
    if (currentView !== 'store') {
      setCurrentView('store');
      window.location.hash = '';
    }
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  // Category counts
  const categoryCounts = {
    todas: products.length,
    medicinales: products.filter(p => p.category === 'medicinales').length,
    frutales: products.filter(p => p.category === 'frutales').length,
    comida_verde: products.filter(p => p.category === 'comida_verde').length,
  };

  // Handle open admin
  const handleOpenAdmin = () => {
    setCurrentView('admin');
    window.location.hash = 'admin';
  };

  const handleBackToStore = () => {
    setCurrentView('store');
    window.location.hash = '';
  };

  const handleAdminLoginSuccess = (token: string) => {
    setAdminToken(token);
    fetchStoreData();
  };

  const handleAdminLogout = () => {
    localStorage.removeItem('mi_huerto_admin_token');
    setAdminToken(null);
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-stone-950 text-stone-100 font-sans selection:bg-emerald-800 selection:text-amber-200">
        
        {currentView === 'admin' ? (
          adminToken ? (
            <AdminDashboard
              token={adminToken}
              onLogout={handleAdminLogout}
              onViewStore={handleBackToStore}
            />
          ) : (
            <AdminLogin
              onLoginSuccess={handleAdminLoginSuccess}
              onBackToStore={handleBackToStore}
            />
          )
        ) : (
          /* Client Public Store */
          <div className="flex flex-col min-h-screen">
            
            {/* Header */}
            <Header
              settings={settings}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onOpenTracking={() => setIsTrackingOpen(true)}
              onOpenAdmin={handleOpenAdmin}
              onScrollToSection={scrollToSection}
            />

            {/* Hero Section */}
            <Hero
              settings={settings}
              onExploreCatalog={() => scrollToSection('catalog-section')}
              onExploreCulture={() => scrollToSection('culture-section')}
            />

            {/* Main Catalog Section */}
            <section id="catalog-section" className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-8">
              
              {/* Category selector & title */}
              <div className="space-y-4 text-center sm:text-left">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <span className="text-xs uppercase font-bold tracking-widest text-emerald-400">
                      Cosecha Ecológica & Ancestral
                    </span>
                    <h2 className="font-serif text-3xl sm:text-4xl font-bold text-amber-100 mt-1">
                      Catálogo Sagrado de Productos Shuar
                    </h2>
                  </div>

                  <p className="text-xs text-stone-400 max-w-md">
                    Cultivados en huertas familiares (Aja Shuar) de Morona Santiago, libres de pesticidas con envío a todo el país y el mundo.
                  </p>
                </div>

                {/* Category Filter */}
                <CategoryFilter
                  selectedCategory={selectedCategory}
                  onSelectCategory={(cat) => setSelectedCategory(cat)}
                  counts={categoryCounts}
                />
              </div>

              {/* Products Grid */}
              {isLoading ? (
                <div className="py-20 flex flex-col items-center justify-center space-y-3 text-stone-400">
                  <RefreshCw className="w-8 h-8 text-emerald-400 animate-spin" />
                  <p className="text-sm font-medium">Cargando productos ancestrales...</p>
                </div>
              ) : products.length === 0 ? (
                <div className="py-16 text-center bg-stone-900/60 rounded-2xl border border-stone-800 p-8 space-y-3">
                  <AlertCircle className="w-8 h-8 text-amber-400 mx-auto" />
                  <h3 className="font-serif text-lg font-bold text-stone-200">No se encontraron productos</h3>
                  <p className="text-xs text-stone-400 max-w-md mx-auto">
                    Intenta buscando con otro término (ej: jengibre, achu, papachina) o selecciona otra categoría.
                  </p>
                  <button
                    onClick={() => {
                      setSelectedCategory('todas');
                      setSearchQuery('');
                    }}
                    className="px-4 py-2 bg-emerald-800 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    Ver Todo el Catálogo
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {products.map(product => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onOpenDetails={(p) => setSelectedProduct(p)}
                    />
                  ))}
                </div>
              )}

            </section>

            {/* Shuar Wisdom & Cultural Heritage Section */}
            <ShuarCultureSection settings={settings} />

            {/* Interactive Map & Office Section */}
            <ShuarMap settings={settings} />

            {/* Footer */}
            <Footer
              settings={settings}
              onOpenAdmin={handleOpenAdmin}
              onOpenTracking={() => setIsTrackingOpen(true)}
              onScrollToSection={scrollToSection}
            />

            {/* Modals */}
            <ProductModal
              product={selectedProduct}
              onClose={() => setSelectedProduct(null)}
            />

            <CartDrawer
              onOpenCheckout={() => setIsCheckoutOpen(true)}
            />

            <CheckoutModal
              isOpen={isCheckoutOpen}
              onClose={() => setIsCheckoutOpen(false)}
              onOrderCompleted={(order) => setCompletedOrder(order)}
            />

            <OrderSuccessModal
              order={completedOrder}
              onClose={() => setCompletedOrder(null)}
              onTrackOrder={(orderCode) => {
                setTrackingCodeToInspect(orderCode);
                setIsTrackingOpen(true);
              }}
            />

            <OrderTrackingModal
              isOpen={isTrackingOpen}
              onClose={() => {
                setIsTrackingOpen(false);
                setTrackingCodeToInspect('');
              }}
              initialOrderCode={trackingCodeToInspect}
            />

          </div>
        )}

      </div>
    </CartProvider>
  );
}
