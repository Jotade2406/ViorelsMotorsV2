'use client';

// ============================================================================
//  VIORELS MOTORS V2 — components/Calendar.jsx
//
//  Sección simplificada "Agenda tu Cita" que redirige a WhatsApp
//  para confirmar fecha y hora disponible directamente.
// ============================================================================

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CalendarDays, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { businessInfo } from '@/data/data';

export default function Calendar() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const handleConsultarFechas = () => {
    const mensaje = `Hola Viorels Motors! 👋

Me gustaría agendar una cita en el taller.

📅 Horario de atención:
   Lunes-Viernes: 08:00-12:00 | 14:30-18:30
   Sábado: 08:30-12:30
   Domingo: Cerrado

⏰ ¿Qué fechas y horarios tienen disponibles?

Quedo atento/a a su respuesta. ¡Gracias!`;

    window.open(
      `https://wa.me/${businessInfo.whatsapp}?text=${encodeURIComponent(mensaje)}`,
      '_blank'
    );
  };

  return (
    <section
      id="calendario"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#050505] overflow-hidden"
    >
      {/* Glow de fondo decorativo */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] opacity-10 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(220,38,38,0.25) 0%, transparent 60%)',
          filter: 'blur(80px)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-14 space-y-4"
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-bold text-red-500 uppercase tracking-[0.3em]">
            Reserva tu espacio
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white tracking-tight">
            Agenda tu{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">
              Cita
            </span>
          </h2>
          <p className="max-w-lg mx-auto text-white/50 text-base sm:text-lg leading-relaxed">
            Nuestro equipo te confirmará fecha y hora disponible directamente
            por WhatsApp.
          </p>
        </motion.div>

        {/* Card principal */}
        <motion.div
          className={cn(
            'relative rounded-2xl overflow-hidden',
            'bg-white/[0.02] backdrop-blur-xl',
            'border border-white/[0.08]',
            'p-8 sm:p-12'
          )}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {/* Glow top edge */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at 50% 0%, rgba(220,38,38,0.04) 0%, transparent 50%)',
            }}
            aria-hidden="true"
          />

          <div className="relative flex flex-col items-center text-center space-y-6">
            {/* Ícono */}
            <motion.div
              className={cn(
                'w-16 h-16 rounded-2xl',
                'bg-gradient-to-br from-red-600/20 to-orange-500/10',
                'border border-red-600/20',
                'flex items-center justify-center'
              )}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={
                isInView
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.8 }
              }
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              <CalendarDays size={28} className="text-red-400" />
            </motion.div>

            {/* Texto principal */}
            <motion.div
              className="space-y-2"
              initial={{ opacity: 0, y: 10 }}
              animate={
                isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
              }
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h3 className="text-xl sm:text-2xl font-black text-white">
                ¿Cuándo quieres traer tu vehículo?
              </h3>
              <div className="text-gray-300 font-mono text-sm mt-2">
                <p>Lun-Vie: 08:00-12:00 | 14:30-18:30</p>
                <p>Sábado: 08:30-12:30</p>
                <p>Domingo: Cerrado</p>
              </div>
            </motion.div>

            {/* Botón CTA */}
            <motion.button
              onClick={handleConsultarFechas}
              className={cn(
                'w-full sm:w-auto flex items-center justify-center gap-2.5',
                'px-8 py-4 rounded-xl',
                'bg-gradient-to-r from-green-600 to-green-500',
                'hover:from-green-500 hover:to-green-400',
                'text-white font-bold text-sm uppercase tracking-wider',
                'shadow-[0_0_30px_rgba(34,197,94,0.25)]',
                'hover:shadow-[0_0_40px_rgba(34,197,94,0.35)]',
                'transition-all duration-300'
              )}
              initial={{ opacity: 0, y: 12 }}
              animate={
                isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }
              }
              transition={{ duration: 0.5, delay: 0.5 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Consultar Fechas y Horas Disponibles
              <ArrowRight size={16} />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}