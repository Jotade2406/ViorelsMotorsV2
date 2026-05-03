'use client';

// ============================================================================
//  VIORELS MOTORS V2 — components/Services.jsx
//
//  Grid de tarjetas de servicio con:
//    · Animación de entrada escalonada (whileInView + stagger)
//    · Hover: elevación + borde rojo + glow rojo
//    · Clic: abre ServiceModal con datos del servicio
//    · Estado seleccionado con ring rojo
// ============================================================================

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Clock, Shield, Wrench } from 'lucide-react';
import { cn } from '@/lib/utils';
import { services } from '@/data/data';
import ServiceModal from '@/components/ServiceModal';

// ─── ICON MAP inline (SVG paths) ────────────────────────────────────────────
function ServiceIcon({ name, className }) {
  const map = {
    engine: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75v10.5a2.25 2.25 0 002.25 2.25zm.75-12h9v9h-9v-9z" />
      </svg>
    ),
    brake: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="9" strokeLinecap="round" />
        <circle cx="12" cy="12" r="3" />
        <path strokeLinecap="round" d="M12 3v3m0 12v3M3 12h3m12 0h3" />
      </svg>
    ),
    suspension: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
        <circle cx="8"  cy="6"  r="2" fill="currentColor" stroke="none" />
        <circle cx="16" cy="12" r="2" fill="currentColor" stroke="none" />
        <circle cx="8"  cy="18" r="2" fill="currentColor" stroke="none" />
      </svg>
    ),
    electric: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    gearbox: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5M3.75 12h16.5M3.75 12a1.5 1.5 0 113 0m-3 0a1.5 1.5 0 003 0m13.5 0a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 00-3 0M10.5 18h9.75M10.5 18a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 18H7.5" />
      </svg>
    ),
    ac: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
    maintenance: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
      </svg>
    ),
    paint: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
      </svg>
    ),
  };
  return map[name] || <Wrench className={className} />;
}

// ─── VARIANTES DE ANIMACIÓN ──────────────────────────────────────────────────
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden:  { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 280, damping: 24 },
  },
};

const titleVariants = {
  hidden:  { opacity: 0, y: -18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

// ─── COMPONENTE CARD ─────────────────────────────────────────────────────────
function ServiceCard({ service, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      variants={cardVariants}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={() => onClick(service)}
      className={cn(
        'relative group cursor-pointer rounded-2xl overflow-hidden',
        'bg-[#0d0d0d] border',
        'transition-all duration-400',
        hovered
          ? 'border-red-600/50 shadow-[0_0_40px_rgba(220,38,38,0.22),0_20px_40px_rgba(0,0,0,0.6)]'
          : 'border-white/[0.07] shadow-[0_4px_24px_rgba(0,0,0,0.4)]'
      )}
      style={{
        transform: hovered ? 'translateY(-6px) scale(1.015)' : 'translateY(0) scale(1)',
        transition: 'transform 350ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 350ms ease, border-color 350ms ease',
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick(service); }}
      aria-label={`Ver detalles: ${service.title}`}
    >
      {/* Glow top edge al hacer hover */}
      <div
        className={cn(
          'absolute top-0 left-0 right-0 h-[1px]',
          'bg-gradient-to-r from-transparent via-red-500 to-transparent',
          'transition-opacity duration-300',
          hovered ? 'opacity-100' : 'opacity-0'
        )}
        aria-hidden="true"
      />

      {/* Imagen con overlay */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className={cn(
            'w-full h-full object-cover object-center',
            'transition-transform duration-700',
            hovered ? 'scale-110' : 'scale-100'
          )}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-[#0d0d0d]/30 to-transparent" />

        {/* Badge de duración sobre imagen */}
        <div className={cn(
          'absolute top-3 right-3',
          'flex items-center gap-1.5 px-2.5 py-1 rounded-full',
          'bg-black/70 backdrop-blur-sm border border-white/10',
          'text-[0.65rem] font-semibold text-white/70 uppercase tracking-wider'
        )}>
          <Clock size={10} className="text-orange-400" />
          {service.duration}
        </div>
      </div>

      {/* Body de la tarjeta */}
      <div className="p-5 space-y-4">
        {/* Icono + título + area badge */}
        <div className="flex items-start gap-3">
          <div className={cn(
            'flex-shrink-0 w-11 h-11 rounded-xl',
            'bg-gradient-to-br from-red-600/20 to-orange-500/10',
            'border border-red-600/20',
            'flex items-center justify-center',
            'group-hover:from-red-600/30 group-hover:to-orange-500/20',
            'group-hover:border-red-500/40',
            'transition-all duration-300'
          )}>
            <ServiceIcon
              name={service.icon}
              className={cn(
                'w-5 h-5 transition-colors duration-300',
                hovered ? 'text-red-400' : 'text-white/60'
              )}
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className={cn(
              'font-heading tracking-tight font-bold text-lg leading-tight transition-colors duration-300',
              hovered ? 'text-white' : 'text-white/90'
            )}>
              {service.title}
            </h3>
            {service.area && (
              <span className={cn(
                'inline-block mt-1.5 px-2.5 py-0.5 rounded-full',
                'text-[0.6rem] font-semibold uppercase tracking-wider',
                'bg-red-600/10 text-red-400/70 border border-red-600/15'
              )}>
                {service.area}
              </span>
            )}
          </div>
        </div>

        {/* Descripción corta */}
        <p className="text-gray-300 font-sans text-sm leading-relaxed line-clamp-2">
          {service.shortDesc}
        </p>

        {/* Footer de tarjeta: garantía + cotización */}
        <div className="space-y-3 pt-1">
          <div className="flex items-center gap-3 text-white/30">
            <div className="flex items-center gap-1">
              <Shield size={11} />
              <span className="text-[0.6rem] font-medium">{service.warranty}</span>
            </div>
          </div>

          {/* Botón Realizar Cotización */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              document.getElementById('calendario')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className={cn(
              'w-full flex items-center justify-center gap-2',
              'px-4 py-2.5 rounded-xl',
              'text-xs font-bold uppercase tracking-wider',
              'transition-all duration-300',
              hovered
                ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-[0_0_20px_rgba(230,57,70,0.3)]'
                : 'bg-white/[0.05] border border-white/10 text-white/50 hover:text-white'
            )}
          >
            Realizar Cotización
            <ArrowRight size={12} />
          </button>
        </div>
      </div>

      {/* Fondo de glow rojo en la base de la tarjeta al hover */}
      <div
        className={cn(
          'absolute bottom-0 left-1/4 right-1/4 h-px',
          'bg-gradient-to-r from-transparent via-red-600/60 to-transparent',
          'transition-opacity duration-300',
          hovered ? 'opacity-100' : 'opacity-0'
        )}
        aria-hidden="true"
      />
    </motion.article>
  );
}

// ─── COMPONENTE PRINCIPAL ─────────────────────────────────────────────────────
export default function Services() {
  const [selectedService, setSelectedService] = useState(null);

  const handleOpenModal  = (service) => setSelectedService(service);
  const handleCloseModal = ()         => setSelectedService(null);

  return (
    <section
      id="servicios"
      className="relative py-24 sm:py-32 bg-[#050505] overflow-hidden"
    >
      {/* Glow de fondo decorativo */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] opacity-20 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(220,38,38,0.35) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Header de sección ── */}
        <motion.div
          className="text-center mb-16 space-y-4"
          variants={titleVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.p
            className="text-xs font-bold text-red-500 uppercase tracking-[0.3em]"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            ¿Qué hacemos?
          </motion.p>

          <motion.h2
            className="text-4xl sm:text-5xl lg:text-6xl font-heading font-black tracking-tight text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            Nuestros{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">
              Servicios
            </span>
          </motion.h2>

          <motion.p
            className="max-w-xl mx-auto text-gray-300 font-sans text-base sm:text-lg leading-relaxed"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.18 }}
          >
            Diagnóstico computarizado, repuestos OEM y técnicos certificados para
            todas las marcas en Santa Cruz de la Sierra.
          </motion.p>
        </motion.div>

        {/* ── Grid de tarjetas ── */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onClick={handleOpenModal}
            />
          ))}
        </motion.div>

        {/* ── CTA inferior ── */}
        <motion.div
          className="mt-14 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="text-white/40 text-sm mb-4">
            ¿No encuentras tu problema?{' '}
            <span className="text-white/60">Usa nuestro</span>
          </p>
          <a
            href="#simulador"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('simulador')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className={cn(
              'inline-flex items-center gap-2',
              'px-6 py-3 rounded-xl',
              'bg-white/[0.05] border border-white/10',
              'hover:bg-white/[0.09] hover:border-white/20',
              'text-white/70 hover:text-white font-medium text-sm',
              'transition-all duration-200'
            )}
          >
            Simulador de Presupuesto
            <ArrowRight size={14} />
          </a>
        </motion.div>
      </div>

      {/* ── Modal ── */}
      <AnimatePresence>
        {selectedService && (
          <ServiceModal
            key="service-modal"
            service={selectedService}
            onClose={handleCloseModal}
          />
        )}
      </AnimatePresence>
    </section>
  );
}