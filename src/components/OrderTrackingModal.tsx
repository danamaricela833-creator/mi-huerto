import React, { useState, useEffect } from 'react';
import { X, Search, Truck, Clock, CheckCircle2, PackageCheck, AlertCircle, MapPin } from 'lucide-react';
import { api } from '../services/api';
import { Order, OrderStatus } from '../types';

interface OrderTrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialOrderCode?: string;
}

export const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({
  isOpen,
  onClose,
  initialOrderCode = ''
}) => {
  const [queryCode, setQueryCode] = useState(initialOrderCode);
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (initialOrderCode) {
      setQueryCode(initialOrderCode);
      handleSearch(initialOrderCode);
    }
  }, [initialOrderCode, isOpen]);

  if (!isOpen) return null;

  const handleSearch = async (codeToSearch?: string) => {
    const code = (codeToSearch || queryCode).trim();
    if (!code) {
      setErrorMsg('Por favor ingrese un número de pedido (ej: MH-2026-001)');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');
    try {
      const data = await api.trackOrder(code);
      setOrder(data);
    } catch (err: any) {
      setErrorMsg(err.message || 'Pedido no encontrado. Verifique el código.');
      setOrder(null);
    } finally {
      setIsLoading(false);
    }
  };

  const steps: { status: OrderStatus; label: string; desc: string }[] = [
    { status: 'pendiente', label: 'Pedido Recibido', desc: 'Confirmado por la comunidad' },
    { status: 'en_preparacion', label: 'En Cosecha / Empaque', desc: 'Seleccionando productos en la huerta' },
    { status: 'enviado', label: 'Despachado', desc: 'Entregado al operador logístico' },
    { status: 'en_transito', label: 'En Tránsito', desc: 'Rumbo a tu dirección de entrega' },
    { status: 'entregado', label: 'Entregado', desc: 'En tus manos con bendición Shuar' }
  ];

  const getStepIndex = (currentStatus: OrderStatus) => {
    switch (currentStatus) {
      case 'pendiente': return 0;
      case 'en_preparacion': return 1;
      case 'enviado': return 2;
      case 'en_transito': return 3;
      case 'entregado': return 4;
      case 'cancelado': return -1;
      default: return 0;
    }
  };

  const activeIndex = order ? getStepIndex(order.status) : 0;

  return (
    <div id="tracking-modal" className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-stone-900 border border-amber-800/40 rounded-2xl shadow-2xl overflow-hidden text-stone-100 p-6 sm:p-8 space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-800/40">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-amber-100">
                Rastreo de Pedido Ancestral
              </h2>
              <p className="text-xs text-stone-400">
                Consulta el estado de tu envío nacional o internacional
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search input form */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={queryCode}
              onChange={e => setQueryCode(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
              placeholder="Ingresa tu código (ej: MH-2026-001 o ID)"
              className="w-full bg-stone-800 border border-stone-700 rounded-xl pl-10 pr-4 py-3 text-sm text-stone-100 placeholder-stone-400 focus:border-emerald-500 outline-none"
            />
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>

          <button
            onClick={() => handleSearch()}
            disabled={isLoading}
            className="px-6 py-3 bg-emerald-700 hover:bg-emerald-600 text-white rounded-xl font-bold text-xs transition-all shadow cursor-pointer disabled:opacity-50"
          >
            {isLoading ? 'Buscando...' : 'Consultar'}
          </button>
        </div>

        {errorMsg && (
          <div className="p-4 rounded-xl bg-red-950/70 border border-red-800/50 text-red-200 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Order tracking content */}
        {order && (
          <div className="space-y-6 pt-2 animate-in fade-in">
            
            {/* Top overview card */}
            <div className="p-4 rounded-xl bg-stone-950 border border-stone-800 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[11px] text-stone-400 block font-medium">Pedido:</span>
                <span className="font-mono text-lg font-black text-amber-300">{order.orderNumber}</span>
              </div>

              <div>
                <span className="text-[11px] text-stone-400 block font-medium">Destino:</span>
                <span className="text-xs font-bold text-stone-200">{order.customer.city}, {order.customer.country}</span>
              </div>

              <div>
                <span className="text-[11px] text-stone-400 block font-medium">Operador:</span>
                <span className="text-xs font-medium text-emerald-400">{order.carrier || 'Logística Comunitaria Shuar'}</span>
              </div>

              <div>
                <span className="text-[11px] text-stone-400 block font-medium">Entrega Estimada:</span>
                <span className="text-xs font-bold text-amber-200">{order.estimatedDeliveryDate || 'Próximamente'}</span>
              </div>
            </div>

            {/* Tracking timeline */}
            <div className="p-5 rounded-2xl bg-stone-850/60 border border-stone-800 space-y-4">
              <h4 className="text-xs font-bold text-stone-300 uppercase tracking-wider">
                Progreso del Envío:
              </h4>

              <div className="space-y-4">
                {steps.map((step, idx) => {
                  const isDone = idx <= activeIndex && order.status !== 'cancelado';
                  const isCurrent = idx === activeIndex && order.status !== 'cancelado';

                  return (
                    <div key={step.status} className="flex items-start gap-3 relative">
                      {/* Vertical line connecting steps */}
                      {idx < steps.length - 1 && (
                        <div className={`absolute left-3.5 top-7 bottom-0 w-0.5 ${
                          idx < activeIndex ? 'bg-emerald-500' : 'bg-stone-800'
                        }`} />
                      )}

                      {/* Icon bubble */}
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border z-10 ${
                        isCurrent
                          ? 'bg-emerald-600 border-emerald-400 text-white animate-pulse'
                          : isDone
                          ? 'bg-emerald-950 border-emerald-600 text-emerald-400'
                          : 'bg-stone-800 border-stone-700 text-stone-500'
                      }`}>
                        {isDone ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-3.5 h-3.5" />}
                      </div>

                      {/* Details */}
                      <div className="flex-1 pb-4">
                        <p className={`font-serif font-bold text-sm ${isCurrent ? 'text-amber-300' : isDone ? 'text-stone-100' : 'text-stone-500'}`}>
                          {step.label}
                        </p>
                        <p className="text-xs text-stone-400 mt-0.5">{step.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {order.trackingNumber && (
                <div className="p-3 rounded-xl bg-stone-900 border border-amber-800/40 text-xs text-stone-300 flex items-center justify-between">
                  <span>Guía Oficial de Courier:</span>
                  <span className="font-mono font-bold text-amber-300">{order.trackingNumber}</span>
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
