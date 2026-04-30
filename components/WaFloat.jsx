'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { businessInfo } from '@/data/data';

export default function WaFloat() {
  const [showTooltip, setShowTooltip] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!dismissed) setShowTooltip(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, [dismissed]);

  useEffect(() => {
    if (showTooltip) {
      const hideTimer = setTimeout(() => setShowTooltip(false), 8000);
      return () => clearTimeout(hideTimer);
    }
  }, [showTooltip]);

  const handleDismiss = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowTooltip(false);
    setDismissed(true);
  };

  const waUrl = `https://wa.me/${businessInfo.whatsapp}?text=${encodeURIComponent('¡Hola! Me gustaría obtener información sobre sus servicios.')}`;

  return (
    <div className="fixed bottom-6 right-6 z-[900] flex flex-col items-end gap-3">
      {/* Tooltip / mensaje */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            className={cn(
              'relative max-w-[260px] rounded-2xl p-4 pr-8',
              'bg-[#0d0d0d]/95 backdrop-blur-xl',
              'border border-white/[0.08]',
              'shadow-[0_8px_40px_rgba(0,0,0,0.6),0_0_20px_rgba(29,185,84,0.15)]'
            )}
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/30 to-transparent" />
            <button
              onClick={handleDismiss}
              className="absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center text-white/30 hover:text-white/60 transition-colors"
              aria-label="Cerrar"
            >
              <X size={12} />
            </button>
            <p className="text-white/80 text-sm leading-relaxed">
              👋 ¿Necesitas ayuda con tu vehículo?{' '}
              <span className="text-green-400 font-semibold">Escríbenos</span> y te atendemos al instante.
            </p>
            {/* Flecha */}
            <div className="absolute -bottom-2 right-8 w-4 h-4 rotate-45 bg-[#0d0d0d]/95 border-r border-b border-white/[0.08]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Botón flotante */}
      <motion.a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          'relative flex items-center gap-3',
          'rounded-full',
          'bg-gradient-to-r from-[#25d366] to-[#128c3c]',
          'pl-4 pr-5 py-3.5',
          'shadow-[0_8px_32px_rgba(0,0,0,0.4),0_0_28px_rgba(29,185,84,0.25)]',
          'hover:shadow-[0_8px_32px_rgba(0,0,0,0.4),0_0_40px_rgba(29,185,84,0.35)]',
          'transition-all duration-300',
          'group'
        )}
        initial={{ opacity: 0, scale: 0, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 1.5 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Contactar por WhatsApp"
      >
        {/* Pulso animado */}
        <motion.div
          className="absolute inset-0 rounded-full bg-green-500/30"
          animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        />

        <div className="relative flex items-center gap-2.5">
          <MessageCircle size={20} className="text-white" fill="white" />
          <span className="text-white font-bold text-sm tracking-wide hidden sm:inline">
            WhatsApp
          </span>
        </div>

        {/* Indicador de online */}
        <div className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-green-400 border-2 border-[#030303]">
          <motion.div
            className="absolute inset-0 rounded-full bg-green-400"
            animate={{ scale: [1, 1.6, 1], opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.a>
    </div>
  );
}