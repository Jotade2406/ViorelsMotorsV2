'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import LogoBrand from './LogoBrand';

const scroll = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

const STATS = [
  { value: '4,800+', label: 'Vehículos' },
  { value: '98%',    label: 'Satisfacción' },
  { value: '20+',    label: 'Años' },
  { value: '30+',    label: 'Marcas' },
];

const TICKER_ITEMS = [
  'DIAGNÓSTICO COMPUTARIZADO',
  '4,800+ VEHÍCULOS ATENDIDOS',
  '20 AÑOS DE EXPERIENCIA',
  'TÉCNICOS CERTIFICADOS',
  'SANTA CRUZ DE LA SIERRA',
  'SIN COSTO DE DIAGNÓSTICO',
  '30+ MARCAS ATENDIDAS',
  'FRENOS · MOTOR · SUSPENSIÓN',
];

export default function Hero() {
  const [lightsOn, setLightsOn] = useState(false);
  const [ready, setReady]       = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setReady(true), 200);
    const t2 = setTimeout(() => setLightsOn(true), 900);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-20">

      {/* ── Base background ── */}
      <div className="absolute inset-0 bg-[#020202]" />

      {/* ── Ambient orbs ── */}
      <div
        className="absolute w-[900px] h-[900px] -top-56 -left-56 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(230,57,70,0.09) 0%, transparent 62%)',
          animation: 'floatBlob 16s ease-in-out infinite',
        }}
      />
      <div
        className="absolute w-[600px] h-[600px] top-1/3 -right-40 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,69,0,0.06) 0%, transparent 62%)',
          animation: 'floatBlob 22s ease-in-out infinite reverse',
          animationDelay: '-8s',
        }}
      />
      <div
        className="absolute w-[450px] h-[450px] bottom-10 left-1/4 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(230,57,70,0.04) 0%, transparent 62%)',
          animation: 'floatBlob 19s ease-in-out infinite',
          animationDelay: '-4s',
        }}
      />

      {/* ── Perspective grid ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
          opacity: 0.022,
          maskImage: 'radial-gradient(ellipse 90% 55% at 50% 92%, black 20%, transparent 80%)',
        }}
      />

      {/* ── Scan line ── */}
      <div className="scan-line" />

      {/* ── Corner bracket decorations ── */}
      <div className="absolute top-24 left-6 md:left-10 opacity-20 pointer-events-none">
        <div className="w-6 h-6 border-t border-l border-red-600" />
      </div>
      <div className="absolute top-24 right-6 md:right-10 opacity-20 pointer-events-none">
        <div className="w-6 h-6 border-t border-r border-red-600" />
      </div>
      <div className="absolute bottom-32 left-6 md:left-10 opacity-20 pointer-events-none">
        <div className="w-6 h-6 border-b border-l border-red-600" />
      </div>
      <div className="absolute bottom-32 right-6 md:right-10 opacity-20 pointer-events-none">
        <div className="w-6 h-6 border-b border-r border-red-600" />
      </div>

      {/* ── Headlight beams ── */}
      {[
        { side: 'left',  pos: { left: '29%', top: '59%' } },
        { side: 'right', pos: { right: '27%', top: '59%' } },
      ].map(({ side, pos }) => (
        <div
          key={side}
          className="absolute w-px h-px transition-all duration-700"
          style={{
            ...pos,
            opacity: lightsOn ? 1 : 0,
            boxShadow: lightsOn
              ? side === 'left'
                ? '-55px 0 110px 80px rgba(230,57,70,0.28), -120px 28px 260px 130px rgba(255,120,30,0.08)'
                : '55px 0 110px 80px rgba(230,57,70,0.28), 120px 28px 260px 130px rgba(255,120,30,0.08)'
              : 'none',
          }}
        />
      ))}

      {/* ── Car SVG silhouette ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ duration: 1.5, delay: 0.5 }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl pointer-events-none px-4"
        style={{ height: 270 }}
      >
        <svg viewBox="0 0 900 270" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <linearGradient id="carBody2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e1e1e" />
              <stop offset="100%" stopColor="#060606" />
            </linearGradient>
            <linearGradient id="carRoof2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#181818" />
              <stop offset="100%" stopColor="#0e0e0e" />
            </linearGradient>
            <linearGradient id="groundGlow2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E63946" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#E63946" stopOpacity="0" />
            </linearGradient>
            <filter id="g1"><feGaussianBlur stdDeviation="5" /></filter>
            <filter id="g2"><feGaussianBlur stdDeviation="2.5" /></filter>
          </defs>

          {/* Ground glow ellipse */}
          <ellipse cx="450" cy="258" rx="385" ry="22" fill="url(#groundGlow2)" />

          {/* Car body */}
          <path d="M118 200L158 200L198 148L260 122L380 107L522 107L642 122L722 152L762 178L782 200Z"
            fill="url(#carBody2)" stroke="rgba(237,232,225,0.04)" strokeWidth="1" />

          {/* Roof */}
          <path d="M263 122L302 76L382 56L542 56L622 76L652 122Z"
            fill="url(#carRoof2)" stroke="rgba(237,232,225,0.06)" strokeWidth="1" />

          {/* Windows */}
          <path d="M310 79L336 62L418 59L418 79Z" fill="rgba(40,65,120,0.28)" stroke="rgba(100,150,220,0.08)" strokeWidth="0.5" />
          <path d="M428 59L540 59L572 79L428 79Z" fill="rgba(40,65,120,0.28)" stroke="rgba(100,150,220,0.08)" strokeWidth="0.5" />

          {/* Window highlights */}
          <path d="M316 72L332 62L348 62L342 72Z" fill="rgba(255,255,255,0.03)" />
          <path d="M448 62L472 59L482 62L467 72L448 70Z" fill="rgba(255,255,255,0.03)" />

          {/* Door lines */}
          <line x1="420" y1="109" x2="420" y2="200" stroke="rgba(237,232,225,0.03)" strokeWidth="1" />
          <line x1="560" y1="109" x2="560" y2="200" stroke="rgba(237,232,225,0.03)" strokeWidth="1" />

          {/* Wheels */}
          {[242, 660].map(cx => {
            const spokes = [0, 60, 120, 180, 240, 300];
            return (
              <g key={cx}>
                <circle cx={cx} cy="200" r="44" fill="#040404" stroke="#1a1a1a" strokeWidth="2" />
                <circle cx={cx} cy="200" r="30" fill="#0a0a0a" stroke="#242424" strokeWidth="1.5" />
                {spokes.map(a => (
                  <line key={a}
                    x1={cx} y1="200"
                    x2={cx + 25 * Math.cos(a * Math.PI / 180)}
                    y2={200 + 25 * Math.sin(a * Math.PI / 180)}
                    stroke="#2a2a2a" strokeWidth="1.5"
                  />
                ))}
                <circle cx={cx} cy="200" r="9"  fill="#E63946" opacity="0.9" />
                <circle cx={cx} cy="200" r="4.5" fill="#FF4500" opacity="0.7" />
              </g>
            );
          })}

          {/* Headlight */}
          <path d="M722 154L762 164L770 177L746 180L714 166Z" fill="#141414" stroke="rgba(230,57,70,0.5)" strokeWidth="1" />
          <path d="M726 156L758 165L764 175L748 178L718 167Z" fill="rgba(230,57,70,0.08)" />

          {/* Taillight */}
          <path d="M156 164L124 172L120 184L155 188L174 178Z" fill="#141414" stroke="rgba(230,57,70,0.5)" strokeWidth="1" />
          <path d="M154 166L127 173L123 183L153 186L172 177Z" fill="rgba(230,57,70,0.08)" />

          {/* Spoiler */}
          <path d="M640 107L661 92L702 90L702 107Z" fill="#101010" stroke="rgba(237,232,225,0.04)" />

          {/* Ground glow lines */}
          <line x1="158" y1="244" x2="740" y2="244" stroke="rgba(230,57,70,0.35)" strokeWidth="1.5" filter="url(#g1)" />
          <line x1="260" y1="244" x2="640" y2="244" stroke="rgba(230,57,70,0.65)" strokeWidth="0.5" />
          <ellipse cx="450" cy="244" rx="210" ry="9" fill="rgba(230,57,70,0.06)" filter="url(#g1)" />
        </svg>
      </motion.div>

      {/* ── Main content ── */}
      <motion.div
        initial={{ opacity: 0, y: 44 }}
        animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 44 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
        className="relative z-10 max-w-7xl mx-auto px-8 md:px-12 w-full text-center"
      >
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -22 }}
          animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : -22 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-7"
        >
          <LogoBrand imgClassName="h-28 md:h-36 w-auto mx-auto shadow-logo-glow-lg" />
          <div className="w-14 h-px bg-gradient-to-r from-transparent via-red-500/50 to-transparent mx-auto mt-4" />
        </motion.div>

        {/* Location badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: ready ? 1 : 0, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="badge-glow mx-auto w-fit mb-6"
        >
          <span className="dot" />
          Santa Cruz de la Sierra — Bolivia
        </motion.div>

        {/* Main headline — mixed fill + outline treatment */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 20 }}
          transition={{ delay: 0.35, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-heading font-bold uppercase leading-[0.88] tracking-tight text-[clamp(52px,9vw,118px)] mb-4"
        >
          RENDIMIENTO<br />
          <span className="heading-outlined" style={{ WebkitTextStroke: '1.5px rgba(237,232,225,0.55)' }}>
            SIN&nbsp;LÍMITES
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="flex items-center justify-center gap-4 mb-8 flex-wrap"
        >
          {['Potencia', 'Precisión', 'Confianza'].map((word, i) => (
            <span key={word} className="flex items-center gap-4">
              <span className={`font-light uppercase tracking-[0.45em] text-sm ${i === 1 ? 'text-red-500' : 'text-[#EDE8E1]/40'}`}>
                {word}
              </span>
              {i < 2 && <span className="text-red-600/25 text-lg leading-none">·</span>}
            </span>
          ))}
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ delay: 0.65, duration: 0.7 }}
          className="text-[#EDE8E1]/40 font-sans text-base max-w-[460px] leading-relaxed mb-11 mx-auto"
        >
          Taller automotriz de confianza con más de 20 años de experiencia.
          Diagnóstico computarizado, mecánica profesional y atención personalizada
          para todas las marcas.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 14 }}
          transition={{ delay: 0.75, duration: 0.7 }}
          className="flex flex-wrap justify-center gap-4 mb-14"
        >
          <button
            className="btn-primary relative overflow-hidden"
            onClick={() => scroll('servicios')}
          >
            <span className="relative z-10">Nuestros Servicios</span>
            <div className="shimmer-overlay" />
          </button>
          <button
            className="btn-secondary"
            onClick={() => scroll('calendario')}
          >
            Agendar Cita
          </button>
        </motion.div>

        {/* Telemetry stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 18 }}
          transition={{ delay: 0.88, duration: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-0 max-w-xl mx-auto pt-8 border-t border-[#EDE8E1]/[0.05]"
        >
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 10 }}
              transition={{ delay: 0.95 + i * 0.08, duration: 0.5 }}
              className="relative text-center px-3 py-2"
            >
              {/* Separator line */}
              {i > 0 && (
                <div className="absolute left-0 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-[#EDE8E1]/[0.08] to-transparent" />
              )}
              <div className="telemetry-value text-2xl md:text-3xl mb-1">{s.value}</div>
              <div
                className="text-[9px] text-[#EDE8E1]/22 uppercase tracking-[0.3em]"
                style={{ fontFamily: 'Space Mono, monospace' }}
              >{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* ── Racing Ticker Strip ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="absolute bottom-16 left-0 right-0 overflow-hidden pointer-events-none"
        style={{
          borderTop: '1px solid rgba(237,232,225,0.04)',
          borderBottom: '1px solid rgba(237,232,225,0.04)',
          background: 'rgba(230,57,70,0.025)',
        }}
      >
        <div className="ticker-track py-2 select-none">
          {[...Array(2)].map((_, dupIdx) => (
            <div key={dupIdx} className="flex items-center flex-shrink-0">
              {TICKER_ITEMS.map((item, j) => (
                <span key={`${dupIdx}-${j}`} className="flex items-center whitespace-nowrap" style={{ fontFamily: 'Space Mono, monospace', fontSize: '9px', letterSpacing: '0.35em', textTransform: 'uppercase' }}>
                  <span className="text-[#EDE8E1]/25 px-6">{item}</span>
                  <span className="text-red-600/35 text-[7px]">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── Scroll cue ── */}
      <motion.div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '8px', letterSpacing: '5px', color: 'rgba(237,232,225,0.2)', textTransform: 'uppercase' }}>Scroll</span>
        <div className="relative w-px h-9 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-red-600/60 to-transparent" />
          <motion.div
            className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-b from-red-400 to-transparent"
            animate={{ y: [0, 36, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  );
}
