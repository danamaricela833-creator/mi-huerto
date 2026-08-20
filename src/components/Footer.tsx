import React from 'react';
import { Leaf, ShieldCheck, Heart, MapPin, Mail, Phone, Lock } from 'lucide-react';
import { SiteSettings } from '../types';

interface FooterProps {
  settings: SiteSettings;
  onOpenAdmin: () => void;
  onOpenTracking: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  settings,
  onOpenAdmin,
  onOpenTracking,
  onScrollToSection
}) => {
  return (
    <footer id="main-footer" className="bg-stone-950 text-stone-300 border-t border-amber-950/60 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {/* Col 1: Brand & Cultural Mission */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              {settings.logoUrl ? (
                <img src={settings.logoUrl} alt={settings.siteName} className="h-10 w-auto rounded-lg" />
              ) : (
                <div className="w-10 h-10 rounded-xl bg-emerald-800 flex items-center justify-center text-amber-300 font-serif font-black text-lg border border-emerald-500/40">
                  MH
                </div>
              )}
              <div>
                <h3 className="font-serif text-xl font-bold text-amber-100">{settings.siteName || 'MI HUERTO'}</h3>
                <p className="text-xs text-emerald-400 font-light">Nacionalidad Shuar • Amazonía</p>
              </div>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
              Plataforma comunitaria dedicada a la revalorización, preservación y comercialización de productos ancestrales de la Amazonía ecuatoriana bajo principios de comercio justo.
            </p>

            <div className="flex items-center gap-3 text-xs text-stone-400 pt-2">
              <span className="flex items-center gap-1 text-emerald-400 font-medium">
                <ShieldCheck className="w-4 h-4" /> 100% Orgánico
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-amber-300 font-medium">
                <Heart className="w-4 h-4" /> Comercio Justo
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-sm font-bold text-amber-200 uppercase tracking-wider">
              Navegación
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <button
                  onClick={() => onScrollToSection('catalog-section')}
                  className="hover:text-amber-200 transition-colors cursor-pointer"
                >
                  Catálogo de Productos
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('culture-section')}
                  className="hover:text-amber-200 transition-colors cursor-pointer"
                >
                  Sabiduría & Aja Shuar
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('map-section')}
                  className="hover:text-amber-200 transition-colors cursor-pointer"
                >
                  Sede Principal en Sucúa
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenTracking}
                  className="hover:text-emerald-300 font-medium transition-colors cursor-pointer"
                >
                  Rastrear mi Envío →
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Categorías */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif text-sm font-bold text-amber-200 uppercase tracking-wider">
              Categorías
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>🌿 Plantas Medicinales</li>
              <li>🍈 Frutales de Selva</li>
              <li>🍠 Comida Verde (Tubérculos)</li>
              <li>🍯 Miel de Selva & Extractos</li>
            </ul>
          </div>

          {/* Col 4: Contact & Administration */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif text-sm font-bold text-amber-200 uppercase tracking-wider">
              Plataforma
            </h4>
            <div className="space-y-2 text-xs text-stone-400">
              <p className="flex items-center gap-1.5 truncate">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="truncate">Morona Santiago, EC</span>
              </p>
              <p className="flex items-center gap-1.5 truncate">
                <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="truncate">{settings.contactEmail}</span>
              </p>
              
              <div className="pt-2">
                <button
                  onClick={onOpenAdmin}
                  className="inline-flex items-center gap-1.5 text-xs text-stone-400 hover:text-amber-300 px-2.5 py-1.5 rounded bg-stone-900 border border-stone-800 hover:border-amber-800 transition-colors cursor-pointer"
                >
                  <Lock className="w-3 h-3 text-amber-400" />
                  <span>Acceso Administrador</span>
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p>© {new Date().getFullYear()} MI HUERTO — Asociación Comunitaria Shuar. Todos los derechos reservados.</p>
          <p className="flex items-center gap-1">
            <span>Cultivado con amor en la Amazonía de Ecuador</span>
            <Leaf className="w-3.5 h-3.5 text-emerald-400" />
          </p>
        </div>

      </div>
    </footer>
  );
};
