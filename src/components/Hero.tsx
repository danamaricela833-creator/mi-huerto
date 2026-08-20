import React from 'react';
import { ArrowRight, Leaf, Shield, Globe, Award } from 'lucide-react';
import { SiteSettings } from '../types';

interface HeroProps {
  settings: SiteSettings;
  onExploreCatalog: () => void;
  onExploreCulture: () => void;
}

export const Hero: React.FC<HeroProps> = ({ settings, onExploreCatalog, onExploreCulture }) => {
  return (
    <section id="hero-section" className="relative overflow-hidden bg-stone-950 text-stone-100 py-16 lg:py-24 border-b border-amber-950/40">
      {/* Subtle Background Pattern & Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,#1b4332_0%,transparent_50%),radial-gradient(circle_at_80%_70%,#4a2810_0%,transparent_50%)] opacity-60 pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c0a09_0%,transparent_20%,transparent_80%,#0c0a09_100%)] opacity-80 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Cultural Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/90 border border-emerald-600/50 text-emerald-300 text-xs font-semibold tracking-wide shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Cosecha Ancestral Comunitaria • Morona Santiago</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black text-amber-50 tracking-tight leading-[1.15]">
              El poder sagrado de la Amazonía en <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-amber-300 to-red-400">tu hogar</span>
            </h1>

            <p className="text-base sm:text-lg text-stone-300 max-w-2xl leading-relaxed font-normal">
              {settings.aboutUsText || 
                'Comercialización directa y justa de plantas medicinales sagradas, frutos nativos y comida verde tradicional cultivados por familias de la nacionalidad Shuar.'}
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onExploreCatalog}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-emerald-600 via-emerald-700 to-emerald-800 hover:from-emerald-500 hover:to-emerald-700 text-white rounded-xl font-bold text-base shadow-xl shadow-emerald-950/60 border border-emerald-400/40 flex items-center justify-center gap-2 group transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                <span>Explorar Productos Ancestrales</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onExploreCulture}
                className="w-full sm:w-auto px-6 py-4 bg-stone-900/90 hover:bg-stone-800 text-amber-200 hover:text-amber-100 rounded-xl font-semibold text-base border border-amber-800/40 hover:border-amber-700 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Leaf className="w-5 h-5 text-emerald-400" />
                <span>Cosmovisión & Aja Shuar</span>
              </button>
            </div>

            {/* Key Value Badges */}
            <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left border-t border-stone-800/80">
              <div className="flex items-center gap-2.5 p-2 rounded-lg bg-stone-900/40">
                <div className="p-2 rounded-md bg-emerald-900/50 text-emerald-400">
                  <Leaf className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-stone-200">100% Orgánico</p>
                  <p className="text-[10px] text-stone-400">Cero químicos</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-2 rounded-lg bg-stone-900/40">
                <div className="p-2 rounded-md bg-amber-900/50 text-amber-400">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-stone-200">Comercio Justo</p>
                  <p className="text-[10px] text-stone-400">Familias Shuar</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-2 rounded-lg bg-stone-900/40">
                <div className="p-2 rounded-md bg-sky-900/50 text-sky-400">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-stone-200">Envíos Globales</p>
                  <p className="text-[10px] text-stone-400">Ecuador & Mundo</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-2 rounded-lg bg-stone-900/40">
                <div className="p-2 rounded-md bg-red-900/50 text-red-400">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-stone-200">Uwishin & Aja</p>
                  <p className="text-[10px] text-stone-400">Sabiduría viva</p>
                </div>
              </div>
            </div>

          </div>

          {/* Hero Visual Card / Mosaic */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Glow Behind */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-emerald-600 via-amber-600 to-red-600 rounded-3xl blur-lg opacity-40 animate-pulse" />

              {/* Main Featured Photo */}
              <div className="relative rounded-2xl overflow-hidden border border-amber-700/40 bg-stone-900 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=80"
                  alt="Huerta Ancestral Shuar"
                  className="w-full h-80 sm:h-96 object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />
                
                {/* Floating Info Overlay */}
                <div className="absolute bottom-0 inset-x-0 p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-amber-900/90 text-amber-200 text-xs font-bold rounded-md border border-amber-600/40">
                      Cosecha de Temporada
                    </span>
                    <span className="text-xs font-medium text-emerald-300">Sucúa • Amazonía</span>
                  </div>
                  <h2 className="font-serif text-lg font-bold text-white">
                    Rizomas Sagrados de Piripiri y Jengibre Silvestre
                  </h2>
                  <p className="text-xs text-stone-300 line-clamp-2">
                    Recolectados al amanecer bajo la bendición de la deidad Nunkui para preservar su energía vital y principios activos intactos.
                  </p>
                </div>
              </div>

              {/* Little Floating Accent Card */}
              <div className="absolute -top-4 -right-4 sm:-right-6 bg-stone-900/95 border border-emerald-500/50 rounded-xl p-3.5 shadow-xl text-stone-100 flex items-center gap-3 backdrop-blur-md">
                <div className="w-10 h-10 rounded-lg bg-emerald-800 flex items-center justify-center font-serif text-amber-300 font-bold text-base">
                  🌿
                </div>
                <div>
                  <p className="text-xs font-bold text-amber-100">Certificación Shuar</p>
                  <p className="text-[10px] text-emerald-400 font-medium">100% Nativo de Selva</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
