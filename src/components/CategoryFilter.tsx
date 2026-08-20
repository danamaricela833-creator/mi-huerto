import React from 'react';
import { ProductCategory } from '../types';
import { Sparkles, HeartPulse, Apple, UtensilsCrossed } from 'lucide-react';

interface CategoryFilterProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  counts: {
    todas: number;
    medicinales: number;
    frutales: number;
    comida_verde: number;
  };
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategory,
  onSelectCategory,
  counts,
}) => {
  const categories = [
    {
      id: 'todas',
      label: 'Todo el Huerto',
      subtitle: 'Todos los productos',
      icon: Sparkles,
      color: 'from-amber-600 to-amber-700',
      activeBorder: 'border-amber-500 text-amber-200 bg-amber-950/60',
      count: counts.todas
    },
    {
      id: 'medicinales',
      label: 'Plantas Medicinales',
      subtitle: 'Jengibre, Piripiri, Cúrcuma, Ayahuasca, Maikua',
      icon: HeartPulse,
      color: 'from-emerald-700 to-emerald-900',
      activeBorder: 'border-emerald-500 text-emerald-200 bg-emerald-950/70',
      count: counts.medicinales
    },
    {
      id: 'frutales',
      label: 'Frutales de Selva',
      subtitle: 'Guaba machete, Caimito, Achu, Yarina, Cacao',
      icon: Apple,
      color: 'from-red-700 to-amber-800',
      activeBorder: 'border-red-500 text-red-200 bg-red-950/70',
      count: counts.frutales
    },
    {
      id: 'comida_verde',
      label: 'Comida Verde (Tubérculos)',
      subtitle: 'Papachina, Tuyo, Camote, Yuca dulce, Guineo morado',
      icon: UtensilsCrossed,
      color: 'from-amber-800 to-stone-800',
      activeBorder: 'border-amber-600 text-amber-200 bg-amber-950/70',
      count: counts.comida_verde
    }
  ];

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isSelected = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              id={`cat-btn-${cat.id}`}
              onClick={() => onSelectCategory(cat.id)}
              className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden group ${
                isSelected
                  ? `${cat.activeBorder} shadow-lg shadow-black/40 scale-[1.02]`
                  : 'bg-stone-900/80 border-stone-800 hover:border-stone-700 text-stone-300 hover:text-stone-100 hover:bg-stone-800/80'
              }`}
            >
              {isSelected && (
                <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-white/10 to-transparent pointer-events-none" />
              )}
              
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className={`p-2 rounded-lg ${isSelected ? 'bg-stone-900 text-amber-300' : 'bg-stone-800 text-stone-400 group-hover:text-emerald-400'} transition-colors`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${isSelected ? 'bg-amber-400 text-stone-950' : 'bg-stone-800 text-stone-400'}`}>
                  {cat.count}
                </span>
              </div>

              <div>
                <h3 className="font-serif font-bold text-base leading-tight">
                  {cat.label}
                </h3>
                <p className="text-[11px] text-stone-400 mt-1 line-clamp-1">
                  {cat.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
