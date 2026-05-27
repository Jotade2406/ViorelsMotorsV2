'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CalendarDays, ArrowRight, Clock, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { businessInfo } from '@/data/data';

const SCHEDULE = [
  { day: 'Lunes — Viernes', hours: '08:00 – 12:00  |  14:30 – 18:30', open: true },
  { day: 'Sábado',          hours: '08:30 – 12:30', open: true },
  { day: 'Domingo',         hours: 'Cerrado', open: false },
];

const BENEFITS = [
  'Confirmación inmediata por WhatsApp',
  'Técnico certificado asignado',
  'Sin costo de diagnóstico inicial',
];

export default function Calendar() {
  const sectionRef = useRef(null);
  const isInView   = useInView(sectionRef, { once: true, margin: '-100px' });

  const handleConsultarFechas = () => {
    const mensaje = `Hola Viorels Motors! 👋

Me gustaría agendar una cita en el taller.

📅 Horario de atención:
   Lunes-Viernes: 08:00-12:00 | 14:30-18:30
   Sábado: 08:30-12:30
   Domingo: Cerrado

⏰ ¿Qué fechas y horarios tienen disponibles?

Quedo atento/a a su respuesta. ¡Gracias!`;

    window.open(`https://wa.me/${businessInfo.whatsapp}?text=${encodeURIComponent(mensaje)}`, '_blank');
  };

  return (
    <section id="calendario" ref={sectionRef} className="relative py-24 sm:py-32 bg-[#040404] overflow-hidden">

      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] opacity-[0.07] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(220,38,38,0.25) 0%, transparent 58%)', filter: 'blur(90px)' }}
      />
      <div className="scan-line" />

      {/* Ghost section number */}
      <div
        className="absolute -top-4 left-4 md:left-8 pointer-events-none select-none"
        style={{
          fontFamily: 'Rajdhani, sans-serif',
          fontWeight: 700,
          fontSize: 'clamp(120px, 18vw, 220px)',
          lineHeight: 0.85,
          color: 'transparent',
          WebkitTextStroke: '1px rgba(237,232,225,0.03)',
          letterSpacing: '-0.04em',
        }}
      >
        04
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: -18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-px bg-gradient-to-r from-red-600 to-orange-500" />
            <span className="section-number">Reserva tu espacio</span>
          </div>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold tracking-tight leading-[0.9]"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            Agenda tu{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">
              Cita
            </span>
          </h2>
          <p className="mt-4 max-w-lg text-[#EDE8E1]/38 text-base sm:text-lg leading-relaxed">
            Nuestro equipo te confirmará fecha y hora disponible directamente por WhatsApp.
          </p>
          <div className="mt-8 h-px bg-gradient-to-r from-red-600/20 via-red-600/10 to-transparent" />
        </motion.div>

        {/* Main card */}
        <motion.div
          className="relative overflow-hidden bg-[#EDE8E1]/[0.018] border border-[#EDE8E1]/[0.065] backdrop-blur-xl"
          style={{ clipPath: 'polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))' }}
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.18 }}
        >
          {/* Top glow line */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/35 to-transparent" />
          {/* Inner ambient */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(220,38,38,0.035) 0%, transparent 50%)' }}
          />

          {/* Corner brackets */}
          <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-red-600/30" />
          <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-red-600/30" />

          <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] divide-y lg:divide-y-0 lg:divide-x divide-[#EDE8E1]/[0.045]">

            {/* Left — Schedule */}
            <div className="p-8 sm:p-10 space-y-6">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 bg-gradient-to-br from-red-600/16 to-orange-500/9 border border-red-600/16 flex items-center justify-center flex-shrink-0"
                  style={{ clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)' }}
                >
                  <Clock size={18} className="text-red-400" />
                </div>
                <div>
                  <h3
                    className="text-lg font-heading font-bold text-[#EDE8E1] tracking-tight"
                    style={{ fontFamily: 'Rajdhani, sans-serif' }}
                  >Horarios de Atención</h3>
                  <p
                    className="text-[10px] text-[#EDE8E1]/25 uppercase tracking-wider"
                    style={{ fontFamily: 'Space Mono, monospace' }}
                  >Santa Cruz, Bolivia</p>
                </div>
              </div>

              <div className="space-y-3">
                {SCHEDULE.map((s, i) => (
                  <motion.div
                    key={s.day}
                    className={cn(
                      'flex items-center justify-between p-3.5 border transition-colors duration-200',
                      s.open
                        ? 'bg-[#EDE8E1]/[0.02] border-[#EDE8E1]/[0.055] hover:border-red-600/20'
                        : 'bg-transparent border-[#EDE8E1]/[0.025] opacity-35'
                    )}
                    style={{ clipPath: s.open ? 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)' : 'none' }}
                    initial={{ opacity: 0, x: -16 }}
                    animate={isInView ? { opacity: s.open ? 1 : 0.35, x: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.08, duration: 0.45 }}
                  >
                    <div>
                      <p
                        className="text-sm font-semibold text-[#EDE8E1] tracking-tight"
                        style={{ fontFamily: 'Rajdhani, sans-serif' }}
                      >{s.day}</p>
                      <p
                        className={cn('text-xs mt-0.5', s.open ? 'text-[#EDE8E1]/42' : 'text-[#EDE8E1]/22')}
                        style={{ fontFamily: 'Space Mono, monospace' }}
                      >{s.hours}</p>
                    </div>
                    <div className={cn(
                      'w-2 h-2 rounded-full flex-shrink-0',
                      s.open ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-[#EDE8E1]/10'
                    )} />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right — CTA */}
            <div className="p-8 sm:p-10 flex flex-col justify-center items-center text-center space-y-6">

              {/* Calendar icon */}
              <motion.div
                className="w-16 h-16 bg-gradient-to-br from-red-600/16 to-orange-500/9 border border-red-600/16 flex items-center justify-center"
                style={{ clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)' }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.35, duration: 0.5 }}
              >
                <CalendarDays size={28} className="text-red-400" />
              </motion.div>

              <motion.div
                className="space-y-2"
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.42, duration: 0.5 }}
              >
                <h3
                  className="text-xl sm:text-2xl font-heading font-bold text-[#EDE8E1] tracking-tight"
                  style={{ fontFamily: 'Rajdhani, sans-serif' }}
                >
                  ¿Cuándo quieres traer tu vehículo?
                </h3>
                <p className="text-[#EDE8E1]/38 text-sm leading-relaxed max-w-xs mx-auto">
                  Escríbenos y confirmamos tu espacio al instante.
                </p>
              </motion.div>

              {/* Benefits list */}
              <motion.ul
                className="space-y-2 w-full text-left"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.5 }}
              >
                {BENEFITS.map((b) => (
                  <li key={b} className="flex items-center gap-2.5 text-[#EDE8E1]/42 text-sm">
                    <CheckCircle2 size={14} className="text-green-400/65 flex-shrink-0" />
                    {b}
                  </li>
                ))}
              </motion.ul>

              {/* CTA button */}
              <motion.button
                onClick={handleConsultarFechas}
                className={cn(
                  'w-full flex items-center justify-center gap-2.5 px-8 py-4 relative overflow-hidden',
                  'bg-gradient-to-r from-green-700 to-green-600 hover:from-green-600 hover:to-green-500',
                  'text-white font-bold uppercase tracking-wider',
                  'shadow-[0_0_28px_rgba(34,197,94,0.18)] hover:shadow-[0_0_40px_rgba(34,197,94,0.28)]',
                  'transition-all duration-300'
                )}
                style={{
                  fontFamily: 'Rajdhani, sans-serif',
                  fontSize: '13px',
                  letterSpacing: '3px',
                  clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)',
                }}
                initial={{ opacity: 0, y: 12 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.55, duration: 0.5 }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="shimmer-overlay" />
                <span className="relative z-10 flex items-center gap-2.5">
                  Consultar Fechas Disponibles
                  <ArrowRight size={15} />
                </span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
