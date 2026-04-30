'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks } from '@/data/data';

const NAV_LINKS = navLinks;

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scroll = (target) => {
    const id = target.replace('#', '');
    const element = document.getElementById(id) || document.querySelector(target);
    if (!element) return;

    const navOffset = 88;
    const y = element.getBoundingClientRect().top + window.scrollY - navOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-10 transition-all duration-500
          ${scrolled ? 'h-16 bg-[#080808]/95 backdrop-blur-lg border-b border-white/5' : 'h-20 bg-transparent'}`}
      >
        {/* Logo */}
        <button onClick={() => scroll('#hero')} className="flex items-center gap-3 group">
          <div className="w-9 h-9 bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center font-black text-base group-hover:scale-110 transition-transform" style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
            V
          </div>
          <div className="leading-none">
            <span className="font-bold text-lg tracking-widest uppercase">
              VIORELS <span className="text-red-500">MOTORS</span>
            </span>
          </div>
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ href, label }) => (
            <button key={href} onClick={() => scroll(href)}
              className="text-[13px] tracking-[2px] uppercase text-white/50 hover:text-red-500 transition-colors duration-200 relative group font-medium">
              {label}
              <span className="absolute -bottom-1 left-0 right-0 h-px bg-red-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200" />
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button onClick={() => scroll('#calendario')}
            className="bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold tracking-widest uppercase px-6 py-2.5 text-[13px] hover:shadow-[0_0_15px_rgba(230,57,70,0.5)] transition-all"
            style={{ clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}>
            Reservar Cita
          </button>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden text-white/70 hover:text-red-500" onClick={() => setMobileOpen(o => !o)}>
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {mobileOpen
              ? <><path d="M6 6L18 18"/><path d="M18 6L6 18"/></>
              : <><path d="M4 8h16"/><path d="M4 16h16"/></>
            }
          </svg>
        </button>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#050505]/98 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden">
            {NAV_LINKS.map(({ href, label }) => (
              <button key={href} onClick={() => scroll(href)}
                className="font-bold text-3xl tracking-widest uppercase text-white/60 hover:text-red-500 transition-colors">
                {label}
              </button>
            ))}
            <button onClick={() => scroll('#calendario')} 
              className="bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold tracking-widest uppercase mt-4 text-base px-10 py-4"
              style={{ clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}>
              Reservar Cita
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}