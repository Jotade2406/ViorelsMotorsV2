'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Shield, Cpu, BadgeCheck, Star, Quote, MapPin, Car } from 'lucide-react';
import { cn } from '@/lib/utils';
import { aboutUs, testimonials, supportedBrands } from '@/data/data';

const iconMap = { shield: Shield, cpu: Cpu, badge: BadgeCheck };

// ─── COUNT-UP HOOK ────────────────────────────────────────────────────────────
function useCountUp(target, duration = 1800, shouldAnimate = false) {
  const [current, setCurrent] = useState(0);
  const rafRef   = useRef(null);
  const startTs  = useRef(null);

  useEffect(() => {
    if (!shouldAnimate) return;
    setCurrent(0);
    startTs.current = null;

    const step = (ts) => {
      if (!startTs.current) startTs.current = ts;
      const p = Math.min((ts - startTs.current) / duration, 1);
      const e = 1 - Math.pow(1 - p, 3);
      setCurrent(Math.round(e * target));
      if (p < 1) rafRef.current = requestAnimationFrame(step);
      else setCurrent(target);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [shouldAnimate, target, duration]);

  return current;
}

// ─── BENTO STAT CARD ─────────────────────────────────────────────────────────
function BentoStat({ stat, index, shouldAnimate }) {
  const count = useCountUp(stat.value, 1600 + index * 150, shouldAnimate);

  return (
    <motion.div
      className="bento-stat relative group"
      initial={{ opacity: 0, y: 24 }}
      animate={shouldAnimate ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.1 + index * 0.1, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Ambient glow on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(230,57,70,0.05) 0%, transparent 60%)' }}
      />

      {/* Corner accents */}
      <div className="corner-bracket corner-bracket-tl opacity-0 group-hover:opacity-100 transition-opacity duration-350" />
      <div className="corner-bracket corner-bracket-br opacity-0 group-hover:opacity-100 transition-opacity duration-350" />

      <div className="flex items-baseline gap-1 mb-2 relative">
        <span className="stat-value text-4xl sm:text-5xl tabular-nums">
          {count.toLocaleString('es-BO')}
        </span>
        {stat.suffix && (
          <span className="text-xl font-bold text-red-400/45 group-hover:text-red-400/65 transition-colors">{stat.suffix}</span>
        )}
      </div>
      <p
        className="text-[10px] font-semibold text-[#EDE8E1]/25 uppercase"
        style={{ fontFamily: 'Space Mono, monospace', letterSpacing: '0.22em' }}
      >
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
      className="relative group rounded-2xl p-6 bg-[#EDE8E1]/[0.02] border border-[#EDE8E1]/[0.055] hover:border-red-600/20 transition-all duration-350"
      initial={{ opacity: 0, y: 28 }}
      animate={shouldAnimate ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.12 + index * 0.1, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4, boxShadow: '0 0 40px rgba(220,38,38,0.07), 0 20px 40px rgba(0,0,0,0.45)' }}
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#EDE8E1]/[0.06] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

      <div
        className="w-11 h-11 mb-4 bg-gradient-to-br from-red-600/13 to-orange-500/7 border border-red-600/16 flex items-center justify-center group-hover:from-red-600/22 group-hover:border-red-500/25 transition-all duration-300"
        style={{ clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)' }}
      >
        <Icon size={20} className="text-red-400/70 group-hover:text-red-400 transition-colors duration-300" />
      </div>

      <h3 className="text-base font-heading tracking-tight font-bold text-[#EDE8E1] mb-2">{value.title}</h3>
      <p className="text-sm font-sans text-[#EDE8E1]/38 leading-relaxed">{value.description}</p>
    </motion.div>
  );
}

// ─── TESTIMONIAL CARD ────────────────────────────────────────────────────────
function TestimonialCard({ testimonial, index }) {
  return (
    <motion.div
      className="relative overflow-hidden p-6 bg-[#EDE8E1]/[0.02] backdrop-blur-xl border border-[#EDE8E1]/[0.05] hover:border-red-500/10 transition-all duration-450 group flex-shrink-0"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ type: 'spring', stiffness: 250, damping: 22, delay: index * 0.1 }}
      whileHover={{ y: -6, boxShadow: '0 0 50px rgba(220,38,38,0.09), 0 28px 50px rgba(0,0,0,0.55)' }}
      style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)' }}
    >
      {/* Top highlight */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#EDE8E1]/[0.08] to-transparent" />

      {/* Background hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-600 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(220,38,38,0.06) 0%, transparent 55%)' }}
      />

      {/* Quote decoration */}
      <div className="absolute top-4 right-5 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity duration-400 pointer-events-none">
        <Quote size={60} />
      </div>

      <div className="relative space-y-4">
        {/* Stars */}
        <div className="flex items-center gap-1">
          {Array.from({ length: testimonial.rating }, (_, i) => (
            <Star key={i} size={13} className="text-[#FFB800] fill-[#FFB800]"
              style={{ filter: 'drop-shadow(0 0 4px rgba(255,184,0,0.4))' }} />
          ))}
          <span className="ml-2 text-[10px] font-semibold text-[#FFB800]/55"
            style={{ fontFamily: 'Space Mono, monospace' }}
          >{testimonial.rating}.0</span>
        </div>

        {/* Text */}
        <p className="text-[#EDE8E1]/50 font-sans text-sm leading-relaxed italic">
          &ldquo;{testimonial.text}&rdquo;
        </p>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#EDE8E1]/[0.06] to-transparent" />

        {/* Client info */}
        <div className="flex items-center gap-3">
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            className="w-11 h-11 rounded-full object-cover border-2 border-[#EDE8E1]/6 group-hover:border-red-500/30 transition-colors duration-300 flex-shrink-0"
            loading="lazy"
          />
          <div className="flex-1 min-w-0">
            <p className="font-heading tracking-tight font-semibold text-[#EDE8E1] text-sm leading-tight">{testimonial.name}</p>
            <p className="text-[#EDE8E1]/32 font-sans text-xs mt-0.5">{testimonial.role}</p>
            <div className="flex items-center gap-3 mt-1 flex-wrap">
              <div className="flex items-center gap-1 text-[#EDE8E1]/22">
                <Car size={9} /><span className="text-[0.62rem]">{testimonial.vehicle}</span>
              </div>
              <div className="flex items-center gap-1 text-[#EDE8E1]/22">
                <MapPin size={9} /><span className="text-[0.62rem]">{testimonial.location}</span>
              </div>
            </div>
          </div>
          <div
            className="hidden sm:flex items-center px-2.5 py-1 text-[0.55rem] font-bold text-red-400/70 uppercase whitespace-nowrap border border-red-600/15 bg-red-600/[0.08]"
            style={{
              fontFamily: 'Space Mono, monospace',
              letterSpacing: '0.12em',
              clipPath: 'polygon(4px 0%, 100% 0%, calc(100% - 4px) 100%, 0% 100%)',
            }}
          >
            {testimonial.service}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
export default function AboutUs() {
  const sectionRef  = useRef(null);
  const isInView    = useInView(sectionRef, { once: true, margin: '-100px' });
  const carouselRef = useRef(null);
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0);
  const doubledBrands = [...supportedBrands, ...supportedBrands];

  const scrollPrev = () => {
    if (!carouselRef.current) return;
    const w = carouselRef.current.children[0].offsetWidth;
    const g = parseInt(window.getComputedStyle(carouselRef.current).gap) || 0;
    carouselRef.current.scrollBy({ left: -(w + g), behavior: 'smooth' });
  };

  const scrollNext = () => {
    if (!carouselRef.current) return;
    const w = carouselRef.current.children[0].offsetWidth;
    const g = parseInt(window.getComputedStyle(carouselRef.current).gap) || 0;
    carouselRef.current.scrollBy({ left: w + g, behavior: 'smooth' });
  };

  const handleScroll = () => {
    if (!carouselRef.current) return;
    const w = carouselRef.current.children[0].offsetWidth;
    const g = parseInt(window.getComputedStyle(carouselRef.current).gap) || 0;
    setMobileActiveIndex(Math.round(carouselRef.current.scrollLeft / (w + g)));
  };

  return (
    <section id="nosotros" ref={sectionRef} className="relative py-24 sm:py-32 bg-[#050505] overflow-hidden">

      {/* Background glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[600px] opacity-[0.05] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(220,38,38,0.5) 0%, transparent 60%)', filter: 'blur(90px)' }}
      />

      {/* Ghost section number */}
      <div
        className="absolute -top-4 right-4 md:right-8 opacity-100 pointer-events-none select-none"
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
        03
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section header ── */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: -18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-px bg-gradient-to-r from-red-600 to-orange-500" />
            <span className="section-number">Conócenos</span>
          </div>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold tracking-tight leading-[0.9]"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            {aboutUs.title.split(' ')[0]}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">
              {aboutUs.title.split(' ').slice(1).join(' ')}
            </span>
          </h2>
          <p className="mt-4 max-w-2xl text-[#EDE8E1]/38 font-sans text-base sm:text-lg leading-relaxed">
            {aboutUs.subtitle}
          </p>
          <div className="mt-8 h-px bg-gradient-to-r from-red-600/20 via-red-600/10 to-transparent" />
        </motion.div>

        {/* ── Description + Values ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 mb-20">

          {/* Left: description + bento stats */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -28 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            <p className="text-[#EDE8E1]/48 font-sans text-base sm:text-lg leading-relaxed">
              {aboutUs.description}
            </p>

            <div className="grid grid-cols-2 gap-4">
              {aboutUs.stats.map((stat, i) => (
                <BentoStat key={stat.label} stat={stat} index={i} shouldAnimate={isInView} />
              ))}
            </div>
          </motion.div>

          {/* Right: value cards */}
          <div className="space-y-4">
            {aboutUs.values.map((value, i) => (
              <ValueCard key={value.title} value={value} index={i} shouldAnimate={isInView} />
            ))}
          </div>
        </div>

        {/* ── Separator ── */}
        <div className="mb-20">
          <div className="divider-premium" />
        </div>

        {/* ── Testimonials header ── */}
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-px bg-gradient-to-r from-red-600 to-orange-500" />
            <span className="section-number">Opiniones verificadas</span>
          </div>
          <h3
            className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold tracking-tight leading-[0.9]"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            Lo que dicen{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">
              nuestros clientes
            </span>
          </h3>
          <p className="mt-4 max-w-lg text-[#EDE8E1]/38 font-sans text-base leading-relaxed">
            La confianza de nuestros clientes es nuestro mejor respaldo.
          </p>
        </motion.div>

        {/* ── Testimonials carousel ── */}
        <div className="relative group">
          <div className="hidden md:block">
            <button
              onClick={scrollPrev}
              className="absolute -left-12 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#EDE8E1]/[0.03] hover:bg-[#EDE8E1]/7 rounded-full flex items-center justify-center border border-[#EDE8E1]/7 hover:border-red-500/22 transition-all z-20 text-[#EDE8E1]/38 hover:text-[#EDE8E1]"
              aria-label="Anterior"
            >&lt;</button>
            <button
              onClick={scrollNext}
              className="absolute -right-12 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#EDE8E1]/[0.03] hover:bg-[#EDE8E1]/7 rounded-full flex items-center justify-center border border-[#EDE8E1]/7 hover:border-red-500/22 transition-all z-20 text-[#EDE8E1]/38 hover:text-[#EDE8E1]"
              aria-label="Siguiente"
            >&gt;</button>
          </div>

          <div
            ref={carouselRef}
            onScroll={handleScroll}
            className="flex gap-4 md:gap-5 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 md:mx-0 md:px-0"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
          >
            <style jsx>{`div::-webkit-scrollbar { display: none; }`}</style>
            {testimonials.map((t, i) => (
              <div key={i} className="flex-shrink-0 w-[85vw] max-w-[340px] md:w-[calc(33.333%-0.84rem)] lg:w-[calc(33.333%-1rem)] snap-center md:snap-start">
                <TestimonialCard testimonial={t} index={i} />
              </div>
            ))}
          </div>

          {/* Mobile dots */}
          <div className="flex md:hidden items-center justify-center gap-1.5 mt-4">
            {testimonials.map((_, i) => (
              <div key={i} className={cn(
                'h-1 rounded-full transition-all duration-300',
                i === mobileActiveIndex ? 'w-5 bg-gradient-to-r from-red-500 to-orange-400' : 'w-1.5 bg-[#EDE8E1]/12'
              )} />
            ))}
          </div>
        </div>

        {/* ── Brand marquee ── */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <p
            className="text-center text-[#EDE8E1]/15 uppercase mb-6"
            style={{ fontFamily: 'Space Mono, monospace', fontSize: '9px', letterSpacing: '0.4em' }}
          >
            Marcas que atendemos
          </p>

          <div className="relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-[#050505] to-transparent pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-[#050505] to-transparent pointer-events-none" />

            <motion.div
              className="flex gap-10 items-center"
              animate={{ x: [0, -1300] }}
              transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
            >
              {doubledBrands.map((brand, i) => (
                <span
                  key={`brand-${i}`}
                  className="whitespace-nowrap font-bold text-[#EDE8E1]/13 hover:text-[#EDE8E1]/40 transition-colors duration-300 px-1 cursor-default"
                  style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: '13px', letterSpacing: '0.06em' }}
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
