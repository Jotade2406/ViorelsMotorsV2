'use client';

import { useState, useRef, useCallback } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Search, Wrench, Sparkles, MessageCircle, RotateCcw, ClipboardCheck, Send } from 'lucide-react';
import { cn } from '@/lib/utils';
import { services, businessInfo } from '@/data/data';
import { searchMechanicalProblem } from '@/lib/Semanticsearch';

// ─── HELPERS ─────────────────────────────────────────────────────────────────

/**
 * Finds the service area name based on the detected problem's relatedServiceId.
 * Falls back to "DIAGNÓSTICO GENERAL" if nothing matches.
 */
function getAreaFromProblem(problem) {
  if (!problem || !problem.relatedServiceId) return null;
  const svc = services.find((s) => s.id === problem.relatedServiceId);
  return svc?.area || null;
}

/**
 * Builds the WhatsApp message for the simulator result.
 */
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

function ResultCard({ userInput, vehicle, problem, area, title, description, onReset }) {
  const handleWhatsApp = () => {
    const mensaje = buildWhatsAppMessage({ userInput, vehicle, area });
    const url = `https://wa.me/${businessInfo.whatsapp}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
  };

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* [1] Badge del área detectada */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1, duration: 0.4 }}
      >
        <span
          className={cn(
            'inline-block px-3.5 py-1.5 rounded-full',
            'text-[0.65rem] font-bold uppercase tracking-[0.12em]',
            'bg-gradient-to-r from-orange-500/15 to-amber-500/10',
            'text-orange-400 border border-orange-500/25'
          )}
        >
          {area}
        </span>
      </motion.div>

      {/* [2] Título del diagnóstico */}
      <motion.h3
        className="text-xl sm:text-2xl font-heading font-black tracking-tight text-white leading-tight"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: 0.45 }}
      >
        {title}
      </motion.h3>

      {/* [3] Descripción corta del síntoma interpretado */}
      <motion.p
        className="text-gray-300 font-sans text-sm leading-relaxed max-w-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.26, duration: 0.4 }}
      >
        {description}
      </motion.p>

      {/* [4] Bloque de acción principal */}
      <motion.div
        className={cn(
          'relative rounded-2xl overflow-hidden p-6 sm:p-7',
          'bg-gradient-to-br from-white/[0.05] to-white/[0.02]',
          'border border-white/[0.08]'
        )}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.34, duration: 0.5 }}
      >
        {/* Glow top edge */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/30 to-transparent" />

        <div className="text-center space-y-2 mb-6">
          <div className="flex items-center justify-center gap-2 text-white/80">
            <ClipboardCheck size={18} className="text-green-400" />
            <span className="font-bold text-sm tracking-wide">Tu consulta está lista</span>
          </div>
          <p className="text-white/40 text-xs">
            Nuestro equipo te cotizará al instante
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          {/* Botón WhatsApp */}
          <motion.button
            onClick={handleWhatsApp}
            className={cn(
              'flex-1 flex items-center justify-center gap-2.5',
              'px-6 py-4 rounded-xl',
              'bg-gradient-to-r from-green-600 to-green-500',
              'hover:from-green-500 hover:to-green-400',
              'text-white font-bold text-sm uppercase tracking-wider',
              'shadow-[0_0_30px_rgba(34,197,94,0.25)]',
              'hover:shadow-[0_0_40px_rgba(34,197,94,0.35)]',
              'transition-all duration-300'
            )}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <Send size={16} />
            Enviar por WhatsApp
          </motion.button>

          {/* Botón Nueva Consulta */}
          <motion.button
            onClick={onReset}
            className={cn(
              'flex items-center justify-center gap-2',
              'px-6 py-4 rounded-xl',
              'bg-white/[0.05] border border-white/10',
              'hover:bg-white/[0.09] hover:border-white/20',
              'text-white/60 hover:text-white font-semibold text-sm uppercase tracking-wider',
              'transition-all duration-200'
            )}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <RotateCcw size={14} />
            Nueva Consulta
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── COMPONENTE PRINCIPAL ────────────────────────────────────────────────────

export default function Simulator() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [userInput, setUserInput] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [phase, setPhase] = useState('input'); // 'input' | 'result'
  const [resultData, setResultData] = useState(null);
  const debounceRef = useRef(null);
  const [liveHint, setLiveHint] = useState(null);

  const handleLiveSearch = useCallback((text) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!text || text.trim().length < 4) {
      setLiveHint(null);
      return;
    }
    debounceRef.current = setTimeout(() => {
      const r = searchMechanicalProblem(text);
      if (r.found && r.confidence >= 25) {
        setLiveHint(r);
      } else {
        setLiveHint(null);
      }
    }, 400);
  }, []);

  const handleInputChange = (e) => {
    const val = e.target.value;
    setUserInput(val);
    handleLiveSearch(val);
  };

  const handleSubmit = () => {
    if (!userInput || userInput.trim().length < 4) return;

    const r = searchMechanicalProblem(userInput);

    if (r.found && r.confidence >= 15) {
      // Detected a specific problem
      const area = getAreaFromProblem(r.problem) || 'DIAGNÓSTICO GENERAL';
      setResultData({
        area,
        title: `Posible problema: ${r.problem.symptom}`,
        description: r.problem.advice,
      });
    } else {
      // Nothing detected with sufficient confidence
      setResultData({
        area: 'DIAGNÓSTICO GENERAL',
        title: 'Cuéntanos más en el taller',
        description:
          'Tu problema requiere evaluación presencial. Envíanos el detalle y te respondemos al instante.',
      });
    }

    setPhase('result');
  };

  const handleReset = () => {
    setUserInput('');
    setVehicle('');
    setResultData(null);
    setLiveHint(null);
    setPhase('input');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <section id="simulador" ref={sectionRef} className="relative py-24 sm:py-32 bg-[#050505] overflow-hidden">
      {/* Background decorations */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] opacity-15 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(220,38,38,0.3) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-600/20 to-transparent pointer-events-none"
        animate={isInView ? { top: ['0%', '100%', '0%'] } : {}}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        aria-hidden="true"
      />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-14 space-y-4"
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-bold text-red-500 uppercase tracking-[0.3em]">Inteligencia mecánica</p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-black tracking-tight text-white">
            Simulador de{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">
              Diagnóstico
            </span>
          </h2>
          <p className="max-w-lg mx-auto text-gray-300 font-sans text-base sm:text-lg leading-relaxed">
            Describe el problema de tu vehículo y nuestro motor de diagnóstico te ayudará a identificar la falla y contactar al taller al instante.
          </p>
        </motion.div>

        {/* Main panel */}
        <motion.div
          className={cn(
            'relative rounded-2xl overflow-hidden',
            'bg-white/[0.02] backdrop-blur-xl',
            'border border-white/[0.08]',
            'p-6 sm:p-8'
          )}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(220,38,38,0.04) 0%, transparent 50%)' }}
            aria-hidden="true"
          />

          <AnimatePresence mode="wait">
            {/* ── ESTADO 1: Formulario ── */}
            {phase === 'input' && (
              <motion.div
                key="input-phase"
                className="relative space-y-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {/* Label */}
                <div className="flex items-center gap-2 mb-1">
                  <Wrench size={14} className="text-red-400" />
                  <span className="text-xs font-bold text-white/40 uppercase tracking-widest">Describe tu problema</span>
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
                      'w-full resize-none rounded-xl px-5 py-4',
                      'bg-white/[0.04] border border-white/[0.1]',
                      'text-white/90 text-base leading-relaxed',
                      'placeholder:text-white/20',
                      'focus:outline-none focus:border-red-500/40 focus:ring-1 focus:ring-red-500/20',
                      'transition-all duration-300'
                    )}
                    style={{ fontFamily: "'Barlow', sans-serif" }}
                  />
                  <div className="absolute bottom-3 right-3 text-xs text-white/15 font-mono">
                    {userInput.length} caracteres
                  </div>
                </div>

                {/* Live hint */}
                <AnimatePresence>
                  {liveHint && (
                    <motion.div
                      className={cn(
                        'rounded-xl p-4',
                        'bg-gradient-to-r from-red-600/[0.08] to-orange-500/[0.05]',
                        'border border-red-600/20'
                      )}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex items-start gap-3">
                        <Sparkles size={16} className="text-orange-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-orange-400/80 uppercase tracking-wider mb-1">
                            Posible diagnóstico detectado
                          </p>
                          <p className="text-white/70 text-sm">{liveHint.problem.symptom}</p>
                          <p className="text-white/30 text-xs mt-1">
                            Confianza: {liveHint.confidence}% · Presiona Enter o el botón para continuar
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Vehicle input (optional) */}
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">
                    Tu vehículo (opcional)
                  </label>
                  <input
                    type="text"
                    value={vehicle}
                    onChange={(e) => setVehicle(e.target.value)}
                    placeholder="Ej: Toyota Hilux 2020"
                    className={cn(
                      'w-full rounded-xl px-5 py-3',
                      'bg-white/[0.04] border border-white/[0.1]',
                      'text-white/90 text-sm',
                      'placeholder:text-white/20',
                      'focus:outline-none focus:border-red-500/40 focus:ring-1 focus:ring-red-500/20',
                      'transition-all duration-300'
                    )}
                    style={{ fontFamily: "'Barlow', sans-serif" }}
                  />
                </div>

                {/* Submit button */}
                <motion.div
                  whileHover={userInput && userInput.trim().length >= 4 ? { y: -2 } : {}}
                  whileTap={userInput && userInput.trim().length >= 4 ? { scale: 0.98 } : {}}
                >
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={!userInput || userInput.trim().length < 4}
                    className={cn(
                      'w-full flex items-center justify-center gap-2.5',
                      'px-6 py-4 rounded-xl',
                      'font-bold text-sm uppercase tracking-wider',
                      'transition-all duration-300',
                      userInput && userInput.trim().length >= 4
                        ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-[0_0_30px_rgba(230,57,70,0.3)] hover:shadow-[0_0_40px_rgba(230,57,70,0.45)] cursor-pointer'
                        : 'bg-white/[0.06] text-white/25 cursor-not-allowed'
                    )}
                  >
                    <Search size={16} />
                    Diagnosticar →
                  </button>
                </motion.div>
              </motion.div>
            )}

            {/* ── ESTADO 2: Resultado + Acción directa ── */}
            {phase === 'result' && resultData && (
              <ResultCard
                key="result-phase"
                userInput={userInput}
                vehicle={vehicle}
                problem={resultData}
                area={resultData.area}
                title={resultData.title}
                description={resultData.description}
                onReset={handleReset}
              />
            )}
          </AnimatePresence>
        </motion.div>

        {/* Footer note */}
        <motion.p
          className="text-center text-gray-400 font-sans text-xs mt-6 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.8 }}
        >
          * El diagnóstico es referencial basado en los síntomas descritos.
          Para una evaluación precisa, agenda tu cita en nuestro taller.
        </motion.p>
      </div>
    </section>
  );
}