import React, { useState } from 'react';
import { useDatabase } from '../services/database';
import { CalendarEvent, CalendarEventType } from '../types';
import {
  Calendar as CalendarIcon,
  Plus,
  Filter,
  ChevronLeft,
  ChevronRight,
  Clock,
  User,
  Trash2,
  CheckCircle,
  Tag,
  MapPin,
  CalendarDays,
  CalendarRange
} from 'lucide-react';

interface CalendarProps {
  onEditEvent: (event: CalendarEvent) => void;
  openCreateEventModal: () => void;
}

export default function Calendar({ onEditEvent, openCreateEventModal }: CalendarProps) {
  const { calendar, deleteCalendarEvent } = useDatabase();
  const [currentView, setCurrentView] = useState<'month' | 'week' | 'day'>('month');
  const [currentDate, setCurrentDate] = useState(new Date('2026-06-15')); // Fixed around seed data
  const [typeFilter, setTypeFilter] = useState('all');

  const EVENT_TYPES_LABELS: Record<CalendarEventType, string> = {
    entrega_projeto: 'Entrega de Projeto',
    follow_up: 'Follow-up Comercial',
    reuniao: 'Reunião Diagnóstico',
    cobranca_pagamento: 'Vencimento Fatura',
    producao_imagem: 'Produzir Mockup',
    envio_proposta: 'Proposta Comercial',
    pos_venda: 'Pós-Venda Coleta'
  };

  const EVENT_COLORS: Record<CalendarEventType, string> = {
    entrega_projeto: 'bg-emerald-500/10 text-emerald-400 border-l-emerald-500 border border-slate-800',
    follow_up: 'bg-amber-500/10 text-amber-500 border-l-amber-500 border border-slate-800',
    reuniao: 'bg-blue-500/10 text-blue-400 border-l-blue-500 border border-slate-800',
    cobranca_pagamento: 'bg-red-500/10 text-red-400 border-l-red-500 border border-slate-800',
    producao_imagem: 'bg-pink-500/10 text-pink-400 border-l-pink-500 border border-slate-800',
    envio_proposta: 'bg-purple-500/10 text-purple-400 border-l-purple-500 border border-slate-800',
    pos_venda: 'bg-teal-500/10 text-teal-400 border-l-teal-500 border border-slate-800'
  };

  // Filter lists
  const filteredEvents = calendar.filter(ev => {
    return typeFilter === 'all' || ev.event_type === typeFilter;
  });

  // Calculate Month stats
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 15));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 15));
  };

  const handleDelete = (id: string, title: string) => {
    if (confirm(`Remover o agendamento de compromisso "${title}"?`)) {
      deleteCalendarEvent(id);
    }
  };

  // Generate days in month for grid view (June 2026 focus)
  const firstDayOfMonth = new Date(year, month, 1);
  const startDayIndex = firstDayOfMonth.getDay(); // 0 is Sunday, etc
  const totalDays = new Date(year, month + 1, 0).getDate();

  const daysArray = [];
  // Fill leading empty padding blocks
  for (let i = 0; i < startDayIndex; i++) {
    daysArray.push(null);
  }
  // Fill real days numbers
  for (let d = 1; d <= totalDays; d++) {
    daysArray.push(d);
  }

  const MONTH_LABELS = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  return (
    <div className="space-y-6 font-sans">
      {/* Header and Add Action */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 tracking-tight">Agenda Operacional</h1>
          <p className="text-slate-400 text-sm">Cronograma unificado de reuniões digitais de diagnóstico, entregas e follow-ups de cobrança.</p>
        </div>
        <button
          onClick={openCreateEventModal}
          className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-900/30 hover:shadow-blue-900/40 hover:-translate-y-0.5 active:translate-y-0"
        >
          <Plus className="w-4.5 h-4.5" />
          Agendar Compromisso
        </button>
      </div>

      {/* Control Navigation bar */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex flex-col md:flex-row justify-between items-center gap-4 shadow-md">
        
        {/* Month switcher */}
        <div className="flex items-center gap-3">
          <button
            onClick={handlePrevMonth}
            className="bg-slate-950 hover:bg-slate-800 text-slate-300 p-2 rounded-lg border border-slate-850 cursor-pointer"
          >
            <ChevronLeft className="w-4.5 h-4.5" />
          </button>
          
          <span className="text-sm font-bold text-white min-w-[120px] text-center font-mono">
            {MONTH_LABELS[month]} de {year}
          </span>

          <button
            onClick={handleNextMonth}
            className="bg-slate-950 hover:bg-slate-800 text-slate-300 p-2 rounded-lg border border-slate-850 cursor-pointer"
          >
            <ChevronRight className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* View Switcer and Categories filter */}
        <div className="flex flex-wrap items-center gap-3">
          
          {/* Categories selector */}
          <div className="flex items-center gap-2 bg-slate-950 border border-slate-850 px-3 py-1.5 rounded-xl text-xs">
            <Filter className="w-3.5 h-3.5 text-blue-400" />
            <select
              value={typeFilter}
              onChange={e => setTypeFilter(e.target.value)}
              className="bg-transparent text-slate-350 outline-none border-none cursor-pointer pr-4 font-medium"
            >
              <option value="all" className="bg-slate-900 text-white">Todos os Compromissos</option>
              {Object.entries(EVENT_TYPES_LABELS).map(([k, label]) => (
                <option key={k} value={k} className="bg-slate-900 text-white">{label}</option>
              ))}
            </select>
          </div>

          {/* Tab views switcher */}
          <div className="bg-slate-950 p-1 rounded-xl border border-slate-850 flex items-center shrink-0">
            {['month', 'week', 'day'].map((vw) => (
              <button
                key={vw}
                onClick={() => setCurrentView(vw as 'month' | 'week' | 'day')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all cursor-pointer
                  ${currentView === vw
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                  }`}
              >
                {vw === 'month' ? 'Mês' : vw === 'week' ? 'Semana' : 'Dia'}
              </button>
            ))}
          </div>

        </div>

      </div>

      {/* Grid of Views */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Calendars Visual Grid (Displays June 2026) */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-md lg:col-span-2">
          {currentView === 'month' ? (
            <div className="space-y-4">
              {/* Day headers */}
              <div className="grid grid-cols-7 text-center text-[10px] font-bold text-slate-500 uppercase tracking-widest pb-2 border-b border-slate-800">
                <span>Dom</span>
                <span>Seg</span>
                <span>Ter</span>
                <span>Qua</span>
                <span>Qui</span>
                <span>Sex</span>
                <span>Sáb</span>
              </div>

              {/* Grid block days */}
              <div className="grid grid-cols-7 gap-2.5">
                {daysArray.map((dayNum, idx) => {
                  if (dayNum === null) {
                    return <div key={`empty-${idx}`} className="h-20 bg-slate-950/20 rounded-lg border border-slate-950/40 opacity-20" />;
                  }

                  // Find events on this day
                  const formattedDay = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
                  const dayEvents = filteredEvents.filter(ev => {
                    const eventDateStr = ev.start_date.split('T')[0];
                    return eventDateStr === formattedDay;
                  });

                  // Highlight current day equivalent June 15
                  const isCurrentDayMatch = dayNum === 15;

                  return (
                    <div
                      key={`day-${dayNum}`}
                      className={`h-22 p-2.5 rounded-xl border flex flex-col justify-between transition-all group overflow-hidden
                        ${isCurrentDayMatch
                          ? 'bg-blue-600/5 border-blue-500/40 text-white font-black'
                          : 'bg-slate-950 border-slate-850/80 hover:border-slate-750 text-slate-400'
                        }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-[11px] font-mono leading-none">{dayNum}</span>
                        {dayEvents.length > 0 && (
                          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                        )}
                      </div>

                      {/* Micro event dots list */}
                      <div className="space-y-1 overflow-hidden pointer-events-none mt-1">
                        {dayEvents.slice(0, 2).map(ev => (
                          <div
                            key={ev.id}
                            className="text-[8px] font-semibold py-0.2 px-1 rounded truncate uppercase leading-none text-slate-200"
                            style={{
                              backgroundColor: ev.event_type === 'entrega_projeto' ? '#10b98120' : ev.event_type === 'reuniao' ? '#3b82f620' : '#f59e0b20',
                              color: ev.event_type === 'entrega_projeto' ? '#34d399' : ev.event_type === 'reuniao' ? '#60a5fa' : '#fbbf24'
                            }}
                          >
                            {ev.title}
                          </div>
                        ))}
                        {dayEvents.length > 2 && (
                          <div className="text-[7.5px] text-slate-500 pl-1 font-mono font-bold">+ {dayEvents.length - 2} mais</div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            // Weekly or daily simple schedule layout placeholders
            <div className="py-20 text-center text-xs text-slate-500 font-medium">
              <CalendarRange className="w-10 h-10 text-slate-700 mx-auto mb-3" />
              Esta visualização compactador está otimizada no painel de lista detalhada à direita.
              <p className="mt-1 text-slate-600 text-[11px]">Selecione a guia "Mês" para acompanhar a visão global de Junho de 2026.</p>
            </div>
          )}
        </div>

        {/* Right Side: Detailed Event Ledger lists */}
        <div className="space-y-5">
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-md">
            <h3 className="font-bold text-slate-200 uppercase tracking-widest text-[10px] border-b border-slate-850 pb-2 mb-4">
              Compromissos Agendados ({filteredEvents.length})
            </h3>

            {filteredEvents.length === 0 ? (
              <p className="text-xs text-slate-500 italic text-center py-6">Nenhum compromisso marcado para este filtro.</p>
            ) : (
              <div className="space-y-3 max-h-[55vh] overflow-y-auto pr-1">
                {filteredEvents.map(event => {
                  const evDate = new Date(event.start_date);
                  const timeStr = evDate.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
                  const dateStr = evDate.toLocaleDateString('pt-BR');

                  return (
                    <div
                      key={event.id}
                      className={`p-3.5 rounded-xl border flex flex-col justify-between space-y-3 transition hover:border-slate-700 ${EVENT_COLORS[event.event_type] || 'bg-slate-900 border-slate-800 text-slate-300'}`}
                    >
                      {/* Event header info */}
                      <div>
                        <div className="flex justify-between items-start">
                          <span className="text-[8px] font-bold uppercase tracking-wider block">
                            {EVENT_TYPES_LABELS[event.event_type] || event.event_type}
                          </span>

                          <div className="flex gap-1.5 opacity-85 hover:opacity-100">
                            <button
                              onClick={() => onEditEvent(event)}
                              className="text-slate-400 hover:text-white cursor-pointer"
                              title="Editar"
                            >
                              <Tag className="w-3 h-3 text-slate-500" />
                            </button>
                            <button
                              onClick={() => handleDelete(event.id, event.title)}
                              className="text-slate-400 hover:text-red-400 cursor-pointer"
                              title="Remover"
                            >
                              <Trash2 className="w-3 h-3 text-slate-500" />
                            </button>
                          </div>
                        </div>

                        <h4 className="font-bold text-slate-100 text-xs mt-1 leading-tight">{event.title}</h4>
                        {event.description && <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">{event.description}</p>}
                      </div>

                      {/* Event metadata footer */}
                      <div className="flex justify-between items-center border-t border-slate-800/60 pt-2 text-[9.5px] text-slate-400 font-mono">
                        <span className="flex items-center gap-1">
                          <User className="w-3.5 h-3.5 text-slate-500" />
                          {event.related_client}
                        </span>

                        <span className="flex items-center gap-1 font-bold text-slate-300">
                          <Clock className="w-3.5 h-3.5 text-slate-500" />
                          {dateStr} às {timeStr}
                        </span>
                      </div>

                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
