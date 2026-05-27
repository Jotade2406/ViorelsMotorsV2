'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { navLinks } from '@/data/data';
import LogoBrand from './LogoBrand';

const NAV_LINKS = navLinks;

export default function Nav() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [progress, setProgress]     = useState(0);

  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const unsub = scrollYProgress.on('change', v => setProgress(v));
    return unsub;
  }, [scrollYProgress]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (target) => {
    const id = target.replace('#', '');
    const el = document.getElementById(id) || document.querySelector(target);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 88;
    window.scrollTo({ top: y, behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <>
      {/* Scroll progress bar */}
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${progress})` }}
      />

      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 transition-all duration-500
          ${scrolled
            ? 'h-16 bg-[#030303]/92 backdrop-blur-2xl border-b border-[#EDE8E1]/[0.05] shadow-[0_1px_40px_rgba(0,0,0,0.7)]'
            : 'h-20 bg-transparent'
          }`}
      >
        {/* Logo */}
        <button onClick={() => scrollTo('#hero')} className="flex items-center group">
          <LogoBrand
            className="group-hover:opacity-90 transition-opacity duration-300"
            imgClassName="h-8 md:h-9 w-auto"
            containerClassName="flex items-center gap-2"
          />
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ href, label }, idx) => (
            <button
              key={href}
              onClick={() => scrollTo(href)}
              className="relative group flex items-center gap-2"
            >
              <span
                className="text-[8px] text-[#EDE8E1]/18 group-hover:text-red-500/50 transition-colors duration-250"
                style={{ fontFamily: 'Space Mono, monospace', letterSpacing: '0.05em' }}
              >
                0{idx + 1}
              </span>
              <span className="text-[11px] tracking-[0.18em] uppercase text-[#EDE8E1]/38 group-hover:text-[#EDE8E1] transition-colors duration-250 font-semibold"
                style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 600 }}
              >
                {label}
              </span>
              <span className="absolute -bottom-0.5 left-0 right-0 h-px bg-gradient-to-r from-red-600 to-orange-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-250" />
            </button>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => scrollTo('#calendario')}
            className="relative overflow-hidden bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold tracking-widest uppercase px-5 py-2 text-[11px] hover:shadow-[0_0_24px_rgba(230,57,70,0.45)] transition-all duration-300"
            style={{
              fontFamily: 'Rajdhani, sans-serif',
              clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)',
            }}
          >
            <span className="relative z-10">Reservar Cita</span>
            <div className="shimmer-overlay" />
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden w-10 h-10 flex items-center justify-center text-[#EDE8E1]/50 hover:text-red-500 transition-colors"
          onClick={() => setMobileOpen(o => !o)}
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5">
            {mobileOpen
              ? <><path d="M5 5L19 19" strokeLinecap="round"/><path d="M19 5L5 19" strokeLinecap="round"/></>
              : <><path d="M3 7h16" strokeLinecap="round"/><path d="M3 12h16" strokeLinecap="round"/><path d="M3 17h10" strokeLinecap="round"/></>
            }
          </svg>
        </button>
      </motion.nav>

      {/* Mobile full-screen drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 bg-[#020202]/97 backdrop-blur-2xl flex flex-col items-center justify-center gap-2 md:hidden"
          >
            {/* Ambient orb */}
            <div
              className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(230,57,70,0.06) 0%, transparent 70%)' }}
            />

            {/* Corner brackets */}
            <div className="absolute top-8 left-8 w-8 h-8 border-t border-l border-red-600/20" />
            <div className="absolute top-8 right-8 w-8 h-8 border-t border-r border-red-600/20" />
            <div className="absolute bottom-8 left-8 w-8 h-8 border-b border-l border-red-600/20" />
            <div className="absolute bottom-8 right-8 w-8 h-8 border-b border-r border-red-600/20" />

            <nav className="flex flex-col items-start gap-0 w-full px-10">
              {NAV_LINKS.map(({ href, label }, i) => (
                <motion.button
                  key={href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ delay: i * 0.05, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => scrollTo(href)}
                  className="w-full py-4 flex items-center gap-4 border-b border-[#EDE8E1]/[0.04] last:border-none group"
                >
                  <span
                    className="text-[9px] text-[#EDE8E1]/15 group-hover:text-red-500/50 transition-colors"
                    style={{ fontFamily: 'Space Mono, monospace' }}
                  >
                    0{i + 1}
                  </span>
                  <span
                    className="font-bold text-3xl uppercase text-[#EDE8E1]/45 group-hover:text-[#EDE8E1] transition-colors duration-200"
                    style={{ fontFamily: 'Rajdhani, sans-serif', letterSpacing: '0.04em' }}
                  >
                    {label}
                  </span>
                </motion.button>
              ))}
            </nav>

            <motion.button
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ delay: NAV_LINKS.length * 0.05 + 0.1, duration: 0.4 }}
              onClick={() => scrollTo('#calendario')}
              className="mt-8 relative overflow-hidden bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold tracking-widest uppercase text-sm px-12 py-4"
              style={{
                fontFamily: 'Rajdhani, sans-serif',
                clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)',
              }}
            >
              <span className="relative z-10">Reservar Cita</span>
              <div className="shimmer-overlay" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
