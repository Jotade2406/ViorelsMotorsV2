'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, ChevronRight, Wrench, ArrowUpRight, Zap } from 'lucide-react';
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
  const ctaRef = useRef(null);
  const isInView = useInView(footerRef, { once: true, margin: '-50px' });
  const ctaInView = useInView(ctaRef, { once: true, margin: '-80px' });

  return (
    <footer id="footer" ref={footerRef} className="relative bg-[#030303] overflow-hidden">
      {/* ═══════════════════════════════════════════════════════════════════
          SECCIÓN CTA — "Pro Max" Dark Glassmorphism
          ═══════════════════════════════════════════════════════════════════ */}
      <div className="relative" ref={ctaRef}>
        {/* Línea divisoria superior con glow */}
        <div className="h-px bg-gradient-to-r from-transparent via-red-600/40 to-transparent" />

        {/* Fondo decorativo: brillo rojo sutil detrás del CTA */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] opacity-[0.07] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(220,38,38,0.6) 0%, transparent 55%)',
            filter: 'blur(80px)',
          }}
          aria-hidden="true"
        />

        {/* Partículas flotantes sutiles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={`cta-particle-${i}`}
              className="absolute w-1 h-1 rounded-full bg-red-500/20"
              style={{
                left: `${12 + i * 11}%`,
                top: `${20 + (i % 3) * 25}%`,
              }}
              animate={{
                opacity: [0, 0.5, 0],
                scale: [0.5, 1.5, 0.5],
                y: [0, -30, 0],
              }}
              transition={{
                duration: 4 + i * 0.5,
                delay: i * 0.7,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <motion.div
            className={cn(
              'relative rounded-3xl overflow-hidden',
              'bg-[#0a0a0a]/80 backdrop-blur-2xl',
              'border border-white/[0.05]',
              'p-10 sm:p-14 lg:p-20',
              'shadow-[0_0_100px_rgba(0,0,0,0.8)]'
            )}
            initial={{ opacity: 0, y: 50, scale: 0.97 }}
            animate={ctaInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.97 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Glow line superior del card */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/30 to-transparent" />

            {/* Brillo rojo sutil detrás de los botones */}
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] opacity-[0.06] pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse at center bottom, rgba(220,38,38,0.8) 0%, transparent 60%)',
                filter: 'blur(40px)',
              }}
              aria-hidden="true"
            />

            {/* Esquina decorativa */}
            <div className="absolute top-6 right-6 sm:top-8 sm:right-8 opacity-[0.04]" aria-hidden="true">
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                <path d="M0 0L80 0L80 80" stroke="white" strokeWidth="1" />
                <path d="M20 0L80 0L80 60" stroke="white" strokeWidth="0.5" />
              </svg>
            </div>

            <div className="relative flex flex-col items-center text-center space-y-8">
              {/* Badge superior */}
              <motion.div
                className={cn(
                  'inline-flex items-center gap-2 px-4 py-1.5 rounded-full',
                  'bg-red-600/10 border border-red-600/20',
                  'text-[0.6rem] font-bold text-red-400/80 uppercase tracking-[0.25em]'
                )}
                initial={{ opacity: 0, y: -10 }}
                animate={ctaInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <Zap size={10} className="text-red-400" />
                Diagnóstico computarizado gratuito
              </motion.div>

              {/* Título principal — impactante */}
              <motion.h3
                className={cn(
                  'text-4xl sm:text-5xl lg:text-6xl xl:text-7xl',
                  'font-heading font-extrabold tracking-tight leading-[0.95]',
                  'text-white'
                )}
                initial={{ opacity: 0, y: 20 }}
                animate={ctaInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                ¿Listo para cuidar
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-400 to-orange-400">
                  tu vehículo?
                </span>
              </motion.h3>

              {/* Subtítulo elegante */}
              <motion.p
                className={cn(
                  'max-w-lg text-gray-300 font-sans text-base sm:text-lg leading-relaxed font-light'
                )}
                initial={{ opacity: 0, y: 12 }}
                animate={ctaInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                Agenda tu cita hoy con nuestro equipo de técnicos certificados.
                <span className="text-white/55 font-normal"> Más de 4,800 vehículos atendidos </span>
                en Santa Cruz de la Sierra.
              </motion.p>

              {/* Botones de alta gama */}
              <motion.div
                className="flex flex-col sm:flex-row items-center gap-4 pt-4"
                initial={{ opacity: 0, y: 16 }}
                animate={ctaInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.45, duration: 0.6 }}
              >
                {/* Botón primario — Agendar Cita */}
                <motion.a
                  href="#calendario"
                  className={cn(
                    'group relative inline-flex items-center justify-center gap-3',
                    'px-10 py-5 rounded-2xl',
                    'bg-gradient-to-r from-red-600 to-red-500',
                    'text-white font-bold text-sm uppercase tracking-[0.15em]',
                    'shadow-[0_4px_30px_rgba(220,38,38,0.25)]',
                    'hover:shadow-[0_8px_50px_rgba(220,38,38,0.4)]',
                    'transition-all duration-400 overflow-hidden'
                  )}
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Shimmer effect */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.12) 50%, transparent 60%)',
                    }}
                    aria-hidden="true"
                  />
                  <span className="relative">Agendar Cita</span>
                  <ChevronRight size={16} className="relative group-hover:translate-x-1 transition-transform duration-200" />
                </motion.a>

                {/* Botón ghost — Llamar Ahora */}
                <motion.a
                  href={`tel:${businessInfo.phone}`}
                  className={cn(
                    'group inline-flex items-center justify-center gap-3',
                    'px-10 py-5 rounded-2xl',
                    'bg-transparent',
                    'border border-white/[0.12]',
                    'hover:border-white/[0.25] hover:bg-white/[0.03]',
                    'text-white/70 hover:text-white',
                    'font-semibold text-sm uppercase tracking-[0.15em]',
                    'transition-all duration-300'
                  )}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Phone size={15} className="text-white/40 group-hover:text-red-400 transition-colors duration-300" />
                  <span>Llamar Ahora</span>
                </motion.a>
              </motion.div>

              {/* Micro-info */}
              <motion.div
                className="flex items-center gap-6 pt-2 flex-wrap justify-center"
                initial={{ opacity: 0 }}
                animate={ctaInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.7, duration: 0.5 }}
              >
                {[
                  { icon: Clock, text: businessInfo.schedule },
                  { icon: MapPin, text: 'Santa Cruz, Bolivia' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-white/20">
                    <item.icon size={12} className="text-red-500/40" />
                    <span className="text-[0.65rem] font-medium uppercase tracking-wider">{item.text}</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════
          GRID DE FOOTER — 4 columnas
          ═══════════════════════════════════════════════════════════════════ */}
      <div className="relative">
        {/* Separador superior */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 py-20"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* ── Col 1: Marca ── */}
            <div className="space-y-6 text-center sm:text-left">
              <LogoBrand 
                imgClassName="h-10 sm:h-12 w-auto max-h-[120px]" 
                containerClassName="mx-auto sm:mx-0 justify-center sm:justify-start" 
              />
              <div className="flex items-center justify-center sm:justify-start gap-3">
                <div className="leading-none">
                  <h4 className="text-lg font-heading font-extrabold tracking-tight text-white">
                    VIORELS MOTORS
                  </h4>
                  <p className="text-[0.55rem] font-bold text-red-500/50 uppercase tracking-[0.25em] mt-0.5">
                    {businessInfo.tagline}
                  </p>
                </div>
              </div>

              <p className="text-gray-300 font-sans text-sm leading-relaxed font-light">
                {businessInfo.slogan} Taller automotriz de confianza en Santa Cruz de la Sierra con más de 20 años de experiencia y tecnología de punta. 5 años como Viorels Motors.
              </p>

              {/* Redes sociales */}
              <div className="flex items-center gap-2.5">
                {[
                  { Icon: InstagramIcon, href: businessInfo.instagram, label: 'Instagram' },
                  { Icon: FacebookIcon, href: businessInfo.facebook, label: 'Facebook' },
                  { Icon: TikTokIcon, href: '#', label: 'TikTok' },
                ].map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'w-9 h-9 rounded-xl flex items-center justify-center',
                      'bg-white/[0.03] border border-white/[0.06]',
                      'hover:bg-red-600/10 hover:border-red-500/25',
                      'text-white/30 hover:text-red-400',
                      'transition-all duration-300'
                    )}
                    aria-label={label}
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>

            {/* ── Col 2: Navegación ── */}
            <div className="space-y-5">
              <h5 className="text-[0.65rem] font-bold text-white/20 uppercase tracking-[0.25em]">
                Navegación
              </h5>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className={cn(
                        'group flex items-center gap-2.5',
                        'text-[0.82rem] text-white/40 hover:text-white/80',
                        'transition-all duration-200'
                      )}
                    >
                      <span className="w-1 h-1 rounded-full bg-white/10 group-hover:bg-red-500 group-hover:shadow-[0_0_6px_rgba(220,38,38,0.6)] transition-all duration-300" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Col 3: Servicios ── */}
            <div className="space-y-5">
              <h5 className="text-[0.65rem] font-bold text-white/20 uppercase tracking-[0.25em]">
                Servicios
              </h5>
              <ul className="space-y-3">
                {services.slice(0, 6).map((svc) => (
                  <li key={svc.id}>
                    <a
                      href="#servicios"
                      className={cn(
                        'group flex items-center gap-2.5',
                        'text-[0.82rem] text-white/40 hover:text-white/80',
                        'transition-all duration-200'
                      )}
                    >
                      <span className="w-1 h-1 rounded-full bg-white/10 group-hover:bg-red-500 group-hover:shadow-[0_0_6px_rgba(220,38,38,0.6)] transition-all duration-300" />
                      {svc.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Col 4: Contacto ── */}
            <div className="space-y-5">
              <h5 className="text-[0.65rem] font-bold text-gray-400 uppercase tracking-[0.25em]">
                HORARIOS DE ATENCIÓN
              </h5>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3 text-gray-300">
                  <Clock size={15} className="text-red-500/50 flex-shrink-0 mt-0.5" />
                  <div className="text-[0.82rem] font-light leading-relaxed font-sans">
                    <p>Lunes - Viernes: 08:00 - 12:00 | 14:30 - 18:30</p>
                    <p>Sábado: 08:30 - 12:30</p>
                    <p>Domingo: Cerrado</p>
                  </div>
                </li>
              </ul>

              <h5 className="text-[0.65rem] font-bold text-gray-400 uppercase tracking-[0.25em]">
                Contacto
              </h5>
              <ul className="space-y-5">
                <li>
                  <a href="mailto:haroldviorelsmotors@gmail.com" className="group flex items-center gap-3 text-gray-300 hover:text-white transition-colors duration-200">
                    <Mail size={15} className="text-red-500/50 group-hover:text-red-400 flex-shrink-0 transition-colors duration-200" />
                    <span className="text-[0.82rem] font-light font-sans">haroldviorelsmotors@gmail.com</span>
                  </a>
                </li>
                <li>
                  <a
                    href={businessInfo.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3 text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    <MapPin size={15} className="text-red-500/50 group-hover:text-red-400 flex-shrink-0 mt-0.5 transition-colors duration-200" />
                    <span className="text-[0.82rem] leading-relaxed font-light font-sans">
                      Una cuadra y media antes de llegar, Av. 2 de Agosto, Santa Cruz de la Sierra
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+59177691413"
                    className="group flex items-center gap-3 text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    <Phone size={15} className="text-red-500/50 group-hover:text-red-400 flex-shrink-0 transition-colors duration-200" />
                    <span className="text-[0.82rem] font-light font-sans">+591 77691413</span>
                  </a>
                </li>
              </ul>

              {/* Mini CTA WhatsApp */}
              <a
                href="https://wa.me/59177691413"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'group inline-flex items-center gap-2',
                  'px-4 py-2.5 rounded-xl',
                  'bg-green-600/10 border border-green-500/15',
                  'hover:bg-green-600/15 hover:border-green-500/25',
                  'text-green-400/70 hover:text-green-400',
                  'text-xs font-semibold uppercase tracking-wider',
                  'transition-all duration-300 mt-1'
                )}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="flex-shrink-0">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.553 4.12 1.522 5.857L0 24l6.335-1.652A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75c-1.875 0-3.63-.5-5.147-1.378l-.37-.22-3.823.997 1.022-3.728-.24-.38A9.71 9.71 0 012.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75z" fillRule="evenodd" />
                </svg>
                ESCRÍBENOS POR WHATSAPP
                <ArrowUpRight size={12} className="opacity-50 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════
          FRANJA DE DERECHOS DE AUTOR — 2026
          ═══════════════════════════════════════════════════════════════════ */}
      <div className="relative">
        {/* Línea superior con gradiente */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            {/* Izquierda: Copyright */}
            <div className="flex items-center gap-3">
              {/* Mini logo decorativo */}
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-red-600/15 to-orange-500/10 border border-red-600/15 flex items-center justify-center flex-shrink-0">
                <span className="text-[0.5rem] font-black text-red-500/60">V</span>
              </div>
              <p className="text-[0.7rem] text-white/20 font-medium tracking-wide">
                <span className="text-white/30 font-semibold">VIORELS MOTORS</span>
                {' '}© 2026. Todos los derechos reservados.
              </p>
            </div>

            {/* Centro: frase */}
            <p className="text-[0.6rem] text-white/[0.08] font-mono uppercase tracking-[0.4em] hidden lg:block">
              donde los motores rugen con orgullo
            </p>

            {/* Derecha: créditos */}
            <div className="flex items-center gap-4">
              <span className="text-[0.6rem] text-white/10 font-medium uppercase tracking-widest">
                Santa Cruz de la Sierra, Bolivia
              </span>
              <div className="w-px h-3 bg-white/[0.06]" />
              <div className="flex items-center gap-1.5">
                <motion.div
                  className="w-1.5 h-1.5 rounded-full bg-green-400/60"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="text-[0.55rem] text-white/15 font-medium uppercase tracking-widest">
                  En operación
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Línea final con brillo rojo sutil */}
        <div className="h-px bg-gradient-to-r from-transparent via-red-600/15 to-transparent" />
      </div>
    </footer>
  );
}