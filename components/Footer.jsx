'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, ChevronRight, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { businessInfo, navLinks, services } from '@/data/data';
import LogoBrand from './LogoBrand';

function InstagramIcon({ size = 16, className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
function FacebookIcon({ size = 16, className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
function TikTokIcon({ size = 16, className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

export default function Footer() {
  const footerRef = useRef(null);
  const ctaRef    = useRef(null);
  const isInView  = useInView(footerRef, { once: true, margin: '-50px' });
  const ctaInView = useInView(ctaRef,    { once: true, margin: '-80px' });

  return (
    <footer id="footer" ref={footerRef} className="relative bg-[#020202] overflow-hidden">

      {/* ══ CTA SECTION ══════════════════════════════════════════════════════ */}
      <div className="relative" ref={ctaRef}>
        <div className="h-px bg-gradient-to-r from-transparent via-red-600/30 to-transparent" />

        {/* CTA background glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[950px] h-[550px] opacity-[0.05] pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center, rgba(220,38,38,0.6) 0%, transparent 55%)', filter: 'blur(90px)' }}
        />

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(7)].map((_, i) => (
            <motion.div key={i} className="absolute w-1 h-1 rounded-full bg-red-500/12"
              style={{ left: `${10 + i * 13}%`, top: `${18 + (i % 3) * 28}%` }}
              animate={{ opacity: [0, 0.4, 0], scale: [0.5, 1.4, 0.5], y: [0, -28, 0] }}
              transition={{ duration: 4 + i * 0.6, delay: i * 0.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-28">
          <motion.div
            className="relative overflow-hidden bg-[#060606] border border-[#EDE8E1]/[0.04] p-10 sm:p-14 lg:p-20 shadow-[0_0_100px_rgba(0,0,0,0.9)]"
            style={{ clipPath: 'polygon(0 0, calc(100% - 32px) 0, 100% 32px, 100% 100%, 32px 100%, 0 calc(100% - 32px))' }}
            initial={{ opacity: 0, y: 48, scale: 0.97 }}
            animate={ctaInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Card glow edges */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/22 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#EDE8E1]/[0.03] to-transparent" />

            {/* Corner brackets */}
            <div className="absolute top-5 left-5 w-6 h-6 border-t-2 border-l-2 border-red-600/25" />
            <div className="absolute bottom-5 right-5 w-6 h-6 border-b-2 border-r-2 border-red-600/25" />

            {/* Ghost CTA number */}
            <div
              className="absolute -bottom-8 right-8 pointer-events-none select-none opacity-100"
              style={{
                fontFamily: 'Rajdhani, sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(100px, 14vw, 180px)',
                lineHeight: 0.85,
                color: 'transparent',
                WebkitTextStroke: '1px rgba(237,232,225,0.025)',
                letterSpacing: '-0.04em',
              }}
            >
              CTA
            </div>

            <div className="relative flex flex-col items-center text-center space-y-8">
              {/* Badge */}
              <motion.div
                className="badge-glow"
                initial={{ opacity: 0, y: -10 }}
                animate={ctaInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 }}
              >
                <span className="dot" />
                Diagnóstico computarizado gratuito
              </motion.div>

              {/* Headline */}
              <motion.h3
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold tracking-tight leading-[0.88] text-[#EDE8E1]"
                style={{ fontFamily: 'Rajdhani, sans-serif' }}
                initial={{ opacity: 0, y: 20 }}
                animate={ctaInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                ¿Listo para cuidar
                <br />
                <span className="text-gradient-animate">tu vehículo?</span>
              </motion.h3>

              {/* Subtitle */}
              <motion.p
                className="max-w-lg text-[#EDE8E1]/35 font-sans text-base sm:text-lg leading-relaxed font-light"
                initial={{ opacity: 0, y: 12 }}
                animate={ctaInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                Agenda tu cita hoy con nuestro equipo de técnicos certificados.
                <span className="text-[#EDE8E1]/52 font-normal"> Más de 4,800 vehículos atendidos </span>
                en Santa Cruz de la Sierra.
              </motion.p>

              {/* CTA buttons */}
              <motion.div
                className="flex flex-col sm:flex-row items-center gap-4 pt-2"
                initial={{ opacity: 0, y: 16 }}
                animate={ctaInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.44, duration: 0.6 }}
              >
                <motion.a
                  href="#calendario"
                  className={cn(
                    'group relative inline-flex items-center justify-center gap-2.5 px-8 py-4 overflow-hidden',
                    'bg-gradient-to-r from-red-600 to-red-500',
                    'text-white font-bold uppercase tracking-wider',
                    'shadow-[0_4px_30px_rgba(220,38,38,0.22)] hover:shadow-[0_8px_50px_rgba(220,38,38,0.38)]',
                    'transition-all duration-350'
                  )}
                  style={{
                    fontFamily: 'Rajdhani, sans-serif',
                    fontSize: '13px',
                    letterSpacing: '3px',
                    clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)',
                  }}
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="shimmer-overlay" />
                  <span className="relative z-10">Agendar Cita</span>
                  <ChevronRight size={15} className="relative z-10 group-hover:translate-x-1 transition-transform duration-200" />
                </motion.a>

                <motion.a
                  href="tel:+59177691413"
                  className={cn(
                    'group inline-flex items-center justify-center gap-2.5 px-9 py-4',
                    'bg-transparent border border-[#EDE8E1]/[0.1] hover:border-[#EDE8E1]/[0.2] hover:bg-[#EDE8E1]/[0.025]',
                    'text-[#EDE8E1]/55 hover:text-[#EDE8E1] font-semibold uppercase',
                    'transition-all duration-300'
                  )}
                  style={{
                    fontFamily: 'Rajdhani, sans-serif',
                    fontSize: '13px',
                    letterSpacing: '0.14em',
                    clipPath: 'polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%)',
                  }}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Phone size={14} className="text-[#EDE8E1]/30 group-hover:text-red-400 transition-colors duration-300" />
                  <span>Llamar Ahora</span>
                </motion.a>
              </motion.div>

              {/* Meta info */}
              <motion.div
                className="flex items-center gap-6 flex-wrap justify-center"
                initial={{ opacity: 0 }}
                animate={ctaInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.68 }}
              >
                {[
                  { icon: Clock,  text: businessInfo.schedule },
                  { icon: MapPin, text: 'Santa Cruz, Bolivia' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-[#EDE8E1]/16">
                    <item.icon size={10} className="text-red-500/30" />
                    <span
                      className="uppercase"
                      style={{ fontFamily: 'Space Mono, monospace', fontSize: '9px', letterSpacing: '0.2em' }}
                    >{item.text}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ══ FOOTER GRID ══════════════════════════════════════════════════════ */}
      <div className="relative">
        <div className="h-px bg-gradient-to-r from-transparent via-[#EDE8E1]/[0.045] to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 py-16"
            initial={{ opacity: 0, y: 18 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Col 1: Brand */}
            <div className="space-y-6 text-center sm:text-left">
              <LogoBrand imgClassName="h-10 sm:h-12 w-auto max-h-[120px]" containerClassName="mx-auto sm:mx-0 justify-center sm:justify-start" />
              <div className="flex items-center gap-3 justify-center sm:justify-start">
                <div className="leading-none">
                  <h4
                    className="text-lg font-heading font-bold tracking-tight text-[#EDE8E1]"
                    style={{ fontFamily: 'Rajdhani, sans-serif' }}
                  >VIORELS MOTORS</h4>
                  <p
                    className="text-red-500/40 uppercase mt-0.5"
                    style={{ fontFamily: 'Space Mono, monospace', fontSize: '8px', letterSpacing: '0.28em' }}
                  >{businessInfo.tagline}</p>
                </div>
              </div>
              <p className="text-[#EDE8E1]/32 font-sans text-sm leading-relaxed font-light">
                {businessInfo.slogan} Taller automotriz de confianza en Santa Cruz de la Sierra con más de 20 años de experiencia.
              </p>
              {/* Social icons */}
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                {[
                  { Icon: InstagramIcon, href: businessInfo.instagram, label: 'Instagram' },
                  { Icon: FacebookIcon,  href: businessInfo.facebook,  label: 'Facebook' },
                  { Icon: TikTokIcon,    href: '#',                    label: 'TikTok' },
                ].map(({ Icon, href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                    className={cn(
                      'w-9 h-9 flex items-center justify-center',
                      'bg-[#EDE8E1]/[0.025] border border-[#EDE8E1]/[0.05]',
                      'hover:bg-red-600/9 hover:border-red-500/20',
                      'text-[#EDE8E1]/25 hover:text-red-400',
                      'transition-all duration-280'
                    )}
                    style={{ clipPath: 'polygon(4px 0%, 100% 0%, calc(100% - 4px) 100%, 0% 100%)' }}
                    aria-label={label}
                  >
                    <Icon size={13} />
                  </a>
                ))}
              </div>
            </div>

            {/* Col 2: Navigation */}
            <div className="space-y-5">
              <h5
                className="text-red-400/65 uppercase"
                style={{ fontFamily: 'Space Mono, monospace', fontSize: '9px', letterSpacing: '0.28em' }}
              >Navegación</h5>
              <ul className="space-y-3">
                {navLinks.map((link, i) => (
                  <li key={link.href}>
                    <a href={link.href} className="group flex items-center gap-2.5 text-[0.8rem] text-[#EDE8E1]/32 hover:text-[#EDE8E1] transition-colors duration-200">
                      <span
                        className="text-[8px] text-[#EDE8E1]/12 group-hover:text-red-500/40 transition-colors"
                        style={{ fontFamily: 'Space Mono, monospace' }}
                      >0{i + 1}</span>
                      <span className="w-1 h-px bg-[#EDE8E1]/8 group-hover:w-3 group-hover:bg-red-500/50 transition-all duration-280" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Services */}
            <div className="space-y-5">
              <h5
                className="text-red-400/65 uppercase"
                style={{ fontFamily: 'Space Mono, monospace', fontSize: '9px', letterSpacing: '0.28em' }}
              >Servicios</h5>
              <ul className="space-y-3">
                {services.slice(0, 6).map((svc) => (
                  <li key={svc.id}>
                    <a href="#servicios" className="group flex items-center gap-2.5 text-[0.8rem] text-[#EDE8E1]/32 hover:text-[#EDE8E1] transition-colors duration-200">
                      <span className="w-1 h-1 rounded-full bg-[#EDE8E1]/8 group-hover:bg-red-500 group-hover:shadow-[0_0_6px_rgba(220,38,38,0.6)] transition-all duration-280 flex-shrink-0" />
                      {svc.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Contact + Hours */}
            <div className="space-y-5">
              <h5
                className="text-[#EDE8E1]/25 uppercase"
                style={{ fontFamily: 'Space Mono, monospace', fontSize: '9px', letterSpacing: '0.28em' }}
              >Horarios</h5>
              <div className="flex items-start gap-3 text-[#EDE8E1]/32">
                <Clock size={13} className="text-red-500/40 flex-shrink-0 mt-0.5" />
                <div className="text-[0.78rem] font-light leading-relaxed font-sans space-y-0.5">
                  <p>Lun – Vie: 08:00 – 12:00 | 14:30 – 18:30</p>
                  <p>Sábado: 08:30 – 12:30</p>
                  <p className="text-[#EDE8E1]/16">Domingo: Cerrado</p>
                </div>
              </div>

              <h5
                className="text-[#EDE8E1]/25 uppercase pt-2"
                style={{ fontFamily: 'Space Mono, monospace', fontSize: '9px', letterSpacing: '0.28em' }}
              >Contacto</h5>
              <ul className="space-y-4">
                <li>
                  <a href="mailto:haroldviorelsmotors@gmail.com" className="group flex items-center gap-3 text-[#EDE8E1]/32 hover:text-[#EDE8E1] transition-colors duration-200">
                    <Mail size={13} className="text-red-500/40 group-hover:text-red-400 flex-shrink-0 transition-colors" />
                    <span className="text-[0.78rem] font-light font-sans">haroldviorelsmotors@gmail.com</span>
                  </a>
                </li>
                <li>
                  <a href={businessInfo.mapsUrl} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-3 text-[#EDE8E1]/32 hover:text-[#EDE8E1] transition-colors duration-200">
                    <MapPin size={13} className="text-red-500/40 group-hover:text-red-400 flex-shrink-0 mt-0.5 transition-colors" />
                    <span className="text-[0.78rem] leading-relaxed font-light font-sans">Una cuadra y media antes de llegar, Av. 2 de Agosto, Santa Cruz de la Sierra</span>
                  </a>
                </li>
                <li>
                  <a href="tel:+59177691413" className="group flex items-center gap-3 text-[#EDE8E1]/32 hover:text-[#EDE8E1] transition-colors duration-200">
                    <Phone size={13} className="text-red-500/40 group-hover:text-red-400 flex-shrink-0 transition-colors" />
                    <span className="text-[0.78rem] font-light font-sans">+591 77691413</span>
                  </a>
                </li>
              </ul>

              {/* WhatsApp mini CTA */}
              <a href="https://wa.me/59177691413" target="_blank" rel="noopener noreferrer"
                className={cn(
                  'group inline-flex items-center gap-2 px-4 py-2.5 mt-1',
                  'bg-green-600/[0.07] border border-green-500/12',
                  'hover:bg-green-600/12 hover:border-green-500/22',
                  'text-green-400/60 hover:text-green-400',
                  'font-semibold uppercase tracking-wider',
                  'transition-all duration-280'
                )}
                style={{
                  fontFamily: 'Rajdhani, sans-serif',
                  fontSize: '10px',
                  letterSpacing: '2px',
                  clipPath: 'polygon(5px 0%, 100% 0%, calc(100% - 5px) 100%, 0% 100%)',
                }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="flex-shrink-0">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.553 4.12 1.522 5.857L0 24l6.335-1.652A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75c-1.875 0-3.63-.5-5.147-1.378l-.37-.22-3.823.997 1.022-3.728-.24-.38A9.71 9.71 0 012.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75z" fillRule="evenodd" />
                </svg>
                Escríbenos por WhatsApp
                <ArrowUpRight size={10} className="opacity-40 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ══ COPYRIGHT BAR ════════════════════════════════════════════════════ */}
      <div className="relative">
        <div className="h-px bg-gradient-to-r from-transparent via-[#EDE8E1]/[0.04] to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-7 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className="w-5 h-5 bg-gradient-to-br from-red-600/12 to-orange-500/7 border border-red-600/12 flex items-center justify-center flex-shrink-0"
                style={{ clipPath: 'polygon(3px 0%, 100% 0%, calc(100% - 3px) 100%, 0% 100%)' }}
              >
                <span
                  className="text-red-500/50"
                  style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: '9px', fontWeight: 700 }}
                >V</span>
              </div>
              <p
                className="text-[#EDE8E1]/18 font-medium"
                style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', letterSpacing: '0.05em' }}
              >
                <span className="text-[#EDE8E1]/32 font-semibold">VIORELS MOTORS</span>
                {' '}© 2026. Todos los derechos reservados.
              </p>
            </div>

            <p
              className="text-[#EDE8E1]/[0.055] hidden lg:block"
              style={{ fontFamily: 'Space Mono, monospace', fontSize: '8px', letterSpacing: '0.4em', textTransform: 'uppercase' }}
            >
              donde los motores rugen con orgullo
            </p>

            <div className="flex items-center gap-4">
              <span
                className="text-[#EDE8E1]/[0.07] font-medium uppercase hidden sm:block"
                style={{ fontFamily: 'Space Mono, monospace', fontSize: '9px', letterSpacing: '0.1em' }}
              >
                Santa Cruz de la Sierra, Bolivia
              </span>
              <div className="w-px h-3 bg-[#EDE8E1]/[0.05]" />
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                <span
                  className="text-green-400/65"
                  style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', letterSpacing: '0.1em' }}
                >EN OPERACIÓN</span>
              </div>
            </div>
          </div>
        </div>
        <div className="h-px bg-gradient-to-r from-transparent via-red-600/10 to-transparent" />
      </div>
    </footer>
  );
}
