'use client';

// ============================================================================
//  VIORELS MOTORS V2 — components/Gallery.jsx
//
//  Sección Galería con:
//    · Slider interactivo "Antes y Después" arrastrable
//    · Navegación entre items de galería
// ============================================================================

import { useState, useRef, useCallback, useEffect } from 'react';
import Image from 'next/image';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { galleryItems } from '@/data/data';

// ─── SLIDER ANTES / DESPUÉS ─────────────────────────────────────────────────
function BeforeAfterSlider({ item }) {
  const containerRef = useRef(null);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [imagesLoaded, setImagesLoaded] = useState({ before: false, after: false });

  const updateSliderPosition = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(pct);
  }, []);

  const handlePointerDown = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
    updateSliderPosition(e.clientX);
  }, [updateSliderPosition]);

  const handlePointerMove = useCallback((e) => {
    if (!isDragging) return;
    e.preventDefault();
    updateSliderPosition(e.clientX);
  }, [isDragging, updateSliderPosition]);

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
      return () => {
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('pointerup', handlePointerUp);
      };
    }
  }, [isDragging, handlePointerMove, handlePointerUp]);

  return (
    <div className="space-y-4">
      {/* Título del item */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-white">
            {item.title}
          </h3>
          <p className="text-white/40 text-sm mt-1">{item.description}</p>
        </div>
        <span className={cn(
          'px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider',
          'bg-gradient-to-r from-red-600/20 to-orange-500/10',
          'border border-red-600/30 text-red-400'
        )}>
          {item.service}
        </span>
      </div>

      {/* Container del slider */}
      <div
        ref={containerRef}
        className={cn(
          'relative w-full aspect-[16/9] rounded-2xl overflow-hidden',
          'border border-white/10 cursor-ew-resize select-none touch-none',
          'shadow-[0_0_60px_rgba(0,0,0,0.5)]',
          isDragging && 'cursor-grabbing'
        )}
        onPointerDown={handlePointerDown}
        role="slider"
        aria-label="Slider antes y después"
        aria-valuenow={Math.round(sliderPos)}
        aria-valuemin={0}
        aria-valuemax={100}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setSliderPos((p) => Math.max(0, p - 2));
          if (e.key === 'ArrowRight') setSliderPos((p) => Math.min(100, p + 2));
        }}
      >
        {/* Imagen DESPUÉS (capa base, visible completa) */}
        <Image
          src={item.after}
          alt={`${item.title} - Después`}
          fill
          sizes="(max-width: 1200px) 100vw, 1200px"
          quality={85}
          priority={true}
          className="object-cover"
          onLoad={() => setImagesLoaded((s) => ({ ...s, after: true }))}
        />

        {/* Imagen ANTES (clip dinámico con el slider) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          <Image
            src={item.before}
            alt={`${item.title} - Antes`}
            fill
            sizes="(max-width: 1200px) 100vw, 1200px"
            quality={85}
            priority={true}
            className="object-cover"
            onLoad={() => setImagesLoaded((s) => ({ ...s, before: true }))}
          />
        </div>

        {/* Overlay gradiente inferior */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />

        {/* Labels ANTES / DESPUÉS */}
        <div className="absolute bottom-4 left-4 pointer-events-none">
          <span className={cn(
            'px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-widest',
            'bg-black/70 backdrop-blur-sm border border-white/10 text-white/80'
          )}>
            Antes
          </span>
        </div>
        <div className="absolute bottom-4 right-4 pointer-events-none">
          <span className={cn(
            'px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-widest',
            'bg-gradient-to-r from-red-600/80 to-orange-500/80',
            'backdrop-blur-sm border border-red-500/30 text-white'
          )}>
            Después
          </span>
        </div>

        {/* Línea divisoria + Handle del slider */}
        <div
          className="absolute top-0 bottom-0 z-10"
          style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
        >
          {/* Línea vertical con gradiente */}
          <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[3px] bg-gradient-to-b from-red-500 via-orange-400 to-red-500" />

          {/* Handle circular central */}
          <div className={cn(
            'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
            'w-12 h-12 rounded-full',
            'bg-gradient-to-br from-red-600 to-orange-500',
            'border-2 border-white/30',
            'flex items-center justify-center',
            'shadow-[0_0_24px_rgba(230,57,70,0.7)]',
            'transition-transform duration-150',
            isDragging ? 'scale-110' : 'scale-100'
          )}>
            <div className="flex items-center gap-0.5 text-white text-xs font-bold">
              <ChevronLeft size={14} strokeWidth={3} />
              <ChevronRight size={14} strokeWidth={3} />
            </div>
          </div>

          {/* Pulso decorativo del handle */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-red-500/40"
            animate={{ scale: [1, 1.6, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        {/* Indicador de porcentaje */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 pointer-events-none">
          <motion.div
            className={cn(
              'px-3 py-1 rounded-full text-xs font-mono font-bold',
              'bg-black/70 backdrop-blur-sm border border-white/10 text-white/60'
            )}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: isDragging ? 1 : 0, y: isDragging ? 0 : -10 }}
            transition={{ duration: 0.2 }}
          >
            {Math.round(sliderPos)}% / {Math.round(100 - sliderPos)}%
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// ─── COMPONENTE PRINCIPAL ─────────────────────────────────────────────────────
export default function Gallery() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? galleryItems.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === galleryItems.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="galeria"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#050505] overflow-hidden"
    >
      {/* Glow de fondo decorativo */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-15 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(220,38,38,0.3) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Header de sección ── */}
        <motion.div
          className="text-center mb-16 space-y-4"
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-bold text-red-500 uppercase tracking-[0.3em]">
            Resultados reales
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight">
            Galería{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">
              Antes & Después
            </span>
          </h2>
          <p className="max-w-xl mx-auto text-white/50 text-base sm:text-lg leading-relaxed">
            Resultados que hablan por sí solos. Arrastra el slider para ver la
            transformación de cada proyecto.
          </p>
        </motion.div>

        {/* ── Slider Principal ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={galleryItems[activeIndex].id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.4 }}
            >
              <BeforeAfterSlider item={galleryItems[activeIndex]} />
            </motion.div>
          </AnimatePresence>

          {/* Navegación del slider */}
          <div className="flex items-center justify-center gap-6 mt-6">
            <button
              onClick={handlePrev}
              className={cn(
                'w-11 h-11 rounded-full flex items-center justify-center',
                'bg-white/[0.05] border border-white/10',
                'hover:bg-white/[0.1] hover:border-red-500/40',
                'text-white/50 hover:text-white',
                'transition-all duration-200',
                'focus:outline-none focus:ring-2 focus:ring-red-500/40'
              )}
              aria-label="Proyecto anterior"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots indicadores */}
            <div className="flex items-center gap-2">
              {galleryItems.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => setActiveIndex(i)}
                  className={cn(
                    'rounded-full transition-all duration-300',
                    'focus:outline-none',
                    i === activeIndex
                      ? 'w-8 h-2.5 bg-gradient-to-r from-red-500 to-orange-400 shadow-[0_0_12px_rgba(230,57,70,0.5)]'
                      : 'w-2.5 h-2.5 bg-white/20 hover:bg-white/40'
                  )}
                  aria-label={`Ver proyecto ${i + 1}`}
                  aria-current={i === activeIndex ? 'true' : undefined}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className={cn(
                'w-11 h-11 rounded-full flex items-center justify-center',
                'bg-white/[0.05] border border-white/10',
                'hover:bg-white/[0.1] hover:border-red-500/40',
                'text-white/50 hover:text-white',
                'transition-all duration-200',
                'focus:outline-none focus:ring-2 focus:ring-red-500/40'
              )}
              aria-label="Siguiente proyecto"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
