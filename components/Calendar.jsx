'use client';

import { useState, useRef, useMemo } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, CalendarDays, MessageCircle, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import { availableTimeSlots, services, businessInfo } from '@/data/data';

const DAYS_ES = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const MONTHS_ES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay();
}

export default function Calendar() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedService, setSelectedService] = useState('');
  const [clientName, setClientName] = useState('');

  const daysInMonth = useMemo(() => getDaysInMonth(currentYear, currentMonth), [currentYear, currentMonth]);
  const firstDay = useMemo(() => getFirstDayOfMonth(currentYear, currentMonth), [currentYear, currentMonth]);

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
    setSelectedDate(null);
    setSelectedTime(null);
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
    setSelectedDate(null);
    setSelectedTime(null);
  };

  const isDisabled = (day) => {
    const d = new Date(currentYear, currentMonth, day);
    if (d.getDay() === 0) return true;
    const t = new Date();
    t.setHours(0, 0, 0, 0);
    return d < t;
  };

  const isToday = (day) => {
    return day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();
  };

  const handleSelectDate = (day) => {
    if (isDisabled(day)) return;
    setSelectedDate(day);
    setSelectedTime(null);
  };

  const formatSelectedDate = () => {
    if (!selectedDate) return '';
    return `${selectedDate} de ${MONTHS_ES[currentMonth]} ${currentYear}`;
  };

  const handleConfirm = () => {
    if (!selectedDate || !selectedTime) return;
    const slot = availableTimeSlots.find((s) => s.id === selectedTime);
    const svc = services.find((s) => s.id === selectedService);
    const lines = ['¡Hola! Quiero agendar una cita en Viorels Motors.', ''];
    if (clientName) lines.push(`👤 *Nombre:* ${clientName}`);
    if (svc) lines.push(`🔧 *Servicio:* ${svc.title}`);
    lines.push(`📅 *Fecha:* ${formatSelectedDate()}`);
    if (slot) lines.push(`🕐 *Hora:* ${slot.label}`);
    lines.push('', '¿Pueden confirmar disponibilidad?');
    const msg = encodeURIComponent(lines.join('\n'));
    window.open(`https://wa.me/${businessInfo.whatsapp}?text=${msg}`, '_blank');
  };

  const emptyCells = Array.from({ length: firstDay }, (_, i) => i);
  const dayCells = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <section id="calendario" ref={sectionRef} className="relative py-24 sm:py-32 bg-[#050505] overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] opacity-10 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(220,38,38,0.25) 0%, transparent 60%)', filter: 'blur(80px)' }} aria-hidden="true" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div className="text-center mb-14 space-y-4" initial={{ opacity: 0, y: -20 }} animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
          <p className="text-xs font-bold text-red-500 uppercase tracking-[0.3em]">Reserva tu espacio</p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight">
            Agenda tu{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">Cita</span>
          </h2>
          <p className="max-w-lg mx-auto text-white/50 text-base sm:text-lg leading-relaxed">
            Selecciona fecha y hora disponible. Confirmaremos tu cita por WhatsApp al instante.
          </p>
        </motion.div>

        <motion.div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 lg:gap-8" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }} transition={{ duration: 0.7, delay: 0.2 }}>

          {/* Calendario */}
          <div className={cn('rounded-2xl overflow-hidden p-6 sm:p-8', 'bg-white/[0.02] backdrop-blur-xl', 'border border-white/[0.08]')}>
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {/* Nav del mes */}
            <div className="flex items-center justify-between mb-6">
              <button onClick={handlePrevMonth} className={cn('w-10 h-10 rounded-xl flex items-center justify-center', 'bg-white/[0.05] border border-white/10', 'hover:bg-white/[0.1] hover:border-red-500/30', 'text-white/50 hover:text-white transition-all duration-200')} aria-label="Mes anterior">
                <ChevronLeft size={18} />
              </button>
              <div className="text-center">
                <h3 className="text-xl font-black text-white">{MONTHS_ES[currentMonth]}</h3>
                <p className="text-xs text-white/30 font-mono">{currentYear}</p>
              </div>
              <button onClick={handleNextMonth} className={cn('w-10 h-10 rounded-xl flex items-center justify-center', 'bg-white/[0.05] border border-white/10', 'hover:bg-white/[0.1] hover:border-red-500/30', 'text-white/50 hover:text-white transition-all duration-200')} aria-label="Mes siguiente">
                <ChevronRight size={18} />
              </button>
            </div>

            {/* Días de la semana */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {DAYS_ES.map((d) => (
                <div key={d} className="text-center text-[0.65rem] font-bold text-white/25 uppercase tracking-widest py-2">
                  {d}
                </div>
              ))}
            </div>

            {/* Grid de días */}
            <div className="grid grid-cols-7 gap-1">
              {emptyCells.map((i) => (
                <div key={`empty-${i}`} className="aspect-square" />
              ))}
              {dayCells.map((day) => {
                const disabled = isDisabled(day);
                const selected = selectedDate === day;
                const todayMark = isToday(day);
                return (
                  <motion.button
                    key={day}
                    onClick={() => handleSelectDate(day)}
                    disabled={disabled}
                    className={cn(
                      'aspect-square rounded-xl flex items-center justify-center',
                      'text-sm font-mono font-semibold transition-all duration-200',
                      'border border-transparent',
                      'focus:outline-none',
                      disabled && 'text-white/10 cursor-not-allowed',
                      !disabled && !selected && 'text-white/60 hover:text-white hover:border-red-500/30 hover:bg-white/[0.05] cursor-pointer',
                      selected && 'bg-gradient-to-br from-red-600 to-orange-500 text-white font-bold border-transparent shadow-[0_0_20px_rgba(230,57,70,0.4)]',
                      todayMark && !selected && 'border-red-500/40 text-red-400'
                    )}
                    whileHover={!disabled ? { scale: 1.08 } : {}}
                    whileTap={!disabled ? { scale: 0.95 } : {}}
                  >
                    {day}
                  </motion.button>
                );
              })}
            </div>

            {/* Leyenda */}
            <div className="flex items-center gap-5 mt-5 pt-4 border-t border-white/[0.06]">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-gradient-to-br from-red-600 to-orange-500" />
                <span className="text-[0.65rem] text-white/30 font-medium">Seleccionado</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm border border-red-500/40" />
                <span className="text-[0.65rem] text-white/30 font-medium">Hoy</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-sm bg-white/10" />
                <span className="text-[0.65rem] text-white/30 font-medium">No disponible</span>
              </div>
            </div>
          </div>

          {/* Panel lateral */}
          <div className="space-y-5">
            {/* Fecha seleccionada */}
            <div className={cn('rounded-2xl p-5', 'bg-white/[0.02] border border-white/[0.08]')}>
              <div className="flex items-center gap-2 mb-3">
                <CalendarDays size={14} className="text-red-400" />
                <span className="text-xs font-bold text-white/40 uppercase tracking-widest">Fecha</span>
              </div>
              <p className={cn('text-lg font-bold', selectedDate ? 'text-white' : 'text-white/20')}>
                {selectedDate ? formatSelectedDate() : 'Selecciona un día'}
              </p>
            </div>

            {/* Horarios */}
            {selectedDate && (
              <motion.div className={cn('rounded-2xl p-5', 'bg-white/[0.02] border border-white/[0.08]')} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                <div className="flex items-center gap-2 mb-3">
                  <Clock size={14} className="text-orange-400" />
                  <span className="text-xs font-bold text-white/40 uppercase tracking-widest">Horario</span>
                </div>
                <div className="grid grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1">
                  {availableTimeSlots.map((slot) => (
                    <button
                      key={slot.id}
                      onClick={() => slot.available && setSelectedTime(slot.id)}
                      disabled={!slot.available}
                      className={cn(
                        'px-3 py-2.5 rounded-lg text-xs font-mono font-semibold transition-all duration-200',
                        'border',
                        !slot.available && 'bg-white/[0.02] border-white/[0.04] text-white/15 cursor-not-allowed line-through',
                        slot.available && selectedTime !== slot.id && 'bg-white/[0.04] border-white/[0.08] text-white/60 hover:border-red-500/30 hover:text-white cursor-pointer',
                        selectedTime === slot.id && 'bg-gradient-to-r from-red-600/20 to-orange-500/15 border-red-500/40 text-red-400 shadow-[0_0_12px_rgba(230,57,70,0.2)]'
                      )}
                    >
                      {slot.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Servicio */}
            {selectedTime && (
              <motion.div className={cn('rounded-2xl p-5', 'bg-white/[0.02] border border-white/[0.08]')} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                <label className="text-xs font-bold text-white/40 uppercase tracking-widest mb-2 block">Servicio (opcional)</label>
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className={cn('w-full rounded-lg px-3 py-2.5 text-sm', 'bg-white/[0.05] border border-white/[0.1]', 'text-white/80 focus:outline-none focus:border-red-500/40', 'transition-all duration-200')}
                  style={{ fontFamily: "'Barlow', sans-serif" }}
                >
                  <option value="" className="bg-[#151515]">Seleccionar servicio...</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.id} className="bg-[#151515]">{s.title}</option>
                  ))}
                </select>

                <label className="text-xs font-bold text-white/40 uppercase tracking-widest mb-2 block mt-4">Tu nombre (opcional)</label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Ej: Juan Pérez"
                  className={cn('w-full rounded-lg px-3 py-2.5 text-sm', 'bg-white/[0.05] border border-white/[0.1]', 'text-white/80 placeholder:text-white/20', 'focus:outline-none focus:border-red-500/40', 'transition-all duration-200')}
                  style={{ fontFamily: "'Barlow', sans-serif" }}
                />
              </motion.div>
            )}

            {/* Botón confirmar */}
            {selectedDate && selectedTime && (
              <motion.button
                onClick={handleConfirm}
                className={cn('w-full flex items-center justify-center gap-2.5', 'px-6 py-4 rounded-xl', 'bg-gradient-to-r from-green-600 to-green-500', 'hover:from-green-500 hover:to-green-400', 'text-white font-bold text-sm uppercase tracking-wider', 'shadow-[0_0_30px_rgba(34,197,94,0.25)]', 'hover:shadow-[0_0_40px_rgba(34,197,94,0.35)]', 'transition-all duration-300')}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <MessageCircle size={18} />
                Confirmar por WhatsApp
              </motion.button>
            )}

            {/* Info del taller */}
            <div className={cn('rounded-2xl p-5', 'bg-white/[0.02] border border-white/[0.08]', 'space-y-3')}>
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-red-400" />
                <span className="text-xs text-white/50">{businessInfo.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-orange-400" />
                <span className="text-xs text-white/50">{businessInfo.schedule}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}