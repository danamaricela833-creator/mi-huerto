import React from 'react';
import { CheckCircle2, Copy, Truck, MapPin, Sparkles, X, ArrowRight, Phone } from 'lucide-react';
import { Order } from '../types';

interface OrderSuccessModalProps {
  order: Order | null;
  onClose: () => void;
  onTrackOrder: (orderNumber: string) => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({ order, onClose, onTrackOrder }) => {
  if (!order) return null;

  const copyOrderCode = () => {
    navigator.clipboard.writeText(order.orderNumber);
    alert(`Código de pedido ${order.orderNumber} copiado al portapapeles.`);
  };

  return (
    <div id="order-success-modal" className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in zoom-in-95 duration-200">
      <div className="relative w-full max-w-2xl bg-stone-900 border border-emerald-500/50 rounded-2xl shadow-2xl overflow-hidden text-stone-100 p-6 sm:p-8 space-y-6">
        
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Success Header */}
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-emerald-950 border-2 border-emerald-500 flex items-center justify-center mx-auto text-emerald-400 shadow-xl shadow-emerald-950/50">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-1">
            <span className="text-xs uppercase font-bold tracking-widest text-emerald-400">
              ¡Yuminsamtai! (Gracias en Shuar)
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-amber-100">
              ¡Tu Pedido Ancestral está Confirmado!
            </h2>
            <p className="text-xs sm:text-sm text-stone-300 max-w-md mx-auto">
              Hemos recibido tu orden. Las familias agricultoras Shuar están preparando tus productos con dedicación y respeto ancestral.
            </p>
          </div>
        </div>

        {/* Order Code Box */}
        <div className="p-4 rounded-xl bg-stone-950 border border-amber-800/40 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            <span className="text-[11px] text-stone-400 block font-medium">Código de Rastreo:</span>
            <span className="font-mono text-xl font-black text-amber-300 tracking-wider">
              {order.orderNumber}
            </span>
          </div>

          <button
            onClick={copyOrderCode}
            className="px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-lg text-xs font-semibold flex items-center gap-1.5 border border-stone-700 transition-colors cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copiar Código</span>
          </button>
        </div>

        {/* Order Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-stone-300">
          
          <div className="p-3.5 rounded-xl bg-stone-800/50 border border-stone-800 space-y-1.5">
            <div className="flex items-center gap-1.5 font-bold text-emerald-300">
              <MapPin className="w-4 h-4" />
              <span>Dirección de Destino:</span>
            </div>
            <p className="text-stone-200 font-medium">{order.customer.fullName}</p>
            <p className="text-stone-400">{order.customer.streetAddress}, {order.customer.city}</p>
            <p className="text-stone-400">{order.customer.provinceOrState}, {order.customer.country}</p>
          </div>

          <div className="p-3.5 rounded-xl bg-stone-800/50 border border-stone-800 space-y-1.5">
            <div className="flex items-center gap-1.5 font-bold text-amber-300">
              <Truck className="w-4 h-4" />
              <span>Logística & Entrega:</span>
            </div>
            <p className="text-stone-200">Operador: <strong className="text-stone-100">{order.carrier}</strong></p>
            <p className="text-stone-400">Total pagado: <strong className="text-amber-300">${order.total.toFixed(2)} USD</strong></p>
            <p className="text-emerald-400 font-semibold">Entrega est.: {order.estimatedDeliveryDate || '2 a 4 días'}</p>
          </div>

        </div>

        {/* Products list preview */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider">Productos en esta orden:</h4>
          <div className="max-h-36 overflow-y-auto space-y-1.5 pr-1">
            {order.items.map((item, idx) => (
              <div key={idx} className="p-2 rounded-lg bg-stone-950/60 border border-stone-800/60 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 truncate pr-2">
                  <img src={item.imageUrl} alt="" className="w-7 h-7 rounded object-cover shrink-0" />
                  <span className="text-stone-200 font-medium truncate">{item.productName}</span>
                </div>
                <span className="text-amber-300 font-bold shrink-0">
                  {item.quantity} × ${item.price.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={() => {
              onClose();
              onTrackOrder(order.orderNumber);
            }}
            className="w-full sm:flex-1 py-3 bg-emerald-700 hover:bg-emerald-600 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <span>Rastrear Estado en Vivo</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-3 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-xl font-medium text-xs transition-colors cursor-pointer"
          >
            Volver al Huerto
          </button>
        </div>

      </div>
    </div>
  );
};
