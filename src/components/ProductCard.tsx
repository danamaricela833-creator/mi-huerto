import React from 'react';
import { Product } from '../types';
import { Plus, Eye, MapPin, Sparkles, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  onOpenDetails: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onOpenDetails }) => {
  const { addToCart, items } = useCart();

  const inCartItem = items.find(item => item.product.id === product.id);
  const isOutOfStock = product.stock <= 0;

  const categoryBadgeColors = {
    medicinales: 'bg-emerald-950/90 text-emerald-300 border-emerald-700/60',
    frutales: 'bg-red-950/90 text-red-300 border-red-700/60',
    comida_verde: 'bg-amber-950/90 text-amber-300 border-amber-700/60',
  };

  const categoryLabels = {
    medicinales: 'Medicinal Shuar',
    frutales: 'Frutal Amazónico',
    comida_verde: 'Comida Verde',
  };

  return (
    <div
      id={`product-card-${product.id}`}
      className="group bg-stone-900/90 rounded-2xl border border-stone-800 hover:border-amber-700/50 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between relative"
    >
      {/* Top Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-950 cursor-pointer" onClick={() => onOpenDetails(product)}>
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-80" />

        {/* Category Pill */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
          <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border shadow-sm backdrop-blur-md ${categoryBadgeColors[product.category]}`}>
            {categoryLabels[product.category]}
          </span>
          {product.shuarName && (
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-stone-900/90 text-amber-300 border border-amber-800/40 shadow-sm backdrop-blur-md">
              Shuar: {product.shuarName}
            </span>
          )}
        </div>

        {/* Stock / Featured Badge */}
        <div className="absolute top-3 right-3 flex flex-col items-end gap-1">
          {product.featured && (
            <span className="p-1.5 rounded-full bg-amber-500 text-stone-950 shadow-md" title="Producto Destacado">
              <Sparkles className="w-3.5 h-3.5 fill-current" />
            </span>
          )}
          {isOutOfStock && (
            <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-red-800 text-white shadow">
              Agotado
            </span>
          )}
        </div>

        {/* Origin Pill at bottom of image */}
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs text-stone-300">
          <span className="flex items-center gap-1 text-[11px] text-stone-300 font-medium truncate">
            <MapPin className="w-3 h-3 text-emerald-400 shrink-0" />
            <span className="truncate">{product.originCommunity}</span>
          </span>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
        
        <div className="space-y-2">
          {/* Title */}
          <h3 
            onClick={() => onOpenDetails(product)}
            className="font-serif text-lg font-bold text-stone-100 hover:text-amber-300 transition-colors cursor-pointer line-clamp-1"
          >
            {product.name}
          </h3>

          {/* Traditional Use Summary */}
          <p className="text-xs text-stone-300 line-clamp-2 leading-relaxed font-light">
            <strong className="text-amber-200 font-medium">Uso ancestral:</strong> {product.traditionalUses}
          </p>
        </div>

        {/* Pricing & Footer Actions */}
        <div className="pt-3 border-t border-stone-800 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-xs text-stone-400 font-medium">USD</span>
              <span className="text-2xl font-black text-amber-300 tracking-tight">
                ${product.price.toFixed(2)}
              </span>
            </div>
            <span className="text-[11px] text-stone-400 block font-normal">
              por {product.unit}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* View Details Button */}
            <button
              onClick={() => onOpenDetails(product)}
              className="p-2.5 text-stone-300 hover:text-white bg-stone-800 hover:bg-stone-700 rounded-xl border border-stone-700 transition-colors cursor-pointer"
              title="Ver sabiduría y modo de uso"
            >
              <Eye className="w-4 h-4" />
            </button>

            {/* Add to Cart Button */}
            <button
              onClick={() => addToCart(product, 1)}
              disabled={isOutOfStock}
              className={`px-3.5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-md cursor-pointer ${
                isOutOfStock
                  ? 'bg-stone-800 text-stone-500 cursor-not-allowed border border-stone-700'
                  : inCartItem
                  ? 'bg-emerald-700 hover:bg-emerald-600 text-white border border-emerald-500/50'
                  : 'bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white border border-emerald-500/40 hover:scale-105 active:scale-95'
              }`}
            >
              {inCartItem ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>({inCartItem.quantity})</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Agregar</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
