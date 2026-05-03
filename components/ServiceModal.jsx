'use client';

import { motion } from 'framer-motion';
import { X, Clock, Shield, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { businessInfo } from '@/data/data';

export default function ServiceModal({ service, onClose }) {
  if (!service) return null;

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(`Hola, me interesa el servicio de ${service.title}. ¿Podrían darme más información y disponibilidad?`);
    window.open(`https://wa.me/${businessInfo.whatsapp}?text=${msg}`, '_blank');
  };

  return (
    <motion.div
      className="fixed inset-0 z-[999] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* Overlay */}
      <motion.div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Modal */}
      <motion.div
        className={cn(
          'relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl',
          'bg-[#0d0d0d] border border-white/[0.08]',
          'shadow-[0_0_80px_rgba(0,0,0,0.8),0_0_40px_rgba(220,38,38,0.15)]'
        )}
        initial={{ opacity: 0, scale: 0.92, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 30 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
      >
        {/* Glow top */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/40 to-transparent" />

        {/* Imagen */}
        <div className="relative h-56 sm:h-64 overflow-hidden rounded-t-2xl">
          <img src={service.image} alt={service.title} className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-[#0d0d0d]/40 to-transparent" />
          <button
            onClick={onClose}
            className={cn(
              'absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center',
              'bg-black/60 backdrop-blur-sm border border-white/10',
              'text-white/60 hover:text-white hover:border-red-500/40',
              'transition-all duration-200'
            )}
            aria-label="Cerrar"
          >
            <X size={18} />
          </button>
        </div>

        {/* Contenido */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="text-2xl sm:text-3xl font-heading tracking-tight font-black text-white">{service.title}</h3>
            <div className="flex items-center gap-4 mt-3 flex-wrap">
              <div className="flex items-center gap-1.5 text-white/40 text-xs">
                <Clock size={12} className="text-orange-400" />
                {service.duration}
              </div>
              <div className="flex items-center gap-1.5 text-white/40 text-xs">
                <Shield size={12} className="text-red-400" />
                Garantía {service.warranty}
              </div>
              {service.area && (
                <span className={cn(
                  'inline-flex items-center px-2.5 py-0.5 rounded-full',
                  'text-[0.65rem] font-semibold uppercase tracking-wider',
                  'bg-red-600/10 text-red-400/70 border border-red-600/15'
                )}>
                  {service.area}
                </span>
              )}
            </div>
          </div>

          <p className="text-base font-sans text-gray-300 leading-relaxed">{service.fullDesc}</p>

          {/* Highlights */}
          {service.highlights && service.highlights.length > 0 && (
            <div className="space-y-2.5">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Incluye</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {service.highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-2 text-gray-300 font-sans text-sm">
                    <CheckCircle size={14} className="text-green-400/70 flex-shrink-0" />
                    {h}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <motion.button
              onClick={handleWhatsApp}
              className={cn(
                'flex-1 flex items-center justify-center gap-2',
                'px-6 py-4 rounded-xl',
                'bg-gradient-to-r from-red-600 to-orange-500',
                'text-white font-bold text-sm uppercase tracking-wider',
                'shadow-[0_0_30px_rgba(230,57,70,0.3)]',
                'hover:shadow-[0_0_40px_rgba(230,57,70,0.45)]',
                'transition-all duration-300'
              )}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Solicitar Servicio
            </motion.button>
            <button
              onClick={onClose}
              className={cn(
                'px-6 py-4 rounded-xl',
                'bg-white/[0.05] border border-white/10',
                'text-white/60 hover:text-white font-semibold text-sm uppercase tracking-wider',
                'transition-all duration-200'
              )}
            >
              Cerrar
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
