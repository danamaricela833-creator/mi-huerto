import React from 'react';
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag, Truck, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CartDrawerProps {
  onOpenCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onOpenCheckout }) => {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    subtotal,
    totalItems,
    totalWeightGrams,
    clearCart
  } = useCart();

  if (!isCartOpen) return null;

  const totalKg = (totalWeightGrams / 1000).toFixed(2);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-stone-950/80 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-stone-900 border-l border-amber-800/40 text-stone-100 shadow-2xl flex flex-col">
          
          {/* Header */}
          <div className="p-5 bg-stone-950 border-b border-stone-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-emerald-950 text-emerald-400 border border-emerald-800/40">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-amber-100">
                  Canasta Ancestral
                </h3>
                <p className="text-xs text-stone-400">
                  {totalItems} {totalItems === 1 ? 'producto' : 'productos'} • {totalKg} kg aprox.
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4 text-stone-400">
                <div className="w-16 h-16 rounded-2xl bg-stone-800/80 flex items-center justify-center text-stone-500 border border-stone-700">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <p className="font-serif font-bold text-stone-200 text-lg">Tu canasta está vacía</p>
                  <p className="text-xs text-stone-400 mt-1 max-w-xs">
                    Explora nuestros productos medicinales, frutales amazónicos y tubérculos sagrados Shuar.
                  </p>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-5 py-2.5 bg-emerald-800 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Explorar Catálogo
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between pb-2 border-b border-stone-800 text-xs text-stone-400">
                  <span>Productos seleccionados</span>
                  <button
                    onClick={clearCart}
                    className="text-stone-400 hover:text-red-400 transition-colors underline cursor-pointer"
                  >
                    Vaciar canasta
                  </button>
                </div>

                {items.map((item) => (
                  <div
                    key={item.product.id}
                    className="p-3.5 rounded-xl bg-stone-800/60 border border-stone-800 hover:border-stone-700 flex gap-3 items-center justify-between"
                  >
                    <img
                      src={item.product.imageUrl}
                      alt={item.product.name}
                      className="w-16 h-16 rounded-lg object-cover bg-stone-950 shrink-0 border border-stone-700/50"
                    />

                    <div className="flex-1 min-w-0 px-2 space-y-1">
                      <h4 className="font-serif font-bold text-sm text-stone-100 truncate">
                        {item.product.name}
                      </h4>
                      {item.product.shuarName && (
                        <p className="text-[10px] text-amber-300/80 truncate">
                          {item.product.shuarName}
                        </p>
                      )}
                      <div className="flex items-center gap-1.5 text-xs text-stone-300">
                        <span className="font-bold text-amber-300">${item.product.price.toFixed(2)}</span>
                        <span className="text-[11px] text-stone-400">/ {item.product.unit}</span>
                      </div>
                    </div>

                    {/* Quantity controls & delete */}
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-stone-500 hover:text-red-400 transition-colors p-1"
                        title="Eliminar producto"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-center bg-stone-900 border border-stone-700 rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="px-2 py-0.5 text-stone-300 hover:text-white"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-bold text-stone-200">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          disabled={item.quantity >= item.product.stock}
                          className="px-2 py-0.5 text-stone-300 hover:text-white disabled:opacity-30"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>

          {/* Footer & Checkout Trigger */}
          {items.length > 0 && (
            <div className="p-5 bg-stone-950 border-t border-stone-800 space-y-4">
              
              {/* Shipping info preview */}
              <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-800/40 flex items-center gap-2.5 text-xs text-emerald-300">
                <Truck className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>Envíos a todo el Ecuador e Internacional con control fitosanitario.</span>
              </div>

              {/* Subtotal */}
              <div className="space-y-1.5 pt-2">
                <div className="flex items-center justify-between text-sm text-stone-400">
                  <span>Subtotal productos</span>
                  <span className="font-semibold text-stone-200">${subtotal.toFixed(2)} USD</span>
                </div>
                <div className="flex items-center justify-between text-sm text-stone-400">
                  <span>Envío estimado</span>
                  <span className="text-xs text-amber-300 font-medium">Calculado en Checkout</span>
                </div>
                <div className="flex items-center justify-between text-base font-bold text-amber-100 pt-2 border-t border-stone-800">
                  <span>Total Parcial</span>
                  <span className="text-xl font-black text-amber-300">${subtotal.toFixed(2)} USD</span>
                </div>
              </div>

              {/* Button */}
              <button
                id="checkout-trigger-btn"
                onClick={() => {
                  setIsCartOpen(false);
                  onOpenCheckout();
                }}
                className="w-full py-4 bg-gradient-to-r from-emerald-600 via-emerald-700 to-emerald-800 hover:from-emerald-500 hover:to-emerald-700 text-white rounded-xl font-bold text-sm shadow-xl shadow-emerald-950/60 border border-emerald-400/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <span>Proceder al Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-stone-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Compra 100% Segura y Apoyo Directo Comunitario</span>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
