import React from 'react';
import { Leaf, Sun, Heart, Sparkles, BookOpen, Shield, TreePine } from 'lucide-react';
import { SiteSettings } from '../types';

interface ShuarCultureSectionProps {
  settings: SiteSettings;
}

export const ShuarCultureSection: React.FC<ShuarCultureSectionProps> = ({ settings }) => {
  const pillars = [
    {
      title: 'El "Aja Shuar" (Huerto Sagrado)',
      desc: 'El huerto tradicional Shuar es un sistema agroforestal biodiverso donde conviven cientos de especies medicinales, alimenticias y maderables sin alterar el equilibrio del bosque primario.',
      icon: TreePine,
      color: 'text-emerald-400 bg-emerald-950/80 border-emerald-700/50'
    },
    {
      title: 'Nunkui: Deidad de la Fertilidad',
      desc: 'Para las mujeres Shuar, Nunkui enseñó el arte de sembrar la yuca (Mama) y los tubérculos. Cada siembra se acompaña con cantos sagrados (Anent) para pedir vigor y abundancia.',
      icon: Heart,
      color: 'text-amber-400 bg-amber-950/80 border-amber-700/50'
    },
    {
      title: 'Sabiduría de los Uwishin',
      desc: 'Los sabios médicos tradicionales transmiten de generación en generación los secretos curativos del Piripiri, la Maikua, la Ayahuasca y las raíces medicinales de la selva virgen.',
      icon: Sparkles,
      color: 'text-red-400 bg-red-950/80 border-red-700/50'
    },
    {
      title: 'Comercio Justo y Soberanía',
      desc: 'Al adquirir productos en MI HUERTO, el 100% de los beneficios apoya a familias y comunidades Shuar de Morona Santiago, protegiendo el bosque de la deforestación.',
      icon: Shield,
      color: 'text-sky-400 bg-sky-950/80 border-sky-700/50'
    }
  ];

  return (
    <section id="culture-section" className="py-16 sm:py-24 bg-stone-900 text-stone-100 border-t border-amber-950/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950 border border-emerald-600/50 text-emerald-300 text-xs font-bold">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Memoria Viva y Cosmovisión</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-amber-100">
            La Sabiduría Ancestral del Pueblo Shuar
          </h2>

          <p className="text-sm sm:text-base text-stone-300 leading-relaxed font-light">
            {settings.shuarHeritageText ||
              'Para el pueblo Shuar, la huerta o "Aja" no es solo un terreno de cultivo; es un espacio sagrado custodiado por Nunkui, la deidad femenina de la fertilidad.'}
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-stone-950/70 border border-stone-800 hover:border-amber-700/40 transition-all space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${pillar.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif font-bold text-lg text-amber-200">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-stone-300 leading-relaxed font-light">
                    {pillar.desc}
                  </p>
                </div>

                <div className="pt-2 border-t border-stone-800/80 flex items-center gap-1 text-[10px] text-emerald-400 font-bold uppercase tracking-wider">
                  <span>Tradición Milenaria</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Shuar Quote Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-emerald-950 via-stone-900 to-amber-950 border border-amber-800/40 text-center space-y-2">
          <p className="font-serif italic text-base sm:text-lg text-amber-200">
            «La selva no nos pertenece; nosotros pertenecemos a la selva y a los espíritus de Arutam y Nunkui.»
          </p>
          <p className="text-xs text-emerald-300 uppercase tracking-widest font-semibold">
            — Sabios Ancianos de la Amazonía Ecuatoriana
          </p>
        </div>

      </div>
    </section>
  );
};
