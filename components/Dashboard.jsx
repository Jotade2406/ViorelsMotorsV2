'use client';

// ============================================================================
//  VIORELS MOTORS V2 — components/Dashboard.jsx
//
//  Panel HUD estilo nave espacial con:
//    · Contadores animados desde 0 al entrar en viewport (Framer Motion)
//    · Anillos SVG dinámicos tipo gauge/radar con gradiente rojo-naranja
//    · Grid de 2 columnas en desktop, 1 en mobile
//    · Datos centrales del taller + partículas de fondo
// ============================================================================

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useInView, useMotionValue, useSpring, animate } from 'framer-motion';
import { Car, Star, Wrench, Shield, Award, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { hudStats } from '@/data/data';

// ─── MAPA DE ICONOS ──────────────────────────────────────────────────────────
const iconMap = {
  car:    Car,
  star:   Star,
  wrench: Wrench,
  shield: Shield,
  award:  Award,
  clock:  Clock,
};

// ─── HOOK: useCountUp ────────────────────────────────────────────────────────
// Anima un número desde 0 hasta `target` al activarse `shouldAnimate`.
// Usa requestAnimationFrame para suavidad máxima.
function useCountUp(target, duration = 2000, shouldAnimate = false) {
  const [current, setCurrent] = useState(0);
  const rafRef  = useRef(null);
  const startTs = useRef(null);

  useEffect(() => {
    if (!shouldAnimate) return;

    // Reiniciar si ya animó
    setCurrent(0);
    startTs.current = null;

    const step = (timestamp) => {
      if (!startTs.current) startTs.current = timestamp;

      const elapsed  = timestamp - startTs.current;
      const progress = Math.min(elapsed / duration, 1);

      // Easing easeOutCubic para desaceleración natural
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(eased * target);

      setCurrent(value);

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

// ─── COMPONENTE: HUD RING ───────────────────────────────────────────────────
// Anillo SVG tipo gauge. `progress` es 0-1. `color` es el color del trazo.
function HudRing({
  progress,        // 0 → 1
  color = '#e53e3e',
  size = 120,
  strokeWidth = 6,
  animated = false,
  delay = 0,
  children,
}) {
  const radius     = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset     = circumference - progress * circumference;

  // ID único para el gradiente
  const gradId = `hud-grad-${color.replace('#', '')}-${size}`;

  return (
    <div
      className="relative flex-shrink-0"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#dc2626" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>
        </defs>

        {/* Track (anillo de fondo) */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth={strokeWidth}
        />

        {/* Anillo de progreso */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={animated ? { strokeDashoffset: offset } : { strokeDashoffset: circumference }}
          transition={{
            duration: 1.6,
            delay: delay,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            filter: `drop-shadow(0 0 6px ${color}80)`,
          }}
        />

        {/* Punto brillante en el extremo del arco */}
        <motion.circle
          cx={size / 2 + radius}
          cy={size / 2}
          r={strokeWidth * 0.7}
          fill="#ff4500"
          initial={{ opacity: 0 }}
          animate={animated ? { opacity: [0, 1, 0.8] } : { opacity: 0 }}
          transition={{ duration: 0.4, delay: delay + 1.5 }}
          style={{
            filter: 'drop-shadow(0 0 4px #ff4500)',
          }}
        />
      </svg>

      {/* Contenido central sobre el anillo */}
      <div className="absolute inset-0 flex items-center justify-center rotate-0">
        {children}
      </div>
    </div>
  );
}

// ─── COMPONENTE: STAT CARD ──────────────────────────────────────────────────
function StatCard({ stat, index, shouldAnimate }) {
  const Icon     = iconMap[stat.icon] || Wrench;
  const count    = useCountUp(
    stat.value,
    1800 + index * 100,
    shouldAnimate
  );

  // Calcular progreso del anillo basado en el valor relativo (0-1)
  const maxValues = { vehicles: 5000, satisfaction: 100, technicians: 20, brands: 40, years: 20, warranty: 24 };
  const maxVal    = maxValues[stat.id] || stat.value * 1.2;
  const progress  = Math.min(stat.value / maxVal, 1);

  return (
    <motion.div
      className={cn(
        'relative group rounded-2xl overflow-hidden',
        'bg-[#0d0d0d] border border-white/[0.07]',
        'hover:border-red-600/30',
        'transition-all duration-400',
        'p-4 lg:p-6'
      )}
      initial={{ opacity: 0, y: 30 }}
      animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{
        type: 'spring',
        stiffness: 260,
        damping: 22,
        delay: index * 0.1,
      }}
      whileHover={{
        y: -4,
        boxShadow: '0 0 40px rgba(220,38,38,0.14), 0 20px 40px rgba(0,0,0,0.5)',
      }}
    >
      {/* Glow de fondo al hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 100%, ${stat.ringColor}18 0%, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      {/* Corner accent */}
      <div
        className="absolute top-0 right-0 w-16 h-16 opacity-10 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at top right, ${stat.ringColor} 0%, transparent 70%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative flex flex-col items-center text-center lg:flex-row lg:items-center lg:text-left gap-3 lg:gap-5">
        {/* Anillo HUD */}
        <HudRing
          progress={progress}
          color={stat.ringColor}
          size={72}
          strokeWidth={4}
          animated={shouldAnimate}
          delay={0.2 + index * 0.08}
        >
          {/* Icono central */}
          <div className={cn(
            'w-8 h-8 lg:w-10 lg:h-10 rounded-xl',
            'bg-gradient-to-br from-red-600/20 to-orange-500/10',
            'border border-red-600/20',
            'flex items-center justify-center',
            'group-hover:from-red-600/30 group-hover:border-red-500/30',
            'transition-all duration-300'
          )}>
            <Icon size={16} className="text-white/60 group-hover:text-red-400 transition-colors duration-300" />
          </div>
        </HudRing>

        {/* Texto */}
        <div className="flex-1 min-w-0">
          {/* Contador */}
          <div className="flex items-baseline gap-0.5 flex-wrap">
            <span className={cn(
              'text-2xl lg:text-4xl font-black tabular-nums leading-none',
              'text-transparent bg-clip-text',
              'bg-gradient-to-r from-white to-white/80',
              'group-hover:from-red-400 group-hover:to-orange-400',
              'transition-all duration-500'
            )}>
              {count.toLocaleString('es-BO')}
            </span>
            {stat.suffix && (
              <span className="text-base lg:text-xl font-bold text-white/40 ml-0.5">
                {stat.suffix}
              </span>
            )}
          </div>

          {/* Label */}
          <p className="text-xs lg:text-sm font-semibold text-white/70 mt-1 leading-snug">
            {stat.label}
          </p>

          {/* Descripción — oculta en mobile para compactez */}
          <p className="hidden lg:block text-xs text-white/30 mt-1 leading-snug">
            {stat.description}
          </p>
        </div>
      </div>

      {/* Línea inferior de glow */}
      <div
        className="absolute bottom-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `linear-gradient(to right, transparent, ${stat.ringColor}60, transparent)`,
        }}
        aria-hidden="true"
      />
    </motion.div>
  );
}

// ─── COMPONENTE: PARTÍCULAS DE FONDO ────────────────────────────────────────
function BackgroundParticles() {
  const particles = Array.from({ length: 24 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 0.5,
    duration: Math.random() * 8 + 6,
    delay: Math.random() * 4,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-red-500/30"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            opacity: [0, 0.6, 0],
            scale:   [0.8, 1.4, 0.8],
          }}
          transition={{
            duration: p.duration,
            delay:    p.delay,
            repeat:   Infinity,
            ease:     'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

// ─── COMPONENTE: CENTRAL HUD PANEL ──────────────────────────────────────────
// Panel central decorativo estilo radar
function CentralHudPanel({ shouldAnimate }) {
  return (
    <div className="relative flex items-center justify-center py-8">
      {/* Anillo exterior decorativo */}
      <motion.div
        className="absolute w-64 h-64 rounded-full border border-red-600/10"
        animate={shouldAnimate ? { rotate: 360 } : {}}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      />

      {/* Anillo medio con dash */}
      <motion.div
        className="absolute w-48 h-48 rounded-full border border-dashed border-red-600/15"
        animate={shouldAnimate ? { rotate: -360 } : {}}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
      />

      {/* Anillo interior pulsante */}
      <motion.div
        className="absolute w-32 h-32 rounded-full border border-red-500/20"
        animate={shouldAnimate ? {
          scale:   [1, 1.05, 1],
          opacity: [0.4, 0.8, 0.4],
        } : {}}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Centro con logo / texto */}
      <div className="relative z-10 text-center space-y-1">
        <div className={cn(
          'w-20 h-20 rounded-2xl mx-auto',
          'bg-gradient-to-br from-red-600/25 to-orange-500/15',
          'border border-red-600/30',
          'flex items-center justify-center',
          'shadow-[0_0_30px_rgba(220,38,38,0.25)]'
        )}>
          <motion.div
            animate={shouldAnimate ? { rotate: [0, 360] } : {}}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10 text-red-500">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
            </svg>
          </motion.div>
        </div>

        <p className="text-[0.6rem] font-bold text-red-500/70 uppercase tracking-[0.3em] pt-1">
          Sistema Activo
        </p>
        <p className="text-xs font-bold text-white/50">
          Viorels Motors
        </p>
      </div>

      {/* Líneas de scan HUD */}
      <motion.div
        className="absolute w-64 h-px bg-gradient-to-r from-transparent via-red-500/30 to-transparent top-1/2"
        animate={shouldAnimate ? { opacity: [0, 0.8, 0], scaleX: [0.5, 1, 0.5] } : {}}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute w-px h-64 bg-gradient-to-b from-transparent via-red-500/30 to-transparent left-1/2"
        animate={shouldAnimate ? { opacity: [0, 0.8, 0], scaleY: [0.5, 1, 0.5] } : {}}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        aria-hidden="true"
      />
    </div>
  );
}

// ─── COMPONENTE PRINCIPAL ─────────────────────────────────────────────────────
export default function Dashboard() {
  const sectionRef = useRef(null);
  const isInView   = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="dashboard"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#050505] overflow-hidden"
    >
      {/* Fondo con partículas */}
      <BackgroundParticles />

      {/* Línea de scan horizontal animada */}
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-600/20 to-transparent pointer-events-none"
        animate={{ top: ['0%', '100%', '0%'] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        aria-hidden="true"
      />

      {/* Glow central */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(220,38,38,0.06) 0%, transparent 70%)',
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
            Panel de Control
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight">
            Métricas{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">
              HUD
            </span>
          </h2>
          <p className="max-w-xl mx-auto text-white/50 text-base sm:text-lg leading-relaxed">
            Datos reales de operación. Transparencia total sobre nuestra capacidad,
            experiencia y compromiso con tu vehículo.
          </p>
        </motion.div>

        {/* ── Layout principal: stats + panel central ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px_1fr] gap-6 lg:gap-8 items-center">

          {/* Columna izquierda — 3 stats */}
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
            {hudStats.slice(0, 3).map((stat, i) => (
              <StatCard
                key={stat.id}
                stat={stat}
                index={i}
                shouldAnimate={isInView}
              />
            ))}
          </div>

          {/* Panel central HUD — solo visible en desktop */}
          <div className="hidden lg:flex flex-col items-center justify-center">
            <CentralHudPanel shouldAnimate={isInView} />

            {/* Indicador de estado */}
            <motion.div
              className="flex items-center gap-2 mt-4"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 1.2 }}
            >
              <motion.div
                className="w-2 h-2 rounded-full bg-green-400"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-[0.65rem] font-semibold text-white/30 uppercase tracking-widest">
                Taller en operación
              </span>
            </motion.div>
          </div>

          {/* Columna derecha — 3 stats */}
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
            {hudStats.slice(3, 6).map((stat, i) => (
              <StatCard
                key={stat.id}
                stat={stat}
                index={i + 3}
                shouldAnimate={isInView}
              />
            ))}
          </div>
        </div>

        {/* ── Panel central en mobile (abajo del grid) ── */}
        <div className="lg:hidden mt-8 flex flex-col items-center">
          <CentralHudPanel shouldAnimate={isInView} />
        </div>

        {/* ── Barra de marcas ── */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <p className="text-center text-xs font-semibold text-white/25 uppercase tracking-[0.3em] mb-6">
            Marcas que atendemos
          </p>

          {/* Marquee de marcas */}
          <div className="relative overflow-hidden">
            {/* Fades laterales */}
            <div className="absolute left-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-r from-[#050505] to-transparent pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-l from-[#050505] to-transparent pointer-events-none" />

            <motion.div
              className="flex gap-8 items-center"
              animate={{ x: [0, -1200] }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            >
              {/* Duplicar lista para loop infinito sin saltos */}
              {[
                'Toyota','Honda','Nissan','Mitsubishi','Hyundai',
                'Kia','BMW','Mercedes-Benz','Volkswagen','Ford',
                'Chevrolet','Suzuki','Mazda','Subaru','Jeep',
                'Toyota','Honda','Nissan','Mitsubishi','Hyundai',
                'Kia','BMW','Mercedes-Benz','Volkswagen','Ford',
                'Chevrolet','Suzuki','Mazda','Subaru','Jeep',
              ].map((brand, i) => (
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