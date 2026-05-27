'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Wrench } from 'lucide-react';
import { cn } from '@/lib/utils';
import { services } from '@/data/data';
import ServiceModal from '@/components/ServiceModal';

// ─── ICON MAP ────────────────────────────────────────────────────────────────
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

// ─── ANIMATION VARIANTS ──────────────────────────────────────────────────────
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const cardVariants = {
  hidden:  { opacity: 0, y: 40 },
  visible: {
    opacity: 1, y: 0,
    transition: { type: 'spring', stiffness: 260, damping: 22 },
  },
};

// ─── SERVICE CARD ─────────────────────────────────────────────────────────────
function ServiceCard({ service, index, onClick }) {
  const [hovered, setHovered] = useState(false);
  const num = String(index + 1).padStart(2, '0');

  return (
    <motion.article
      variants={cardVariants}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={() => onClick(service)}
      className={cn(
        'relative group cursor-pointer overflow-hidden',
        'bg-[#0c0c0c] border transition-all duration-400',
        hovered
          ? 'border-red-600/40 shadow-[0_0_60px_rgba(220,38,38,0.15),0_28px_56px_rgba(0,0,0,0.7)]'
          : 'border-[#EDE8E1]/[0.05] shadow-[0_4px_24px_rgba(0,0,0,0.35)]'
      )}
      style={{
        clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))',
        transform: hovered ? 'translateY(-8px) scale(1.01)' : 'translateY(0) scale(1)',
        transition: 'transform 380ms cubic-bezier(0.16,1,0.3,1), box-shadow 380ms ease, border-color 380ms ease',
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick(service); }}
      aria-label={`Ver detalles: ${service.title}`}
    >
      {/* Top glow edge */}
      <div className={cn(
        'absolute top-0 left-0 right-0 h-[1px] transition-opacity duration-350 z-10',
        'bg-gradient-to-r from-transparent via-red-500/60 to-transparent',
        hovered ? 'opacity-100' : 'opacity-0'
      )} />

      {/* Ghost index number */}
      <div
        className="absolute top-8 right-4 leading-none pointer-events-none user-select-none transition-all duration-350 z-0"
        style={{
          fontFamily: 'Rajdhani, sans-serif',
          fontWeight: 700,
          fontSize: '6rem',
          color: 'transparent',
          WebkitTextStroke: hovered ? '1px rgba(230,57,70,0.1)' : '1px rgba(237,232,225,0.035)',
          lineHeight: 1,
        }}
      >
        {num}
      </div>

      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          quality={85}
          loading="lazy"
          className={cn(
            'object-cover object-center transition-transform duration-700',
            hovered ? 'scale-[1.07]' : 'scale-100'
          )}
        />
        <div className="img-overlay" />
        <div className={cn(
          'absolute inset-0 bg-red-600/[0.05] transition-opacity duration-350',
          hovered ? 'opacity-100' : 'opacity-0'
        )} />

        {/* Number badge */}
        <div className={cn(
          'absolute top-3 left-3 px-2 py-1 flex items-center gap-1.5',
          'bg-black/60 backdrop-blur-sm border border-[#EDE8E1]/[0.07]',
          'transition-all duration-300',
          hovered ? 'border-red-500/25' : ''
        )}
          style={{ clipPath: 'polygon(4px 0%, 100% 0%, calc(100% - 4px) 100%, 0% 100%)' }}
        >
          <span
            className={cn('text-[10px] font-bold transition-colors duration-300', hovered ? 'text-red-400' : 'text-[#EDE8E1]/25')}
            style={{ fontFamily: 'Space Mono, monospace' }}
          >
            {num}
          </span>
        </div>
      </div>

      {/* Card body */}
      <div className="p-5 space-y-4 relative z-10">
        {/* Icon + title + area */}
        <div className="flex items-start gap-3">
          <div className={cn(
            'flex-shrink-0 w-10 h-10',
            'bg-gradient-to-br from-red-600/14 to-orange-500/8',
            'border border-red-600/16',
            'flex items-center justify-center',
            'group-hover:from-red-600/24 group-hover:border-red-500/30',
            'transition-all duration-300'
          )}
            style={{ clipPath: 'polygon(4px 0%, 100% 0%, calc(100% - 4px) 100%, 0% 100%)' }}
          >
            <ServiceIcon
              name={service.icon}
              className={cn(
                'w-5 h-5 transition-colors duration-300',
                hovered ? 'text-red-400' : 'text-[#EDE8E1]/45'
              )}
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className={cn(
              'font-heading tracking-tight font-bold text-[1.05rem] leading-tight transition-colors duration-300',
              hovered ? 'text-[#EDE8E1]' : 'text-[#EDE8E1]/82'
            )}>
              {service.title}
            </h3>
            {service.area && (
              <span
                className="inline-block mt-1.5 px-2.5 py-0.5 text-[9px] font-bold uppercase text-red-400/60 border border-red-600/10 bg-red-600/[0.06]"
                style={{
                  fontFamily: 'Space Mono, monospace',
                  letterSpacing: '0.18em',
                  clipPath: 'polygon(3px 0%, 100% 0%, calc(100% - 3px) 100%, 0% 100%)',
                }}
              >
                {service.area}
              </span>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-[#EDE8E1]/40 font-sans text-sm leading-relaxed line-clamp-2">
          {service.shortDesc}
        </p>

        {/* CTA */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            document.getElementById('calendario')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className={cn(
            'w-full flex items-center justify-center gap-2',
            'px-4 py-2.5 text-sm font-semibold uppercase tracking-wider',
            'transition-all duration-300',
            hovered
              ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-[0_0_22px_rgba(230,57,70,0.28)]'
              : 'bg-[#EDE8E1]/[0.03] border border-[#EDE8E1]/[0.07] text-[#EDE8E1]/38 hover:text-[#EDE8E1] hover:border-red-500/35'
          )}
          style={{
            fontFamily: 'Rajdhani, sans-serif',
            clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)',
          }}
        >
          Realizar Cotización
          <ArrowRight size={12} />
        </button>
      </div>

      {/* Bottom glow line */}
      <div className={cn(
        'absolute bottom-0 left-1/4 right-1/4 h-px',
        'bg-gradient-to-r from-transparent via-red-600/45 to-transparent',
        'transition-opacity duration-350',
        hovered ? 'opacity-100' : 'opacity-0'
      )} />
    </motion.article>
  );
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
export default function Services() {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section id="servicios" className="relative py-24 sm:py-32 bg-[#040404] overflow-hidden">

      {/* Background decoration */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[350px] opacity-[0.14] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(220,38,38,0.35) 0%, transparent 65%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Ghost section number */}
      <div
        className="absolute -top-4 left-4 md:left-8 opacity-100 pointer-events-none select-none"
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
        02
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-px bg-gradient-to-r from-red-600 to-orange-500" />
            <span className="section-number">¿Qué hacemos?</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <h2
              className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold tracking-tight leading-[0.9]"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}
            >
              Nuestros{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">
                Servicios
              </span>
            </h2>
            <p className="max-w-xs text-[#EDE8E1]/38 font-sans text-sm leading-relaxed sm:text-right">
              Diagnóstico computarizado, repuestos OEM y técnicos certificados para todas las marcas.
            </p>
          </div>

          {/* Divider */}
          <div className="mt-8 h-px bg-gradient-to-r from-red-600/20 via-red-600/10 to-transparent" />
        </motion.div>

        {/* Service cards grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {services.map((service, i) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={i}
              onClick={setSelectedService}
            />
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-6 pt-10 border-t border-[#EDE8E1]/[0.04]"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="text-[#EDE8E1]/28 text-sm font-sans">
            ¿No encuentras tu problema específico?{' '}
            <span className="text-[#EDE8E1]/45">Usa nuestro simulador inteligente.</span>
          </p>
          <a
            href="#simulador"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('simulador')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className={cn(
              'flex-shrink-0 inline-flex items-center gap-2 px-5 py-2.5',
              'bg-[#EDE8E1]/[0.03] border border-[#EDE8E1]/[0.07]',
              'hover:bg-[#EDE8E1]/[0.06] hover:border-red-500/25',
              'text-[#EDE8E1]/45 hover:text-[#EDE8E1] text-sm font-semibold uppercase tracking-wider',
              'transition-all duration-250'
            )}
            style={{
              fontFamily: 'Rajdhani, sans-serif',
              clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)',
            }}
          >
            Simulador de Diagnóstico
            <ArrowRight size={14} />
          </a>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedService && (
          <ServiceModal
            key="service-modal"
            service={selectedService}
            onClose={() => setSelectedService(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
