import React, { useState } from 'react';
import { Product } from '../types';
import { X, MapPin, Sparkles, Plus, Minus, ShoppingBag, Leaf, CheckCircle2, BookOpen, ShieldAlert } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const { addToCart, items } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const inCart = items.find(i => i.product.id === product.id);
  const isOutOfStock = product.stock <= 0;

  const handleAdd = () => {
    addToCart(product, quantity);
    onClose();
  };

  return (
    <div id="product-detail-modal" className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-stone-900 border border-amber-700/40 rounded-2xl shadow-2xl overflow-hidden text-stone-100 max-h-[90vh] flex flex-col">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-stone-950/70 hover:bg-stone-800 text-stone-300 hover:text-white border border-stone-700 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto flex-1 p-6 sm:p-8 space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            
            {/* Image & Badges */}
            <div className="md:col-span-5 space-y-3">
              <div className="relative aspect-square rounded-xl overflow-hidden bg-stone-950 border border-stone-800 shadow-inner">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.shuarName && (
                  <div className="absolute bottom-3 left-3 bg-stone-900/90 border border-amber-500/40 text-amber-300 px-3 py-1 rounded-lg text-xs font-bold shadow-md">
                    Shuar: {product.shuarName}
                  </div>
                )}
              </div>

              {/* Origin pill */}
              <div className="p-3 rounded-xl bg-stone-800/80 border border-stone-700/60 flex items-start gap-2.5 text-xs text-stone-300">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-stone-200 block">Comunidad de Origen:</span>
                  <span>{product.originCommunity}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-800/40 text-[11px] text-emerald-300 flex items-center gap-2">
                <Leaf className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Cultivado en Huerto Ecológico Aja Shuar</span>
              </div>
            </div>

            {/* Product Ancestral Info */}
            <div className="md:col-span-7 space-y-4">
              
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs uppercase font-bold tracking-widest text-emerald-400">
                    {product.category === 'medicinales' ? '🌿 Medicina Ancestral' : product.category === 'frutales' ? '🍈 Fruta Nativa' : '🍠 Comida Verde'}
                  </span>
                  {product.featured && (
                    <span className="px-2 py-0.5 text-[10px] bg-amber-500 text-stone-950 font-bold rounded-full">
                      Destacado
                    </span>
                  )}
                </div>
                
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-amber-100 mt-1">
                  {product.name}
                </h2>
                
                <p className="text-sm text-stone-300 mt-2 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Traditional Uses / Sabiduría Ancestral */}
              <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-800/40 space-y-2">
                <div className="flex items-center gap-2 text-amber-300 font-serif font-bold text-sm">
                  <BookOpen className="w-4 h-4" />
                  <span>Sabiduría & Usos Tradicionales</span>
                </div>
                <p className="text-xs text-stone-300 leading-relaxed">
                  {product.traditionalUses}
                </p>
              </div>

              {/* Preparation / How to Consume */}
              {product.preparationMethod && (
                <div className="p-3.5 rounded-xl bg-stone-800/70 border border-stone-700/60 space-y-1.5">
                  <h4 className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Modo Tradicional de Consumo / Preparación:</span>
                  </h4>
                  <p className="text-xs text-stone-300">
                    {product.preparationMethod}
                  </p>
                </div>
              )}

              {/* Key Benefits */}
              {product.benefits && product.benefits.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-stone-300 uppercase tracking-wider">
                    Propiedades y Beneficios:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {product.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-stone-300 bg-stone-800/50 p-2 rounded-lg border border-stone-800">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>

        {/* Footer with Price & Actions */}
        <div className="p-4 sm:p-6 bg-stone-950 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="flex items-baseline gap-2">
            <div>
              <span className="text-xs text-stone-400 block font-normal">Precio por {product.unit}</span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-sm font-bold text-stone-400">USD</span>
                <span className="text-3xl font-black text-amber-300">${product.price.toFixed(2)}</span>
              </div>
            </div>
            <div className="ml-4 text-xs text-stone-400">
              <span className="block font-medium">Disponibles: <strong className="text-emerald-400">{product.stock} unidades</strong></span>
              <span className="text-[11px] text-stone-500">Peso aprox: {product.weightGrams}g</span>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            
            {/* Quantity Selector */}
            <div className="flex items-center bg-stone-800 border border-stone-700 rounded-xl p-1">
              <button
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                disabled={quantity <= 1 || isOutOfStock}
                className="p-2 text-stone-300 hover:text-white disabled:opacity-30 cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center font-bold text-sm text-stone-100">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                disabled={quantity >= product.stock || isOutOfStock}
                className="p-2 text-stone-300 hover:text-white disabled:opacity-30 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAdd}
              disabled={isOutOfStock}
              className={`flex-1 sm:flex-initial px-6 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer ${
                isOutOfStock
                  ? 'bg-stone-800 text-stone-500 cursor-not-allowed border border-stone-700'
                  : 'bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white border border-emerald-500/40 hover:scale-105 active:scale-95'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{isOutOfStock ? 'Sin Stock' : `Agregar ${quantity} al Carrito • $${(product.price * quantity).toFixed(2)}`}</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
