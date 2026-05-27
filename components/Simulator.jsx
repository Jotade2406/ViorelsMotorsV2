'use client';

import { useState, useRef, useCallback } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Search, Wrench, Sparkles, MessageCircle, RotateCcw, ClipboardCheck, Send, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';
import { services, businessInfo } from '@/data/data';
import { searchMechanicalProblem } from '@/lib/Semanticsearch';

// ─── HELPERS ─────────────────────────────────────────────────────────────────
function getAreaFromProblem(problem) {
  if (!problem?.relatedServiceId) return null;
  return services.find(s => s.id === problem.relatedServiceId)?.area || null;
}

function buildWhatsAppMessage({ userInput, vehicle, area }) {
  return `Hola Viorels Motors! 👋

Vengo del simulador de diagnóstico de su web.

🔧 *Problema:* ${userInput}
🚗 *Vehículo:* ${vehicle || 'No especificado'}
📋 *Área detectada:* ${area}

📋 Pueden contactarme en los horarios:
   Lun-Vie: 08:00-12:00 / 14:30-18:30
   Sáb: 08:30-12:30

Me gustaría recibir una cotización. ¿Pueden ayudarme?`;
}

// ─── RESULT CARD ─────────────────────────────────────────────────────────────
function ResultCard({ userInput, vehicle, area, title, description, onReset }) {
  const handleWhatsApp = () => {
    const msg = buildWhatsAppMessage({ userInput, vehicle, area });
    window.open(`https://wa.me/${businessInfo.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <motion.div
      className="space-y-5"
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Area badge */}
      <motion.div initial={{ opacity: 0, scale: 0.88 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}>
        <span
          className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[0.6rem] font-bold uppercase bg-gradient-to-r from-orange-500/12 to-amber-500/8 text-orange-400 border border-orange-500/20"
          style={{
            fontFamily: 'Space Mono, monospace',
            letterSpacing: '0.14em',
            clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)',
          }}
        >
          <Activity size={10} />
          {area}
        </span>
      </motion.div>

      {/* Diagnosis title */}
      <motion.h3
        className="text-xl sm:text-2xl font-heading font-bold tracking-tight text-[#EDE8E1] leading-tight"
        style={{ fontFamily: 'Rajdhani, sans-serif' }}
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}
      >
        {title}
      </motion.h3>

      {/* Description */}
      <motion.p
        className="text-[#EDE8E1]/48 font-sans text-sm leading-relaxed max-w-lg"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.26 }}
      >
        {description}
      </motion.p>

      {/* Action block */}
      <motion.div
        className="terminal-panel p-5 sm:p-6"
        initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.34 }}
      >
        {/* Terminal header dots */}
        <div className="terminal-header -mx-5 sm:-mx-6 -mt-5 sm:-mt-6 mb-5 sm:mb-6">
          <div className="terminal-dot bg-[#ff5f57]" />
          <div className="terminal-dot bg-[#febc2e]" />
          <div className="terminal-dot bg-[#28c840]" />
          <span
            className="ml-2 text-[#EDE8E1]/18 uppercase tracking-wider"
            style={{ fontFamily: 'Space Mono, monospace', fontSize: '9px' }}
          >diagnóstico_completado</span>
        </div>

        <div className="text-center space-y-1.5 mb-5">
          <div className="flex items-center justify-center gap-2 text-[#EDE8E1]/65">
            <ClipboardCheck size={15} className="text-green-400" />
            <span
              className="font-bold text-sm tracking-wide"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}
            >Tu consulta está lista</span>
          </div>
          <p
            className="text-[#EDE8E1]/28"
            style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px' }}
          >Nuestro equipo te cotizará al instante</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <motion.button
            onClick={handleWhatsApp}
            className={cn(
              'flex-1 flex items-center justify-center gap-2.5 px-6 py-3.5',
              'bg-gradient-to-r from-green-700 to-green-600 hover:from-green-600 hover:to-green-500',
              'text-white font-bold uppercase tracking-wider',
              'shadow-[0_0_28px_rgba(34,197,94,0.2)] hover:shadow-[0_0_38px_rgba(34,197,94,0.3)]',
              'transition-all duration-280'
            )}
            style={{
              fontFamily: 'Rajdhani, sans-serif',
              fontSize: '12px',
              letterSpacing: '2.5px',
              clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)',
            }}
            whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}
          >
            <Send size={14} />
            Enviar por WhatsApp
          </motion.button>

          <motion.button
            onClick={onReset}
            className={cn(
              'flex items-center justify-center gap-2 px-5 py-3.5',
              'bg-[#EDE8E1]/[0.03] border border-[#EDE8E1]/[0.07] hover:bg-[#EDE8E1]/[0.06] hover:border-[#EDE8E1]/16',
              'text-[#EDE8E1]/45 hover:text-[#EDE8E1] font-semibold uppercase tracking-wider',
              'transition-all duration-200'
            )}
            style={{
              fontFamily: 'Rajdhani, sans-serif',
              fontSize: '12px',
              letterSpacing: '2px',
              clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)',
            }}
            whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}
          >
            <RotateCcw size={12} />
            Nueva
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────
export default function Simulator() {
  const sectionRef  = useRef(null);
  const isInView    = useInView(sectionRef, { once: true, margin: '-100px' });
  const debounceRef = useRef(null);

  const [userInput, setUserInput] = useState('');
  const [vehicle,   setVehicle]   = useState('');
  const [phase,     setPhase]     = useState('input');
  const [resultData, setResultData] = useState(null);
  const [liveHint,  setLiveHint]  = useState(null);

  const handleLiveSearch = useCallback((text) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!text || text.trim().length < 4) { setLiveHint(null); return; }
    debounceRef.current = setTimeout(() => {
      const r = searchMechanicalProblem(text);
      setLiveHint(r.found && r.confidence >= 25 ? r : null);
    }, 400);
  }, []);

  const handleInputChange = (e) => {
    setUserInput(e.target.value);
    handleLiveSearch(e.target.value);
  };

  const handleSubmit = () => {
    if (!userInput || userInput.trim().length < 4) return;
    const r = searchMechanicalProblem(userInput);
    if (r.found && r.confidence >= 15) {
      const area = getAreaFromProblem(r.problem) || 'DIAGNÓSTICO GENERAL';
      setResultData({ area, title: `Posible problema: ${r.problem.symptom}`, description: r.problem.advice });
    } else {
      setResultData({ area: 'DIAGNÓSTICO GENERAL', title: 'Cuéntanos más en el taller', description: 'Tu problema requiere evaluación presencial. Envíanos el detalle y te respondemos al instante.' });
    }
    setPhase('result');
  };

  const handleReset = () => {
    setUserInput(''); setVehicle(''); setResultData(null); setLiveHint(null); setPhase('input');
  };

  const handleKeyDown = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSubmit(); } };

  return (
    <section id="simulador" ref={sectionRef} className="relative py-24 sm:py-32 bg-[#050505] overflow-hidden">

      {/* Background decorations */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[650px] h-[380px] opacity-[0.11] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(220,38,38,0.3) 0%, transparent 65%)', filter: 'blur(55px)' }}
      />
      <div className="scan-line" />

      {/* Ghost section number */}
      <div
        className="absolute -top-4 right-4 md:right-8 pointer-events-none select-none"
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
        05
      </div>

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: -18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-px bg-gradient-to-r from-red-600 to-orange-500" />
            <span className="section-number">Inteligencia mecánica</span>
          </div>
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold tracking-tight leading-[0.9]"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            Simulador de{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">
              Diagnóstico
            </span>
          </h2>
          <p className="mt-4 max-w-lg text-[#EDE8E1]/38 font-sans text-base sm:text-lg leading-relaxed">
            Describe el problema de tu vehículo y nuestro motor de diagnóstico te ayudará a identificar la falla y contactar al taller al instante.
          </p>
          <div className="mt-8 h-px bg-gradient-to-r from-red-600/20 via-red-600/10 to-transparent" />
        </motion.div>

        {/* Main panel — terminal style */}
        <motion.div
          className="terminal-panel"
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {/* Terminal top bar */}
          <div className="terminal-header border-b border-[#EDE8E1]/[0.04]">
            <div className="terminal-dot bg-[#ff5f57]" />
            <div className="terminal-dot bg-[#febc2e]" />
            <div className="terminal-dot bg-[#28c840]" />
            <span
              className="ml-auto text-[#EDE8E1]/16 uppercase tracking-wider"
              style={{ fontFamily: 'Space Mono, monospace', fontSize: '9px' }}
            >
              viorels_motors — diagnóstico.exe
            </span>
          </div>

          <div className="p-6 sm:p-8">
            {/* Inner ambient glow */}
            <div className="absolute inset-0 pointer-events-none rounded-xl overflow-hidden">
              <div
                className="absolute inset-0"
                style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(220,38,38,0.03) 0%, transparent 50%)' }}
              />
            </div>

            <AnimatePresence mode="wait">

              {/* ── INPUT PHASE ── */}
              {phase === 'input' && (
                <motion.div
                  key="input"
                  className="relative space-y-5"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                >
                  {/* Label */}
                  <div className="flex items-center gap-2">
                    <span className="text-red-500/60" style={{ fontFamily: 'Space Mono, monospace', fontSize: '12px' }}>›</span>
                    <Wrench size={12} className="text-red-400" />
                    <span
                      className="text-red-400/75 uppercase"
                      style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px', letterSpacing: '0.3em' }}
                    >Describe tu problema</span>
                  </div>

                  {/* Textarea */}
                  <div className="relative">
                    <textarea
                      value={userInput}
                      onChange={handleInputChange}
                      onKeyDown={handleKeyDown}
                      placeholder="Ej: Mi carro vibra mucho al frenar y hace un ruido extraño cuando paso por baches..."
                      rows={5}
                      className={cn(
                        'w-full resize-none px-5 py-4',
                        'bg-[#EDE8E1]/[0.025] border border-[#EDE8E1]/[0.07]',
                        'text-[#EDE8E1]/82 text-sm leading-relaxed',
                        'placeholder:text-[#EDE8E1]/15',
                        'focus:outline-none focus:border-red-500/30 focus:ring-1 focus:ring-red-500/12',
                        'transition-all duration-300'
                      )}
                      style={{
                        fontFamily: 'Space Mono, monospace',
                        background: 'rgba(237,232,225,0.018)',
                        borderRadius: 0,
                      }}
                    />
                    <div
                      className="absolute bottom-3 right-3 text-[#EDE8E1]/10"
                      style={{ fontFamily: 'Space Mono, monospace', fontSize: '9px' }}
                    >
                      {userInput.length} chars
                    </div>
                  </div>

                  {/* Live hint */}
                  <AnimatePresence>
                    {liveHint && (
                      <motion.div
                        className="p-4 bg-gradient-to-r from-red-600/[0.06] to-orange-500/[0.03] border border-red-600/16"
                        style={{ clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)' }}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28 }}
                      >
                        <div className="flex items-start gap-3">
                          <Sparkles size={13} className="text-orange-400 flex-shrink-0 mt-0.5" />
                          <div>
                            <p
                              className="text-orange-400/70 uppercase mb-1"
                              style={{ fontFamily: 'Space Mono, monospace', fontSize: '9px', letterSpacing: '0.15em' }}
                            >
                              Diagnóstico detectado — {liveHint.confidence}% confianza
                            </p>
                            <p className="text-[#EDE8E1]/60 text-sm">{liveHint.problem.symptom}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Vehicle input */}
                  <div>
                    <label className="flex items-center gap-2 text-[#EDE8E1]/25 uppercase mb-2"
                      style={{ fontFamily: 'Space Mono, monospace', fontSize: '9px', letterSpacing: '0.3em' }}
                    >
                      <span className="text-red-500/45">›</span>
                      Tu vehículo (opcional)
                    </label>
                    <input
                      type="text"
                      value={vehicle}
                      onChange={(e) => setVehicle(e.target.value)}
                      placeholder="Ej: Toyota Hilux 2020"
                      className={cn(
                        'w-full px-5 py-3',
                        'bg-[#EDE8E1]/[0.025] border border-[#EDE8E1]/[0.07]',
                        'text-[#EDE8E1]/75 text-sm',
                        'placeholder:text-[#EDE8E1]/15',
                        'focus:outline-none focus:border-red-500/28 focus:ring-1 focus:ring-red-500/10',
                        'transition-all duration-300'
                      )}
                      style={{ fontFamily: 'Space Mono, monospace', fontSize: '12px', borderRadius: 0 }}
                    />
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="button"
                    onClick={handleSubmit}
                    disabled={!userInput || userInput.trim().length < 4}
                    className={cn(
                      'w-full flex items-center justify-center gap-2.5 px-6 py-4',
                      'font-bold uppercase tracking-wider transition-all duration-300 relative overflow-hidden',
                      userInput && userInput.trim().length >= 4
                        ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-[0_0_28px_rgba(230,57,70,0.25)] hover:shadow-[0_0_40px_rgba(230,57,70,0.38)] cursor-pointer'
                        : 'bg-[#EDE8E1]/[0.03] text-[#EDE8E1]/20 cursor-not-allowed'
                    )}
                    style={{
                      fontFamily: 'Rajdhani, sans-serif',
                      fontSize: '13px',
                      letterSpacing: '3px',
                      clipPath: 'polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)',
                    }}
                    whileHover={userInput && userInput.trim().length >= 4 ? { y: -2 } : {}}
                    whileTap={userInput && userInput.trim().length >= 4 ? { scale: 0.98 } : {}}
                  >
                    {userInput && userInput.trim().length >= 4 && <div className="shimmer-overlay" />}
                    <Search size={14} />
                    <span className="relative z-10">Diagnosticar →</span>
                  </motion.button>
                </motion.div>
              )}

              {/* ── RESULT PHASE ── */}
              {phase === 'result' && resultData && (
                <ResultCard
                  key="result"
                  userInput={userInput}
                  vehicle={vehicle}
                  area={resultData.area}
                  title={resultData.title}
                  description={resultData.description}
                  onReset={handleReset}
                />
              )}

            </AnimatePresence>
          </div>
        </motion.div>

        {/* Footer note */}
        <motion.p
          className="text-center text-[#EDE8E1]/18 mt-5 leading-relaxed"
          style={{ fontFamily: 'Space Mono, monospace', fontSize: '10px' }}
          initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.8 }}
        >
          * El diagnóstico es referencial. Para evaluación precisa, agenda tu cita.
        </motion.p>
      </div>
    </section>
  );
}
