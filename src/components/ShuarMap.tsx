import React, { useState } from 'react';
import { MapPin, Clock, Phone, Mail, Navigation, ExternalLink, MessageCircle, Compass } from 'lucide-react';
import { SiteSettings } from '../types';

interface ShuarMapProps {
  settings: SiteSettings;
}

export const ShuarMap: React.FC<ShuarMapProps> = ({ settings }) => {
  const [activeTab, setActiveTab] = useState<'map' | 'routes'>('map');
  const loc = settings.officeLocation;

  // Google Maps embed URL using the Sucúa, Morona Santiago coordinates
  const mapEmbedUrl = `https://www.google.com/maps?q=${loc.lat},${loc.lng}&z=14&output=embed`;
  const googleMapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${loc.lat},${loc.lng}`;

  return (
    <section id="map-section" className="py-16 sm:py-24 bg-stone-950 text-stone-100 border-t border-amber-950/40 relative overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-950/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-950/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-950/80 border border-sky-600/40 text-sky-300 text-xs font-semibold">
            <Compass className="w-3.5 h-3.5 text-sky-400" />
            <span>Territorio Shuar • Amazonía Ecuatoriana</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-amber-100">
            Sede Principal y Centro de Acopio Comunitario
          </h2>
          <p className="text-sm text-stone-300">
            Visítanos en nuestras oficinas y huertos de experimentación agroecológica en Morona Santiago o comunícate directamente con nuestros coordinadores.
          </p>
        </div>

        {/* Map & Office Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Office Details Card */}
          <div className="lg:col-span-5 bg-stone-900/90 rounded-2xl border border-amber-800/40 p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-xl">
            
            <div className="space-y-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-400">
                  Punto de Encuentro y Despacho
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-amber-200 mt-1">
                  {loc.title || 'Sede Central "MI HUERTO"'}
                </h3>
              </div>

              {/* Info Items */}
              <div className="space-y-4 text-xs sm:text-sm text-stone-300">
                
                <div className="flex items-start gap-3 p-3 rounded-xl bg-stone-800/60 border border-stone-700/60">
                  <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-stone-100 block font-medium">Dirección:</strong>
                    <span>{loc.address}, {loc.city}, {loc.province}, {loc.country}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-stone-800/60 border border-stone-700/60">
                  <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-stone-100 block font-medium">Horario de Atención:</strong>
                    <span>{loc.hours || 'Lunes a Sábado: 07:30 - 18:00'}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-stone-800/60 border border-stone-700/60">
                  <Phone className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-stone-100 block font-medium">Teléfono / WhatsApp Directo:</strong>
                    <span>{settings.contactPhone}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-stone-800/60 border border-stone-700/60">
                  <Mail className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-stone-100 block font-medium">Correo Electrónico:</strong>
                    <span>{settings.contactEmail}</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Quick Contact Buttons */}
            <div className="pt-4 border-t border-stone-800 space-y-3">
              <a
                href={`https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, '')}?text=Hola%20MI%20HUERTO,%20deseo%20informaci%C3%B3n%20sobre%20los%20productos%20ancestrales%20Shuar`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Contactar por WhatsApp Directo</span>
              </a>

              <a
                href={googleMapsDirectionsUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-xl font-medium text-xs flex items-center justify-center gap-2 border border-stone-700 transition-colors"
              >
                <Navigation className="w-4 h-4 text-sky-400" />
                <span>Abrir Ruta en Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

          {/* Interactive Map Embed */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-stone-800 bg-stone-900 shadow-2xl relative min-h-[400px] flex flex-col">
            
            {/* Map Top Bar */}
            <div className="p-3 bg-stone-900 border-b border-stone-800 flex items-center justify-between text-xs px-4">
              <span className="flex items-center gap-1.5 text-stone-300 font-medium">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span>Google Maps • Sucúa / Macas (-2.4578, -78.1725)</span>
              </span>
              <span className="text-[11px] text-emerald-400 font-bold bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-700/50">
                Oficina Principal Activa
              </span>
            </div>

            {/* Embedded Interactive Map */}
            <div className="flex-1 w-full h-full min-h-[380px] bg-stone-950 relative">
              <iframe
                id="shuar-google-map-frame"
                title="Ubicación MI HUERTO Shuar"
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'contrast(1.05) saturate(1.1)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full absolute inset-0"
              />
            </div>

            {/* Map Bottom Footer */}
            <div className="p-3 bg-stone-900/95 border-t border-stone-800 text-xs text-stone-400 flex flex-wrap items-center justify-between gap-2 px-4">
              <span>Rutas de transporte diarias a Cuenca, Quito y Guayaquil</span>
              <span className="text-amber-300 font-medium">Despachos nacionales en 24 horas</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
