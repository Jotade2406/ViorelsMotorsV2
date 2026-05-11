'use client';

// ============================================================================
//  VIORELS MOTORS V2 — components/AboutUs.jsx
//
//  Sección "Sobre Nosotros" profesional con:
//    · Descripción de la empresa con valores
//    · Métricas animadas (estilo limpio, sin HUD gaming)
//    · Testimonios de clientes
//    · Marquee de marcas
// ============================================================================

import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Shield, Cpu, BadgeCheck, Star, Quote, MapPin, Car, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import { aboutUs, testimonials, supportedBrands } from '@/data/data';

// ─── ICON MAP ────────────────────────────────────────────────────────────────
const iconMap = {
  shield: Shield,
  cpu: Cpu,
  badge: BadgeCheck,
};

// ─── HOOK: useCountUp ────────────────────────────────────────────────────────
function useCountUp(target, duration = 2000, shouldAnimate = false) {
  const [current, setCurrent] = useState(0);
  const rafRef = useRef(null);
  const startTs = useRef(null);

  useEffect(() => {
    if (!shouldAnimate) return;
    setCurrent(0);
    startTs.current = null;

    const step = (timestamp) => {
      if (!startTs.current) startTs.current = timestamp;
      const elapsed = timestamp - startTs.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(eased * target));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setCurrent(target);
      }
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [shouldAnimate, target, duration]);

  return current;
}

// ─── STAT ITEM ───────────────────────────────────────────────────────────────
function StatItem({ stat, index, shouldAnimate }) {
  const count = useCountUp(stat.value, 1600 + index * 200, shouldAnimate);

  return (
    <motion.div
      className="text-center"
      initial={{ opacity: 0, y: 20 }}
      animate={shouldAnimate ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
    >
      <div className="flex items-baseline justify-center gap-0.5">
        <span className={cn(
          'text-3xl sm:text-4xl lg:text-5xl font-heading font-black tabular-nums leading-none',
          'text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400'
        )}>
          {count.toLocaleString('es-BO')}
        </span>
        {stat.suffix && (
          <span className="text-lg sm:text-xl font-bold text-red-400/60">
            {stat.suffix}
          </span>
        )}
      </div>
      <p className="text-xs font-semibold text-gray-400 mt-2 uppercase tracking-widest">
        {stat.label}
      </p>
    </motion.div>
  );
}

// ─── VALUE CARD ──────────────────────────────────────────────────────────────
function ValueCard({ value, index, shouldAnimate }) {
  const Icon = iconMap[value.icon] || Shield;

  return (
    <motion.div
      className={cn(
        'relative group rounded-2xl p-6 sm:p-7',
        'bg-white/[0.03] border border-white/[0.07]',
        'hover:border-red-600/25',
        'transition-all duration-400'
      )}
      initial={{ opacity: 0, y: 30 }}
      animate={shouldAnimate ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.15 + index * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        y: -4,
        boxShadow: '0 0 40px rgba(220,38,38,0.10), 0 20px 40px rgba(0,0,0,0.4)',
      }}
    >
      {/* Top glow line */}
      <div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        aria-hidden="true"
      />

      <div className={cn(
        'w-12 h-12 rounded-xl mb-5',
        'bg-gradient-to-br from-red-600/15 to-orange-500/10',
        'border border-red-600/20',
        'flex items-center justify-center',
        'group-hover:from-red-600/25 group-hover:border-red-500/30',
        'transition-all duration-300'
      )}>
        <Icon size={22} className="text-red-400/80 group-hover:text-red-400 transition-colors duration-300" />
      </div>

      <h3 className="text-lg font-heading tracking-tight font-bold text-white mb-2">{value.title}</h3>
      <p className="text-sm font-sans text-gray-300 leading-relaxed">{value.description}</p>
    </motion.div>
  );
}

// ─── TESTIMONIAL CARD ────────────────────────────────────────────────────────
function TestimonialCard({ testimonial, index }) {
  return (
    <motion.div
      className={cn(
        'relative rounded-2xl overflow-hidden p-6 sm:p-7',
        'bg-white/[0.03] backdrop-blur-xl',
        'border border-white/5',
        'hover:border-red-500/10',
        'transition-all duration-500 group'
      )}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        type: 'spring',
        stiffness: 260,
        damping: 22,
        delay: index * 0.12,
      }}
      whileHover={{
        y: -6,
        boxShadow: '0 0 50px rgba(220,38,38,0.12), 0 25px 50px rgba(0,0,0,0.5)',
      }}
    >
      {/* Glow superior */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/[0.12] to-transparent"
        aria-hidden="true"
      />

      {/* Glow de fondo al hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(220,38,38,0.08) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      {/* Comillas decorativas */}
      <div className="absolute top-4 right-5 opacity-[0.04] group-hover:opacity-[0.08] transition-opacity duration-500 pointer-events-none" aria-hidden="true">
        <Quote size={64} />
      </div>

      <div className="relative space-y-5">
        {/* Estrellas */}
        <div className="flex items-center gap-1">
          {Array.from({ length: testimonial.rating }, (_, i) => (
            <Star
              key={i}
              size={16}
              className="text-[#FFB800] fill-[#FFB800]"
              style={{ filter: 'drop-shadow(0 0 4px rgba(255,184,0,0.4))' }}
            />
          ))}
          <span className="ml-2 text-xs font-semibold text-[#FFB800]/70">
            {testimonial.rating}.0
          </span>
        </div>

        {/* Texto */}
        <p className="text-gray-300 font-sans text-sm sm:text-base leading-relaxed italic">
          &ldquo;{testimonial.text}&rdquo;
        </p>

        {/* Línea divisoria */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

        {/* Info del cliente */}
        <div className="flex items-center gap-4">
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <img
              src={testimonial.avatar}
              alt={testimonial.name}
              className={cn(
                'w-12 h-12 rounded-full object-cover',
                'border-2 border-white/10',
                'group-hover:border-red-500/40',
                'transition-colors duration-300'
              )}
              loading="lazy"
            />
          </div>

          <div className="flex-1 min-w-0">
            <p className="font-heading tracking-tight font-semibold text-white text-sm leading-tight">
              {testimonial.name}
            </p>
            <p className="text-gray-400 font-sans text-xs mt-0.5">
              {testimonial.role}
            </p>
            <div className="flex items-center gap-3 mt-1.5 flex-wrap">
              <div className="flex items-center gap-1 text-white/30">
                <Car size={10} />
                <span className="text-[0.65rem]">{testimonial.vehicle}</span>
              </div>
              <div className="flex items-center gap-1 text-white/30">
                <MapPin size={10} />
                <span className="text-[0.65rem]">{testimonial.location}</span>
              </div>
            </div>
          </div>

          {/* Badge del servicio */}
          <div className={cn(
            'hidden sm:flex items-center gap-1.5',
            'px-2.5 py-1 rounded-full',
            'bg-gradient-to-r from-red-600/15 to-orange-500/10',
            'border border-red-600/20',
            'text-[0.6rem] font-semibold text-red-400/80 uppercase tracking-wider'
          )}>
            {testimonial.service}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── COMPONENTE PRINCIPAL ─────────────────────────────────────────────────────
export default function AboutUs() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  
  const carouselRef = useRef(null);
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0);

  const scrollPrev = () => {
    if (carouselRef.current) {
      const cardWidth = carouselRef.current.children[0].offsetWidth;
      const gap = parseInt(window.getComputedStyle(carouselRef.current).gap) || 0;
      carouselRef.current.scrollBy({ left: -(cardWidth + gap), behavior: 'smooth' });
    }
  };

  const scrollNext = () => {
    if (carouselRef.current) {
      const cardWidth = carouselRef.current.children[0].offsetWidth;
      const gap = parseInt(window.getComputedStyle(carouselRef.current).gap) || 0;
      carouselRef.current.scrollBy({ left: (cardWidth + gap), behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    if (carouselRef.current) {
      const scrollLeft = carouselRef.current.scrollLeft;
      const cardWidth = carouselRef.current.children[0].offsetWidth;
      const gap = parseInt(window.getComputedStyle(carouselRef.current).gap) || 0;
      const newIndex = Math.round(scrollLeft / (cardWidth + gap));
      setMobileActiveIndex(newIndex);
    }
  };

  // Double the brands list for seamless marquee loop
  const doubledBrands = [...supportedBrands, ...supportedBrands];

  return (
    <section
      id="nosotros"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#050505] overflow-hidden"
    >
      {/* Subtle background glow */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] opacity-[0.06] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(220,38,38,0.5) 0%, transparent 60%)',
          filter: 'blur(80px)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Header ── */}
        <motion.div
          className="text-center mb-16 space-y-4"
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-bold text-red-500 uppercase tracking-[0.3em]">
            Conócenos
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-black tracking-tight text-white">
            {aboutUs.title.split(' ')[0]}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">
              {aboutUs.title.split(' ').slice(1).join(' ')}
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-gray-300 font-sans text-base sm:text-lg leading-relaxed">
            {aboutUs.subtitle}
          </p>
        </motion.div>

        {/* ── Description + Values ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-16 mb-20">
          {/* Left: Description */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-gray-300 font-sans text-base sm:text-lg leading-relaxed">
              {aboutUs.description}
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-white/[0.06]">
              {aboutUs.stats.map((stat, i) => (
                <StatItem key={stat.label} stat={stat} index={i} shouldAnimate={isInView} />
              ))}
            </div>
          </motion.div>

          {/* Right: Values cards */}
          <div className="space-y-4">
            {aboutUs.values.map((value, i) => (
              <ValueCard key={value.title} value={value} index={i} shouldAnimate={isInView} />
            ))}
          </div>
        </div>

        {/* ── Separador ── */}
        <div className="mb-20">
          <div className="h-px bg-gradient-to-r from-transparent via-red-600/20 to-transparent" />
        </div>

        {/* ── Testimonios Header ── */}
        <motion.div
          className="text-center mb-14 space-y-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-bold text-red-500 uppercase tracking-[0.3em]">
            Opiniones verificadas
          </p>
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black tracking-tight text-white">
            Lo que dicen{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">
              nuestros clientes
            </span>
          </h3>
          <p className="max-w-lg mx-auto text-gray-300 font-sans text-base leading-relaxed">
            La confianza de nuestros clientes es nuestro mejor respaldo.
          </p>
        </motion.div>

        {/* ── Testimonios Carrusel (Desktop & Mobile) ── */}
        <div className="relative group">
          {/* Controls Desktop */}
          <div className="hidden md:block">
            <button onClick={scrollPrev} className="absolute -left-12 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/[0.03] hover:bg-white/10 rounded-full flex items-center justify-center border border-white/10 transition-colors z-20 text-white/50 hover:text-white" aria-label="Anterior">
              &lt;
            </button>
            <button onClick={scrollNext} className="absolute -right-12 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/[0.03] hover:bg-white/10 rounded-full flex items-center justify-center border border-white/10 transition-colors z-20 text-white/50 hover:text-white" aria-label="Siguiente">
              &gt;
            </button>
          </div>

          <div
            ref={carouselRef}
            onScroll={handleScroll}
            className="flex gap-4 md:gap-5 lg:gap-6 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 md:mx-0 md:px-0"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch',
              scrollBehavior: 'smooth'
            }}
          >
            <style jsx>{`div::-webkit-scrollbar { display: none; }`}</style>
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[85vw] max-w-[340px] md:w-[calc(33.333%-0.84rem)] lg:w-[calc(33.333%-1rem)] snap-center md:snap-start"
              >
                <TestimonialCard testimonial={testimonial} index={index} />
              </div>
            ))}
          </div>

          {/* Mobile Dots */}
          <div className="flex md:hidden items-center justify-center gap-1.5 mt-4">
            {testimonials.map((_, i) => (
              <div
                key={i}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-300',
                  i === mobileActiveIndex 
                    ? 'w-4 bg-gradient-to-r from-red-500 to-orange-400' 
                    : 'w-1.5 bg-white/20'
                )}
              />
            ))}
          </div>
        </div>

        {/* ── Marcas que atendemos ── */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <p className="text-center text-xs font-semibold text-white/20 uppercase tracking-[0.3em] mb-6">
            Marcas que atendemos
          </p>

          <div className="relative overflow-hidden">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-r from-[#050505] to-transparent pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-l from-[#050505] to-transparent pointer-events-none" />

            <motion.div
              className="flex gap-8 items-center"
              animate={{ x: [0, -1200] }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            >
              {doubledBrands.map((brand, i) => (
                <span
                  key={`brand-${i}`}
                  className="whitespace-nowrap text-sm font-semibold text-white/20 hover:text-white/50 transition-colors duration-200 px-2"
                >
                  {brand}
                </span>
              ))}
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
