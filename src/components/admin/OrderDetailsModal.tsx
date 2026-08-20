import React, { useState } from 'react';
import { X, Truck, Package, CheckCircle, MapPin, AlertCircle, Save } from 'lucide-react';
import { Order, OrderStatus } from '../../types';

interface OrderDetailsModalProps {
  order: Order | null;
  onClose: () => void;
  onUpdateStatus: (orderId: string, updates: { status: OrderStatus; trackingNumber?: string; carrier?: string; adminNotes?: string }) => Promise<void>;
}

export const OrderDetailsModal: React.FC<OrderDetailsModalProps> = ({ order, onClose, onUpdateStatus }) => {
  if (!order) return null;

  const [status, setStatus] = useState<OrderStatus>(order.status);
  const [trackingNumber, setTrackingNumber] = useState(order.trackingNumber || '');
  const [carrier, setCarrier] = useState(order.carrier || 'Servientrega Amazonía Express');
  const [adminNotes, setAdminNotes] = useState(order.adminNotes || '');
  const [isUpdating, setIsUpdating] = useState(false);
  const [feedback, setFeedback] = useState('');

  const handleSave = async () => {
    setIsUpdating(true);
    setFeedback('');
    try {
      await onUpdateStatus(order.id, {
        status,
        trackingNumber,
        carrier,
        adminNotes
      });
      setFeedback('✅ Estado actualizado exitosamente.');
      setTimeout(() => setFeedback(''), 3000);
    } catch (err: any) {
      setFeedback('❌ Error al actualizar: ' + err.message);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-stone-900 border border-amber-800/40 rounded-2xl shadow-2xl overflow-hidden text-stone-100 max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="p-5 bg-stone-950 border-b border-stone-800 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-lg font-black text-amber-300">
                {order.orderNumber}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-stone-800 text-stone-300">
                {order.customer.destinationType === 'internacional' ? '✈️ Internacional' : '🇪🇨 Nacional'}
              </span>
            </div>
            <p className="text-xs text-stone-400">
              Registrado: {new Date(order.createdAt).toLocaleString('es-EC')}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto flex-1 p-5 sm:p-8 space-y-6">
          
          {feedback && (
            <div className="p-3 rounded-xl bg-stone-800 border border-stone-700 text-xs text-center font-bold">
              {feedback}
            </div>
          )}

          {/* Customer & Address Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-stone-300">
            <div className="p-4 rounded-xl bg-stone-800/60 border border-stone-700/60 space-y-2">
              <div className="flex items-center gap-1.5 font-bold text-amber-200">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span>Cliente y Destinatario:</span>
              </div>
              <p className="font-bold text-stone-100 text-sm">{order.customer.fullName}</p>
              <p>📞 {order.customer.phone}</p>
              <p>✉️ {order.customer.email}</p>
              <p>📍 {order.customer.streetAddress}, {order.customer.city}</p>
              <p>{order.customer.provinceOrState}, {order.customer.country}</p>
              {order.customer.referenceNotes && (
                <p className="text-[11px] text-amber-300 italic pt-1 border-t border-stone-700">
                  Ref: {order.customer.referenceNotes}
                </p>
              )}
            </div>

            <div className="p-4 rounded-xl bg-stone-800/60 border border-stone-700/60 space-y-2">
              <div className="flex items-center gap-1.5 font-bold text-emerald-300">
                <Truck className="w-4 h-4" />
                <span>Pago y Totales:</span>
              </div>
              <p>Método de pago: <strong className="uppercase text-stone-100">{order.paymentMethod}</strong></p>
              <p>Subtotal productos: <strong>${order.subtotal.toFixed(2)} USD</strong></p>
              <p>Costo de envío: <strong>${order.shippingCost.toFixed(2)} USD</strong></p>
              <p className="text-sm font-black text-amber-300 pt-1 border-t border-stone-700">
                Total Cobrado: ${order.total.toFixed(2)} USD
              </p>
            </div>
          </div>

          {/* Items Table */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-stone-300 uppercase tracking-wider">
              Productos Solicitados ({order.items.length}):
            </h4>
            <div className="border border-stone-800 rounded-xl overflow-hidden">
              <table className="w-full text-xs text-left">
                <thead className="bg-stone-950 text-stone-400 border-b border-stone-800">
                  <tr>
                    <th className="p-3">Producto</th>
                    <th className="p-3 text-center">Cantidad</th>
                    <th className="p-3 text-right">Precio Unit.</th>
                    <th className="p-3 text-right">Subtotal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-800 bg-stone-900/60">
                  {order.items.map((item, idx) => (
                    <tr key={idx}>
                      <td className="p-3 flex items-center gap-2">
                        <img src={item.imageUrl} alt="" className="w-8 h-8 rounded object-cover bg-stone-950 shrink-0" />
                        <span className="font-medium text-stone-200">{item.productName}</span>
                      </td>
                      <td className="p-3 text-center font-bold text-stone-300">{item.quantity} {item.unit}</td>
                      <td className="p-3 text-right text-stone-400">${item.price.toFixed(2)}</td>
                      <td className="p-3 text-right font-bold text-amber-300">${(item.price * item.quantity).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Status & Carrier Management Form */}
          <div className="p-4 rounded-xl bg-stone-950 border border-amber-800/40 space-y-4">
            <h4 className="text-xs font-bold text-amber-200 uppercase tracking-wider">
              Gestión de Envío y Estado de Entrega:
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-medium text-stone-300">Estado del Pedido:</label>
                <select
                  value={status}
                  onChange={e => setStatus(e.target.value as OrderStatus)}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-emerald-500 outline-none"
                >
                  <option value="pendiente">⏳ Pendiente de Cosecha / Verificación</option>
                  <option value="en_preparacion">🌿 En Preparación / Empaque Shuar</option>
                  <option value="enviado">📦 Despachado al Courier</option>
                  <option value="en_transito">🚚 En Tránsito a Domicilio</option>
                  <option value="entregado">✅ Entregado al Cliente</option>
                  <option value="cancelado">❌ Cancelado</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-stone-300">Operador / Courier:</label>
                <input
                  type="text"
                  value={carrier}
                  onChange={e => setCarrier(e.target.value)}
                  placeholder="Servientrega / DHL Express / Transporte Shuar"
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-emerald-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-medium text-stone-300">Número de Guía / Tracking Oficial:</label>
                <input
                  type="text"
                  value={trackingNumber}
                  onChange={e => setTrackingNumber(e.target.value)}
                  placeholder="SERVI-EC-992812 o DHL-998811"
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs font-mono text-amber-300 focus:border-amber-500 outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-stone-300">Notas de Administración:</label>
                <input
                  type="text"
                  value={adminNotes}
                  onChange={e => setAdminNotes(e.target.value)}
                  placeholder="Observaciones de empaque o coordinación..."
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3 py-2 text-xs text-stone-100 focus:border-emerald-500 outline-none"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-stone-950 border-t border-stone-800 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-xl text-xs font-medium transition-colors cursor-pointer"
          >
            Cerrar
          </button>

          <button
            onClick={handleSave}
            disabled={isUpdating}
            className="px-6 py-2 bg-emerald-700 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition-all shadow flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{isUpdating ? 'Actualizando...' : 'Guardar Cambios de Envío'}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
