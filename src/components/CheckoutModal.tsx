import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, Truck, CreditCard, Building2, Globe, MapPin, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCart } from '../context/CartContext';
import { api } from '../services/api';
import { DestinationType, Order, ShippingCalculation } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOrderCompleted: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, onOrderCompleted }) => {
  const { items, subtotal, totalWeightGrams, clearCart } = useCart();

  const [destinationType, setDestinationType] = useState<DestinationType>('nacional');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    country: 'Ecuador',
    provinceOrState: 'Morona Santiago',
    city: 'Sucúa',
    streetAddress: '',
    postalCode: '',
    referenceNotes: ''
  });

  const [paymentMethod, setPaymentMethod] = useState<'transferencia' | 'tarjeta_stripe' | 'contra_entrega' | 'paypal'>('transferencia');
  
  // Shipping calculation state
  const [shippingInfo, setShippingInfo] = useState<ShippingCalculation | null>(null);
  const [isCalculatingShipping, setIsCalculatingShipping] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Ecuador provinces list
  const ecuadorProvinces = [
    'Morona Santiago (Sede MI HUERTO)',
    'Pichincha (Quito)',
    'Guayas (Guayaquil)',
    'Azuay (Cuenca)',
    'Tungurahua (Ambato)',
    'Manabí (Portoviejo/Manta)',
    'Loja',
    'El Oro (Machala)',
    'Chimborazo (Riobamba)',
    'Imbabura (Ibarra)',
    'Pastaza (Puyo)',
    'Napo (Tena)',
    'Zamora Chinchipe',
    'Sucumbíos (Lago Agrio)',
    'Orellana (Coca)',
    'Cotopaxi (Latacunga)',
    'Cañar (Azogues)',
    'Santo Domingo de los Tsáchilas',
    'Esmeraldas',
    'Carchi (Tulcán)',
    'Bolívar (Guaranda)',
    'Los Ríos (Babahoyo/Quevedo)',
    'Santa Elena',
    'Galápagos'
  ];

  const internationalCountries = [
    'Estados Unidos (USA)',
    'España',
    'Reino Unido (UK)',
    'Alemania',
    'Italia',
    'Francia',
    'Canadá',
    'Colombia',
    'Perú',
    'Chile',
    'México',
    'Argentina',
    'Brasil',
    'Suiza',
    'Japón',
    'Australia',
    'Otro País'
  ];

  // Auto calculate shipping whenever destination or weight changes
  useEffect(() => {
    if (!isOpen || items.length === 0) return;

    const fetchShipping = async () => {
      setIsCalculatingShipping(true);
      setErrorMsg('');
      try {
        const country = destinationType === 'nacional' ? 'Ecuador' : formData.country;
        const calc = await api.calculateShipping({
          destinationType,
          country,
          provinceOrState: formData.provinceOrState,
          totalWeightGrams,
          subtotal
        });
        setShippingInfo(calc);
      } catch (err: any) {
        console.warn('Shipping calc error:', err);
      } finally {
        setIsCalculatingShipping(false);
      }
    };

    const timer = setTimeout(fetchShipping, 300);
    return () => clearTimeout(timer);
  }, [isOpen, destinationType, formData.country, formData.provinceOrState, totalWeightGrams, subtotal, items.length]);

  if (!isOpen) return null;

  const shippingCost = shippingInfo ? shippingInfo.shippingCost : (destinationType === 'nacional' ? 4.50 : 25.00);
  const totalAmount = subtotal + shippingCost;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.fullName.trim()) {
      setErrorMsg('Por favor ingrese su nombre y apellido completo.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setErrorMsg('Por favor ingrese un correo electrónico válido para recibir la guía.');
      return;
    }
    if (!formData.phone.trim()) {
      setErrorMsg('Por favor ingrese un número de teléfono o WhatsApp de contacto.');
      return;
    }
    if (!formData.streetAddress.trim()) {
      setErrorMsg('Por favor ingrese su dirección de entrega (calles y número).');
      return;
    }
    if (!formData.city.trim()) {
      setErrorMsg('Por favor ingrese la ciudad de destino.');
      return;
    }

    setIsSubmitting(true);

    try {
      const orderData = {
        customer: {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          destinationType,
          country: destinationType === 'nacional' ? 'Ecuador' : formData.country,
          provinceOrState: formData.provinceOrState,
          city: formData.city,
          streetAddress: formData.streetAddress,
          postalCode: formData.postalCode,
          referenceNotes: formData.referenceNotes
        },
        items: items.map(i => ({
          productId: i.product.id,
          productName: i.product.name,
          price: i.product.price,
          quantity: i.quantity,
          unit: i.product.unit,
          imageUrl: i.product.imageUrl
        })),
        subtotal,
        shippingCost,
        total: totalAmount,
        paymentMethod
      };

      const createdOrder = await api.createOrder(orderData);

      // Trigger Confetti
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // Safe confetti fallback
      }

      clearCart();
      onClose();
      onOrderCompleted(createdOrder);
    } catch (err: any) {
      setErrorMsg(err.message || 'Error al procesar el pedido. Intente nuevamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="checkout-modal" className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-stone-900 border border-amber-800/40 rounded-2xl shadow-2xl overflow-hidden text-stone-100 max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="p-5 sm:p-6 bg-stone-950 border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-emerald-800 to-amber-900 text-amber-200 border border-emerald-500/30">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-amber-100">
                Finalizar Compra Ancestral
              </h2>
              <p className="text-xs text-stone-400">
                Envíos directos desde Morona Santiago, Amazonía Ecuatoriana
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <form onSubmit={handleSubmit} className="overflow-y-auto flex-1 p-5 sm:p-8 space-y-6">
          
          {errorMsg && (
            <div className="p-4 rounded-xl bg-red-950/80 border border-red-700/60 text-red-200 text-xs flex items-center gap-2.5">
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column: Delivery Form */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Destination Selector: Nacional vs Internacional */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-300 uppercase tracking-wider block">
                  Tipo de Destino / Envío:
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setDestinationType('nacional');
                      setFormData(prev => ({
                        ...prev,
                        country: 'Ecuador',
                        provinceOrState: 'Morona Santiago'
                      }));
                    }}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                      destinationType === 'nacional'
                        ? 'bg-emerald-950/80 border-emerald-500 text-emerald-200 shadow-md'
                        : 'bg-stone-800/60 border-stone-700 text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    <MapPin className="w-5 h-5 text-emerald-400 shrink-0" />
                    <div>
                      <p className="font-bold text-xs text-stone-100">Nacional (Ecuador)</p>
                      <p className="text-[10px] text-stone-400">24h a 72h • 24 provincias</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setDestinationType('internacional');
                      setFormData(prev => ({
                        ...prev,
                        country: 'Estados Unidos (USA)',
                        provinceOrState: ''
                      }));
                    }}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                      destinationType === 'internacional'
                        ? 'bg-amber-950/80 border-amber-500 text-amber-200 shadow-md'
                        : 'bg-stone-800/60 border-stone-700 text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    <Globe className="w-5 h-5 text-amber-400 shrink-0" />
                    <div>
                      <p className="font-bold text-xs text-stone-100">Internacional</p>
                      <p className="text-[10px] text-stone-400">DHL Express / Fitosanitario</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Personal & Contact Info */}
              <div className="space-y-4">
                <h3 className="font-serif font-bold text-sm text-amber-200 border-b border-stone-800 pb-1.5 flex items-center gap-2">
                  <span>1. Datos del Destinatario</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs text-stone-300 font-medium">Nombre y Apellido *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ej: Carmen Shiram / Juan Pérez"
                      value={formData.fullName}
                      onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 focus:border-emerald-500 outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-stone-300 font-medium">Teléfono / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+593 98 123 4567"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 focus:border-emerald-500 outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-stone-300 font-medium">Correo Electrónico (para guía de rastreo) *</label>
                  <input
                    type="email"
                    required
                    placeholder="tucorreo@ejemplo.com"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 focus:border-emerald-500 outline-none"
                  />
                </div>
              </div>

              {/* Address Details */}
              <div className="space-y-4">
                <h3 className="font-serif font-bold text-sm text-amber-200 border-b border-stone-800 pb-1.5">
                  2. Dirección de Envío y Destino
                </h3>

                {destinationType === 'nacional' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs text-stone-300 font-medium">Provincia (Ecuador) *</label>
                      <select
                        value={formData.provinceOrState}
                        onChange={e => setFormData({ ...formData, provinceOrState: e.target.value })}
                        className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 focus:border-emerald-500 outline-none"
                      >
                        {ecuadorProvinces.map(prov => (
                          <option key={prov} value={prov}>{prov}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs text-stone-300 font-medium">Cantón / Ciudad *</label>
                      <input
                        type="text"
                        required
                        placeholder="Ej: Sucúa, Macas, Quito, Cuenca, Guayaquil"
                        value={formData.city}
                        onChange={e => setFormData({ ...formData, city: e.target.value })}
                        className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 focus:border-emerald-500 outline-none"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs text-stone-300 font-medium">País de Destino *</label>
                      <select
                        value={formData.country}
                        onChange={e => setFormData({ ...formData, country: e.target.value })}
                        className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 focus:border-amber-500 outline-none"
                      >
                        {internationalCountries.map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs text-stone-300 font-medium">Estado / Región / Ciudad *</label>
                      <input
                        type="text"
                        required
                        placeholder="Ej: Florida, Miami / Madrid / Oxford"
                        value={formData.city}
                        onChange={e => setFormData({ ...formData, city: e.target.value })}
                        className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 focus:border-amber-500 outline-none"
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-xs text-stone-300 font-medium">Dirección Exacta (Calle Principal, Número y Secundaria) *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej: Av. Domingo Comín 4-20 y Cañaris"
                    value={formData.streetAddress}
                    onChange={e => setFormData({ ...formData, streetAddress: e.target.value })}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 focus:border-emerald-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs text-stone-300 font-medium">Código Postal (Opcional)</label>
                    <input
                      type="text"
                      placeholder="Ej: 140101 / 33101"
                      value={formData.postalCode}
                      onChange={e => setFormData({ ...formData, postalCode: e.target.value })}
                      className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 focus:border-emerald-500 outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-stone-300 font-medium">Referencia de Entrega</label>
                    <input
                      type="text"
                      placeholder="Ej: Casa blanca de dos pisos, frente al parque"
                      value={formData.referenceNotes}
                      onChange={e => setFormData({ ...formData, referenceNotes: e.target.value })}
                      className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 focus:border-emerald-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="space-y-3">
                <h3 className="font-serif font-bold text-sm text-amber-200 border-b border-stone-800 pb-1.5">
                  3. Método de Pago Seguro
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  
                  {/* Transferencia */}
                  <label className={`p-3.5 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
                    paymentMethod === 'transferencia'
                      ? 'bg-emerald-950/80 border-emerald-500 text-stone-100 shadow-md'
                      : 'bg-stone-800/60 border-stone-700 text-stone-300 hover:border-stone-600'
                  }`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="transferencia"
                      checked={paymentMethod === 'transferencia'}
                      onChange={() => setPaymentMethod('transferencia')}
                      className="mt-1 text-emerald-500"
                    />
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-xs text-emerald-300">
                        <Building2 className="w-4 h-4" />
                        <span>Transferencia Bancaria</span>
                      </div>
                      <p className="text-[11px] text-stone-400">
                        Banco Pichincha / Cooperativa Shuar de Ahorro y Crédito.
                      </p>
                    </div>
                  </label>

                  {/* Tarjeta Stripe */}
                  <label className={`p-3.5 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
                    paymentMethod === 'tarjeta_stripe'
                      ? 'bg-emerald-950/80 border-emerald-500 text-stone-100 shadow-md'
                      : 'bg-stone-800/60 border-stone-700 text-stone-300 hover:border-stone-600'
                  }`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="tarjeta_stripe"
                      checked={paymentMethod === 'tarjeta_stripe'}
                      onChange={() => setPaymentMethod('tarjeta_stripe')}
                      className="mt-1 text-emerald-500"
                    />
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-xs text-amber-300">
                        <CreditCard className="w-4 h-4" />
                        <span>Tarjeta Crédito / Débito</span>
                      </div>
                      <p className="text-[11px] text-stone-400">
                        Visa, Mastercard, Amex con cifrado SSL 256-bit.
                      </p>
                    </div>
                  </label>

                  {/* Contra entrega (Solo Morona Santiago) */}
                  {destinationType === 'nacional' && (
                    <label className={`p-3.5 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
                      paymentMethod === 'contra_entrega'
                        ? 'bg-emerald-950/80 border-emerald-500 text-stone-100 shadow-md'
                        : 'bg-stone-800/60 border-stone-700 text-stone-300 hover:border-stone-600'
                    }`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="contra_entrega"
                        checked={paymentMethod === 'contra_entrega'}
                        onChange={() => setPaymentMethod('contra_entrega')}
                        className="mt-1 text-emerald-500"
                      />
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 font-bold text-xs text-stone-200">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          <span>Pago Contra Entrega</span>
                        </div>
                        <p className="text-[11px] text-stone-400">
                          Efectivo al recibir en Sucúa, Macas o entrega directa.
                        </p>
                      </div>
                    </label>
                  )}

                  {/* PayPal */}
                  <label className={`p-3.5 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
                    paymentMethod === 'paypal'
                      ? 'bg-emerald-950/80 border-emerald-500 text-stone-100 shadow-md'
                      : 'bg-stone-800/60 border-stone-700 text-stone-300 hover:border-stone-600'
                  }`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="paypal"
                      checked={paymentMethod === 'paypal'}
                      onChange={() => setPaymentMethod('paypal')}
                      className="mt-1 text-emerald-500"
                    />
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-xs text-sky-400">
                        <Globe className="w-4 h-4" />
                        <span>PayPal Express</span>
                      </div>
                      <p className="text-[11px] text-stone-400">
                        Pagos internacionales en USD sin comisiones extra.
                      </p>
                    </div>
                  </label>

                </div>

                {/* Transfer details notice */}
                {paymentMethod === 'transferencia' && (
                  <div className="p-3.5 rounded-xl bg-stone-950/80 border border-amber-800/40 text-xs text-stone-300 space-y-1">
                    <p className="font-bold text-amber-200">Datos para Transferencia:</p>
                    <p>• Banco Pichincha: Cta. Ahorros #2209845100 | Titular: Cooperativa MI HUERTO Shuar</p>
                    <p>• Cooperativa de Ahorro Shuar: Cta. #1049281 | RUC: 1490823412001</p>
                    <p className="text-[11px] text-stone-400">Se le enviará el comprobante directo a su WhatsApp al confirmar.</p>
                  </div>
                )}

              </div>

            </div>

            {/* Right Column: Order Summary & Dynamic Shipping Calculation */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="p-5 rounded-2xl bg-stone-950 border border-stone-800 space-y-4">
                
                <h3 className="font-serif font-bold text-base text-amber-100 flex items-center justify-between">
                  <span>Resumen del Pedido</span>
                  <span className="text-xs font-normal text-stone-400">{items.length} ítems</span>
                </h3>

                {/* Items preview list */}
                <div className="max-h-48 overflow-y-auto space-y-2.5 pr-1 divide-y divide-stone-900">
                  {items.map(item => (
                    <div key={item.product.id} className="pt-2 first:pt-0 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2 min-w-0 pr-2">
                        <img src={item.product.imageUrl} alt="" className="w-9 h-9 rounded-md object-cover bg-stone-900 shrink-0" />
                        <div className="truncate">
                          <p className="font-bold text-stone-200 truncate">{item.product.name}</p>
                          <p className="text-[10px] text-stone-400">{item.quantity} × ${item.product.price.toFixed(2)}</p>
                        </div>
                      </div>
                      <span className="font-bold text-amber-300 shrink-0">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Live Shipping Breakdown Box */}
                <div className="p-3.5 rounded-xl bg-stone-900/90 border border-stone-800 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-emerald-300">
                    <span className="flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5" />
                      <span>Cálculo de Entrega:</span>
                    </span>
                    {isCalculatingShipping && (
                      <span className="text-[10px] text-amber-300 animate-pulse">Calculando...</span>
                    )}
                  </div>

                  {shippingInfo && (
                    <div className="text-[11px] text-stone-300 space-y-1">
                      <div className="flex justify-between">
                        <span className="text-stone-400">Operador Logístico:</span>
                        <span className="font-medium text-stone-200">{shippingInfo.courier}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-400">Tiempo de Entrega:</span>
                        <span className="font-medium text-emerald-400">{shippingInfo.estimatedDays}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-400">Peso Total del Paquete:</span>
                        <span>{shippingInfo.weightKg} kg</span>
                      </div>
                      {shippingInfo.freeShippingApplied && (
                        <p className="text-[10px] text-amber-300 font-bold bg-amber-950/60 p-1 rounded">
                          ✨ ¡Envío Gratuito aplicado para Morona Santiago!
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Subtotal / Shipping / Total Math */}
                <div className="space-y-2 pt-2 border-t border-stone-800 text-xs text-stone-300">
                  <div className="flex justify-between">
                    <span className="text-stone-400">Subtotal Productos:</span>
                    <span className="font-bold text-stone-200">${subtotal.toFixed(2)} USD</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400">Costo de Envío:</span>
                    <span className="font-bold text-emerald-400">
                      {shippingCost === 0 ? 'GRATIS' : `$${shippingCost.toFixed(2)} USD`}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-black text-amber-100 pt-3 border-t border-stone-800">
                    <span>Total a Pagar:</span>
                    <span className="text-2xl text-amber-300 tracking-tight">
                      ${totalAmount.toFixed(2)} <span className="text-xs text-stone-400 font-normal">USD</span>
                    </span>
                  </div>
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  disabled={isSubmitting || items.length === 0}
                  className="w-full py-4 bg-gradient-to-r from-emerald-600 via-emerald-700 to-emerald-800 hover:from-emerald-500 hover:to-emerald-700 text-white rounded-xl font-bold text-base shadow-xl shadow-emerald-950/70 border border-emerald-400/40 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span className="animate-pulse">Registrando Pedido Ancestral...</span>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 text-amber-300" />
                      <span>Confirmar Pedido (${totalAmount.toFixed(2)})</span>
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-stone-400 pt-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Garantía de Origen Shuar y Comercio Ético</span>
                </div>

              </div>

            </div>

          </div>

        </form>

      </div>
    </div>
  );
};
