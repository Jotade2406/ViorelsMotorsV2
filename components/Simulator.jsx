'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Search, AlertTriangle, CheckCircle, DollarSign, MessageCircle, Wrench, ChevronRight, Sparkles, Send } from 'lucide-react';
import { cn } from '@/lib/utils';
import { services, businessInfo } from '@/data/data';
import { searchMechanicalProblem, buildSimulatorMessage } from '@/lib/Semanticsearch';

function CalculatingAnimation() {
  return (
    <motion.div
      className="flex flex-col items-center justify-center py-10 gap-5"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="relative w-20 h-20">
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-red-500/30"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute inset-1 rounded-full border-2 border-transparent border-t-orange-400/60"
          animate={{ rotate: -360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute inset-3 rounded-full border border-dashed border-red-500/20"
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <Search size={22} className="text-red-400" />
          </motion.div>
        </div>
      </div>
      <div className="text-center space-y-2">
        <p className="text-white/80 font-bold text-base tracking-wide">
          Calculando
          <motion.span animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1.2, repeat: Infinity }}>
            ...
          </motion.span>
        </p>
        <p className="text-white/30 text-xs font-medium uppercase tracking-widest">
          Motor semántico activo
        </p>
      </div>
      <div className="flex gap-1.5">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            className="w-1.5 h-6 rounded-full bg-gradient-to-t from-red-600 to-orange-400"
            animate={{ scaleY: [0.4, 1.4, 0.4], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.12, ease: 'easeInOut' }}
          />
        ))}
      </div>
    </motion.div>
  );
}

function UrgencyBadge({ urgency }) {
  const config = {
    crítica: { color: 'from-red-600 to-red-500', border: 'border-red-500/50', text: 'text-red-300', label: 'CRÍTICA' },
    alta:    { color: 'from-red-600/80 to-orange-500/80', border: 'border-orange-500/40', text: 'text-orange-300', label: 'ALTA' },
    media:   { color: 'from-yellow-600/60 to-amber-500/60', border: 'border-yellow-500/30', text: 'text-yellow-300', label: 'MEDIA' },
    baja:    { color: 'from-green-600/50 to-emerald-500/50', border: 'border-green-500/30', text: 'text-green-300', label: 'BAJA' },
  };
  const c = config[urgency] || config.media;
  return (
    <span className={cn('inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[0.65rem] font-bold uppercase tracking-wider', `bg-gradient-to-r ${c.color} ${c.border} border ${c.text}`)}>
      <AlertTriangle size={10} />
      Urgencia: {c.label}
    </span>
  );
}

function ResultPanel({ result, userInput, vehicle, onReset }) {
  const problem = result.problem;
  const relatedService = services.find((s) => s.id === problem.relatedServiceId);

  const handleWhatsApp = () => {
    const msg = buildSimulatorMessage({ userInput, problem, vehicle });
    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/${businessInfo.whatsapp}?text=${encoded}`, '_blank');
  };

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Header del resultado */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <CheckCircle size={18} className="text-green-400" />
            <p className="text-sm font-bold text-green-400 uppercase tracking-wider">
              Diagnóstico encontrado
            </p>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white leading-tight">
            {problem.symptom}
          </h3>
        </div>
        <UrgencyBadge urgency={problem.urgency} />
      </div>

      {/* Tarjeta de precio estimado */}
      <div className={cn('relative rounded-2xl overflow-hidden p-6', 'bg-gradient-to-br from-white/[0.04] to-white/[0.02]', 'border border-white/[0.08]')}>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/30 to-transparent" />
        <div className="flex items-center gap-3 mb-4">
          <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', 'bg-gradient-to-br from-red-600/25 to-orange-500/15', 'border border-red-600/25')}>
            <DollarSign size={18} className="text-red-400" />
          </div>
          <div>
            <p className="text-xs font-semibold text-white/40 uppercase tracking-widest">Presupuesto estimado</p>
            <p className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">
              Bs. {problem.priceEstimate.min.toLocaleString('es-BO')} – {problem.priceEstimate.max.toLocaleString('es-BO')}
            </p>
          </div>
        </div>
        <p className="text-white/50 text-sm leading-relaxed">{problem.advice}</p>
        {/* Barra de confianza */}
        <div className="mt-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-white/30 uppercase tracking-wider">Confianza del diagnóstico</span>
            <span className="text-xs font-bold text-red-400">{result.confidence}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-white/[0.06] overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-red-600 to-orange-400"
              initial={{ width: 0 }}
              animate={{ width: `${result.confidence}%` }}
              transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{ boxShadow: '0 0 12px rgba(230,57,70,0.5)' }}
            />
          </div>
        </div>
      </div>

      {/* Servicio relacionado */}
      {relatedService && (
        <div className={cn('rounded-xl p-4 flex items-center gap-4', 'bg-white/[0.03] border border-white/[0.07]', 'hover:border-red-600/20 transition-colors duration-300')}>
          <img src={relatedService.image} alt={relatedService.title} className="w-16 h-16 rounded-xl object-cover border border-white/10" loading="lazy" />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-white/30 uppercase tracking-wider">Servicio recomendado</p>
            <p className="font-bold text-white text-sm mt-0.5">{relatedService.title}</p>
            <p className="text-white/40 text-xs mt-0.5">{relatedService.duration} · Garantía {relatedService.warranty}</p>
          </div>
          <ChevronRight size={16} className="text-white/20 flex-shrink-0" />
        </div>
      )}

      {/* Botones de acción */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <motion.button
          onClick={handleWhatsApp}
          className={cn('flex-1 flex items-center justify-center gap-2.5', 'px-6 py-4 rounded-xl', 'bg-gradient-to-r from-green-600 to-green-500', 'hover:from-green-500 hover:to-green-400', 'text-white font-bold text-sm uppercase tracking-wider', 'shadow-[0_0_30px_rgba(34,197,94,0.25)]', 'hover:shadow-[0_0_40px_rgba(34,197,94,0.35)]', 'transition-all duration-300')}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <MessageCircle size={18} />
          Agendar por WhatsApp
        </motion.button>
        <motion.button
          onClick={onReset}
          className={cn('px-6 py-4 rounded-xl', 'bg-white/[0.05] border border-white/10', 'hover:bg-white/[0.09] hover:border-white/20', 'text-white/60 hover:text-white font-semibold text-sm uppercase tracking-wider', 'transition-all duration-200')}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          Nueva consulta
        </motion.button>
      </div>
    </motion.div>
  );
}

export default function Simulator() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [userInput, setUserInput] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [phase, setPhase] = useState('input');
  const [result, setResult] = useState(null);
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
    setPhase('calculating');
    setTimeout(() => {
      const r = searchMechanicalProblem(userInput);
      setResult(r);
      setPhase(r.found ? 'result' : 'not-found');
    }, 2200);
  };

  const handleReset = () => {
    setUserInput('');
    setVehicle('');
    setResult(null);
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
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[350px] opacity-15 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, rgba(220,38,38,0.3) 0%, transparent 70%)', filter: 'blur(50px)' }} aria-hidden="true" />
      <motion.div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-600/20 to-transparent pointer-events-none" animate={isInView ? { top: ['0%', '100%', '0%'] } : {}} transition={{ duration: 14, repeat: Infinity, ease: 'linear' }} aria-hidden="true" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div className="text-center mb-14 space-y-4" initial={{ opacity: 0, y: -20 }} animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
          <p className="text-xs font-bold text-red-500 uppercase tracking-[0.3em]">Inteligencia mecánica</p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight">
            Simulador de{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">Presupuesto</span>
          </h2>
          <p className="max-w-lg mx-auto text-white/50 text-base sm:text-lg leading-relaxed">
            Describe el problema de tu vehículo y nuestro motor de diagnóstico te dará un presupuesto estimado al instante.
          </p>
        </motion.div>

        {/* Panel principal */}
        <motion.div
          className={cn('relative rounded-2xl overflow-hidden', 'bg-white/[0.02] backdrop-blur-xl', 'border border-white/[0.08]', 'p-6 sm:p-8')}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(220,38,38,0.04) 0%, transparent 50%)' }} aria-hidden="true" />

          <AnimatePresence mode="wait">
            {phase === 'input' && (
              <motion.div key="input-phase" className="relative space-y-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                {/* Label */}
                <div className="flex items-center gap-2 mb-1">
                  <Wrench size={14} className="text-red-400" />
                  <span className="text-xs font-bold text-white/40 uppercase tracking-widest">Describe tu problema</span>
                </div>

                {/* Textarea grande */}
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
                      className={cn('rounded-xl p-4', 'bg-gradient-to-r from-red-600/[0.08] to-orange-500/[0.05]', 'border border-red-600/20')}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex items-start gap-3">
                        <Sparkles size={16} className="text-orange-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-orange-400/80 uppercase tracking-wider mb-1">Posible diagnóstico detectado</p>
                          <p className="text-white/70 text-sm">{liveHint.problem.symptom}</p>
                          <p className="text-white/30 text-xs mt-1">
                            Confianza: {liveHint.confidence}% · Presiona Enter o el botón para ver el presupuesto completo
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Campo de vehículo (opcional) */}
                <div>
                  <label className="text-xs font-bold text-white/30 uppercase tracking-widest mb-2 block">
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

                {/* Botón de envío */}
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
                    Diagnosticar y Cotizar
                  </button>
                </motion.div>
              </motion.div>
            )}

            {phase === 'calculating' && (
              <motion.div key="calc-phase">
                <CalculatingAnimation />
              </motion.div>
            )}

            {phase === 'result' && result && result.found && (
              <ResultPanel
                key="result-phase"
                result={result}
                userInput={userInput}
                vehicle={vehicle}
                onReset={handleReset}
              />
            )}

            {phase === 'not-found' && (
              <motion.div
                key="notfound-phase"
                className="text-center py-10 space-y-5"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <div className={cn('w-16 h-16 rounded-2xl mx-auto flex items-center justify-center', 'bg-gradient-to-br from-yellow-600/20 to-amber-500/10', 'border border-yellow-500/25')}>
                  <AlertTriangle size={28} className="text-yellow-400" />
                </div>
                <h3 className="text-xl font-bold text-white">No encontramos un diagnóstico exacto</h3>
                <p className="text-white/45 text-sm max-w-md mx-auto leading-relaxed">
                  Intenta describir el problema con más detalle, o contáctanos directamente por WhatsApp para una evaluación personalizada.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                  <motion.a
                    href={`https://wa.me/${businessInfo.whatsapp}?text=${encodeURIComponent(`Hola, tengo un problema con mi vehículo: ${userInput}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn('inline-flex items-center justify-center gap-2', 'px-6 py-3.5 rounded-xl', 'bg-gradient-to-r from-green-600 to-green-500', 'text-white font-bold text-sm uppercase tracking-wider', 'shadow-[0_0_25px_rgba(34,197,94,0.25)]', 'transition-all duration-300')}
                    whileHover={{ y: -2 }}
                  >
                    <MessageCircle size={16} />
                    Contactar por WhatsApp
                  </motion.a>
                  <motion.button onClick={handleReset} className={cn('px-6 py-3.5 rounded-xl', 'bg-white/[0.05] border border-white/10', 'text-white/60 hover:text-white font-semibold text-sm uppercase tracking-wider', 'transition-all duration-200')} whileHover={{ y: -2 }}>
                    Intentar de nuevo
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Nota inferior */}
        <motion.p
          className="text-center text-white/20 text-xs mt-6 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.8 }}
        >
          * Los precios son referenciales en Bolivianos (Bs) y pueden variar según el modelo y estado del vehículo.
          El diagnóstico final se realiza presencialmente en nuestro taller.
        </motion.p>
      </div>
    </section>
  );
}