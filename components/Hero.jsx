'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import LogoBrand from './LogoBrand';

const scroll = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

export default function Hero() {
  const [lightsOn, setLightsOn] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setReady(true), 200);
    const t2 = setTimeout(() => setLightsOn(true), 900);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-20">

      {/* Dark gradient bg */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0d0d0d] to-[#090909]" />

      {/* Perspective grid */}
      <div className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(ellipse 80% 50% at 50% 80%, black 20%, transparent 80%)',
        }}
      />

      {/* Ambient red glow */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-1000"
        style={{
          background: `
            radial-gradient(ellipse 55% 40% at 20% 58%, rgba(230,57,70,0.07) 0%, transparent 70%),
            radial-gradient(ellipse 55% 40% at 80% 58%, rgba(255,69,0,0.06) 0%, transparent 70%)
          `,
          opacity: lightsOn ? 1 : 0,
        }}
      />

      {/* Headlight beams */}
      {[
        { side: 'left',  style: { left: '29%', top: '59%' } },
        { side: 'right', style: { right: '27%', top: '59%' } },
      ].map(({ side, style }) => (
        <div
          key={side}
          className={`absolute w-px h-px transition-all duration-[600ms]`}
          style={{
            ...style,
            opacity: lightsOn ? 1 : 0,
            boxShadow: lightsOn
              ? side === 'left'
                ? '-50px 0 100px 70px rgba(230,57,70,0.32), -110px 25px 250px 120px rgba(255,120,30,0.1)'
                : '50px 0 100px 70px rgba(230,57,70,0.32), 110px 25px 250px 120px rgba(255,120,30,0.1)'
              : 'none',
          }}
        />
      ))}

      {/* Car SVG silhouette */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ duration: 1.4, delay: 0.4 }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl pointer-events-none px-4"
        style={{ height: 260 }}
      >
        <svg viewBox="0 0 900 260" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <linearGradient id="carBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2a2a2a" />
              <stop offset="100%" stopColor="#0f0f0f" />
            </linearGradient>
            <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E63946" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#E63946" stopOpacity="0" />
            </linearGradient>
          </defs>
          <ellipse cx="450" cy="252" rx="370" ry="18" fill="url(#ground)" />
          <path d="M118 196L158 196L198 146L260 120L380 105L522 105L642 120L722 150L762 176L782 196Z"
            fill="url(#carBody)" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
          <path d="M263 120L302 74L382 54L542 54L622 74L652 120Z"
            fill="#1a1a1a" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          {/* Windows */}
          <path d="M310 77L336 60L418 57L418 77Z" fill="rgba(50,80,120,0.28)" />
          <path d="M428 57L540 57L572 77L428 77Z"  fill="rgba(50,80,120,0.28)" />
          {/* Wheels */}
          {[242, 660].map(cx => (
            <g key={cx}>
              <circle cx={cx} cy="196" r="40" fill="#0d0d0d" stroke="#2a2a2a" strokeWidth="2" />
              <circle cx={cx} cy="196" r="27" fill="#181818" stroke="#3a3a3a" strokeWidth="1.5" />
              <circle cx={cx} cy="196" r="9"  fill="#E63946" opacity="0.8" />
            </g>
          ))}
          {/* Headlight */}
          <path d="M722 152L762 162L770 175L746 178L714 164Z" fill="#1a1a1a" stroke="rgba(230,57,70,0.35)" strokeWidth="1" />
          {/* Taillight */}
          <path d="M156 162L124 170L120 182L155 186L174 176Z" fill="#1a1a1a" stroke="rgba(230,57,70,0.35)" strokeWidth="1" />
          {/* Spoiler */}
          <path d="M640 105L661 90L702 88L702 105Z" fill="#1a1a1a" stroke="rgba(255,255,255,0.04)" />
          {/* Ground line glow */}
          <line x1="158" y1="236" x2="740" y2="236" stroke="rgba(230,57,70,0.28)" strokeWidth="1"
            filter="url(#glow)" />
          <defs><filter id="glow"><feGaussianBlur stdDeviation="4" /></filter></defs>
        </svg>
      </motion.div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 40 }}
        transition={{ duration: 0.9, ease: 'easeOut', delay: 0.3 }}
        className="relative z-10 max-w-7xl mx-auto px-8 md:px-12 w-full text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : -20 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-8"
        >
          <LogoBrand 
            imgClassName="h-32 md:h-40 w-auto mx-auto shadow-logo-glow-lg" 
          />
          <div className="w-16 h-0.5 bg-red-500 mx-auto mt-4 opacity-60" />
        </motion.div>

        <p className="font-heading tracking-[0.3em] text-sm text-red-400 uppercase text-center w-full mx-auto mb-5 mt-6">Santa Cruz de la Sierra — Bolivia</p>

        <h1 className="font-heading font-black tracking-tight leading-[0.9] uppercase text-[clamp(50px,8vw,110px)] mb-5">
          RENDIMIENTO SIN LÍMITES
        </h1>

        <div className="flex items-center justify-center gap-4 mb-8 flex-wrap">
          {['Potencia', 'Precisión', 'Confianza'].map((word, i) => (
            <span key={word} className="flex items-center gap-4">
              <span
                className={`font-light uppercase tracking-[0.4em] text-sm
                  ${i === 1 ? 'text-red-500' : 'text-white/65'}`}
              >
                {word}
              </span>
              {i < 2 && <span className="text-red-500/40 text-xl">·</span>}
            </span>
          ))}
        </div>

        <p className="text-gray-300 font-sans text-base max-w-[520px] leading-relaxed mb-12 mx-auto">
          Taller automotriz de confianza con más de 20 años de experiencia.
          Diagnóstico computarizado, mecánica profesional y atención personalizada
          para todas las marcas.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <button className="bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold tracking-widest uppercase px-8 py-4 text-[15px] hover:shadow-[0_0_20px_rgba(230,57,70,0.4)] transition-all" onClick={() => scroll('servicios')} style={{ clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}>
            Nuestros Servicios
          </button>
          <button className="bg-transparent border border-white/20 text-white font-bold tracking-widest uppercase px-8 py-4 text-[15px] hover:border-red-500 hover:text-red-500 transition-all" onClick={() => scroll('calendario')} style={{ clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}>
            Agendar Cita
          </button>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
        <span className="font-mono text-[10px] tracking-[4px]">SCROLL</span>
        <div className="w-px h-10 bg-gradient-to-b from-red-600 to-transparent" />
      </div>
    </section>
  );
}