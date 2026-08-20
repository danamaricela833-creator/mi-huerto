import React from 'react';
import { ShoppingBag, Search, ShieldCheck, MapPin, Sparkles, BookOpen, Compass } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { SiteSettings } from '../types';

interface HeaderProps {
  settings: SiteSettings;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onOpenTracking: () => void;
  onOpenAdmin: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  settings,
  searchQuery,
  setSearchQuery,
  onOpenTracking,
  onOpenAdmin,
  onScrollToSection,
}) => {
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <header id="main-header" className="sticky top-0 z-40 bg-stone-900/95 backdrop-blur-md border-b border-amber-900/40 text-stone-100 shadow-lg">
      {/* Top Ancestral Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-stone-900 to-amber-950 border-b border-emerald-800/30 py-1.5 px-4 text-xs font-medium text-emerald-200 text-center flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
        <span className="truncate">{settings.featuredNotice || '🌿 Envíos directos desde la Amazonía Ecuatoriana con certificación de Origen Shuar.'}</span>
        <button
          onClick={onOpenTracking}
          className="ml-3 underline hover:text-white transition-colors cursor-pointer shrink-0 font-semibold"
        >
          Rastrear mi Pedido →
        </button>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo & Brand */}
          <div 
            id="brand-logo"
            onClick={() => onScrollToSection('hero-section')}
            className="flex items-center gap-3 cursor-pointer group shrink-0"
          >
            {settings.logoUrl ? (
              <img 
                src={settings.logoUrl} 
                alt={settings.siteName} 
                className="h-12 w-auto object-contain rounded-lg"
              />
            ) : (
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-700 via-emerald-800 to-amber-900 flex items-center justify-center text-white shadow-md border border-emerald-500/40 group-hover:scale-105 transition-transform">
                <span className="font-serif font-black text-xl tracking-tighter text-amber-300">MH</span>
              </div>
            )}
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif text-2xl font-bold tracking-tight text-amber-100 group-hover:text-amber-300 transition-colors">
                  {settings.siteName || 'MI HUERTO'}
                </h1>
                <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-red-950 text-red-300 border border-red-700/50 rounded-full">
                  Shuar
                </span>
              </div>
              <p className="text-xs text-emerald-300/80 font-light truncate max-w-[200px] sm:max-w-xs">
                {settings.tagline || 'Productos Ancestrales de la Amazonía'}
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-4">
            <div className="relative w-full">
              <input
                id="search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar jengibre, piripiri, achu, papachina, cacao..."
                className="w-full bg-stone-800/90 border border-stone-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-stone-100 placeholder-stone-400 text-sm rounded-full pl-10 pr-4 py-2.5 transition-all outline-none"
              />
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-stone-200"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Navigation & Actions */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
              <button
                onClick={() => onScrollToSection('catalog-section')}
                className="px-3 py-2 text-stone-300 hover:text-amber-200 hover:bg-stone-800/60 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Compass className="w-4 h-4 text-emerald-400" />
                <span>Catálogo</span>
              </button>
              <button
                onClick={() => onScrollToSection('culture-section')}
                className="px-3 py-2 text-stone-300 hover:text-amber-200 hover:bg-stone-800/60 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <BookOpen className="w-4 h-4 text-amber-400" />
                <span>Sabiduría Shuar</span>
              </button>
              <button
                onClick={() => onScrollToSection('map-section')}
                className="px-3 py-2 text-stone-300 hover:text-amber-200 hover:bg-stone-800/60 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <MapPin className="w-4 h-4 text-sky-400" />
                <span>Sede & Mapa</span>
              </button>
            </nav>

            {/* Admin Panel Button */}
            <button
              id="admin-nav-button"
              onClick={onOpenAdmin}
              className="px-2.5 py-1.5 text-xs font-semibold bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-amber-300 rounded-lg border border-stone-700 transition-colors flex items-center gap-1 cursor-pointer"
              title="Panel de Administración"
            >
              <ShieldCheck className="w-4 h-4 text-amber-500" />
              <span className="hidden sm:inline">Admin</span>
            </button>

            {/* Cart Button */}
            <button
              id="cart-drawer-toggle"
              onClick={() => setIsCartOpen(true)}
              className="relative bg-gradient-to-r from-emerald-700 to-emerald-800 hover:from-emerald-600 hover:to-emerald-700 text-white px-4 py-2.5 rounded-full font-medium text-sm flex items-center gap-2.5 shadow-md shadow-emerald-950/50 border border-emerald-500/30 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline font-semibold">Mi Canasta</span>
              {totalItems > 0 && (
                <span className="bg-red-600 text-white text-xs font-black px-2 py-0.5 rounded-full animate-pulse">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="pb-3 md:hidden">
          <div className="relative w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar productos Shuar (medicinales, frutales...)"
              className="w-full bg-stone-800 border border-stone-700 text-stone-100 placeholder-stone-400 text-xs rounded-full pl-9 pr-4 py-2 outline-none focus:border-emerald-500"
            />
            <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>
      </div>
    </header>
  );
};
