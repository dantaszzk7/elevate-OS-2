import React, { useState } from 'react';
import { useDatabase } from '../services/database';
import { Lead } from '../types';
import {
  ChevronLeft,
  User,
  Phone,
  Instagram,
  MapPin,
  Calendar,
  Briefcase,
  Layers,
  Copy,
  Plus,
  Send,
  MessageSquare,
  AlertCircle,
  TrendingDown,
  Check,
  CheckCircle,
  ExternalLink,
  ChevronRight,
  Sparkles,
  FileText
} from 'lucide-react';

interface LeadDetailsProps {
  leadId: string;
  onNavigate: (page: string, params?: any) => void;
  openCreateProposalModalForLead: (lead: Lead) => void;
}

export default function LeadDetails({
  leadId,
  onNavigate,
  openCreateProposalModalForLead
}: LeadDetailsProps) {
  const {
    leads,
    copies,
    niches,
    updateLead,
    changeLeadStatus,
    sendWhatsAppMessage,
    addProject
  } = useDatabase();

  const [newLog, setNewLog] = useState('');

  // Fetch matched lead
  const lead = leads.find(l => l.id === leadId);

  if (!lead) {
    return (
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-xl text-center font-sans space-y-4">
        <AlertCircle className="w-12 h-12 text-amber-500 mx-auto" />
        <h2 className="text-xl font-bold text-white">Lead não localizado</h2>
        <p className="text-slate-400 text-sm">O cliente solicitado pode ter sido deletado ou movido do CRM.</p>
        <button
          onClick={() => onNavigate('crm')}
          className="bg-slate-800 text-white px-4 py-2 rounded-lg text-xs"
        >
          Voltar para CRM
        </button>
      </div>
    );
  }

  // Find linked copy text
  const matchedCopy = copies.find(c => c.niche === lead.niche || c.id === lead.copy_id) || copies[0];
  const matchedNiche = niches.find(n => n.name.toLowerCase() === lead.niche.toLowerCase());

  // Format parameterized message text
  const rawCopyMessage = matchedCopy ? matchedCopy.message : '';
  const formattedCopyMessage = rawCopyMessage
    .replace(/{client}/g, lead.responsible_name)
    .replace(/{company}/g, lead.company_name)
    .replace(/{service}/g, lead.offered_service)
    .replace(/{niche}/g, lead.niche);

  const statusLabels: Record<string, string> = {
    novo_lead: 'Novo Lead',
    imagem_criada: 'Imagem Mapeada',
    mensagem_enviada: 'Abordado',
    respondeu: 'Respondeu Chat',
    interessado: 'Interessante / Call',
    proposta_enviada: 'Proposta Comercial Sent',
    fechado: 'Fechado (Ganho)',
    perdido: 'Perdido (Perda)'
  };

  // Add notes line
  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLog.trim()) return;

    const formattedLog = `\n[${new Date().toLocaleDateString('pt-BR')} às ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}]: ${newLog}`;
    updateLead(lead.id, {
      notes: `${lead.notes || ''}${formattedLog}`
    });
    setNewLog('');
  };

  const handleMarkAsLost = () => {
    if (confirm('Marcar este lead de prospecção como perdido? Você pode reverter no Kanban a qualquer momento.')) {
      changeLeadStatus(lead.id, 'perdido');
    }
  };

  // Converts lead directly to project instantly (ClosedWon bypass)
  const handleConvertToProjectDirectly = () => {
    if (confirm(`Fechar negócio comercial direto com "${lead.company_name}" para o serviço "${lead.offered_service}" no valor de R$ ${lead.proposed_value}?`)) {
      
      // Update Lead Status to closed/won
      changeLeadStatus(lead.id, 'fechado');

      // Create new Project
      addProject({
        lead_id: lead.id,
        client_name: lead.company_name,
        service_name: lead.offered_service,
        value: lead.proposed_value,
        start_date: new Date().toISOString().split('T')[0],
        delivery_date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: 'aguardando_pagamento',
        progress: 10,
        priority: 'media',
        responsible: 'Lucas Silva',
        notes: `Criado diretamente via portfólio de Leads de prospecção rápida de forma instantânea.`,
        project_url: '',
        final_url: '',
        image_url: lead.image_url || '',
        checklist_completed: []
      });

      alert('Negócio fechado e projeto criado! Redirecionando para visualização operacional de Projetos...');
      onNavigate('projects');
    }
  };

  const truncateText = (text: string, max: number) => {
    if (!text) return '';
    return text.length > max ? `${text.slice(0, max)}...` : text;
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Back button and profile indicator */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => onNavigate('crm')}
          className="bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 p-2.5 rounded-xl cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div>
          <span className="text-[10px] uppercase tracking-wider font-extrabold text-blue-500">Voltar para CRM</span>
          <h1 className="text-xl font-bold text-white tracking-tight">Ficha do Lead: {lead.company_name}</h1>
        </div>
      </div>

      {/* Grid of details: Core on left, Action logs and copy review on right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Essential details sheet */}
        <div className="space-y-6 lg:col-span-1">
          {/* Box 1: Profile card with status badge and quick buttons */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-4 shadow-md">
            <div className="text-center pb-4 border-b border-slate-800">
              <div className="w-20 h-20 bg-blue-600/10 rounded-full flex items-center justify-center border border-blue-500/20 mx-auto mb-3">
                <span className="text-2xl font-bold text-blue-400 font-mono">
                  {lead.company_name.slice(0, 2).toUpperCase()}
                </span>
              </div>
              <h2 className="text-lg font-bold text-white leading-tight">{lead.company_name}</h2>
              <p className="text-xs text-slate-400 mt-1">{lead.responsible_name} • Responsável</p>
              
              <div className="mt-3.5">
                <span className={`text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-wider
                  ${lead.status === 'fechado' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 
                    lead.status === 'proposta_enviada' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                    lead.status === 'interessado' ? 'bg-teal-500/10 text-teal-400 border border-teal-500/30' :
                    lead.status === 'perdido' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 
                    'bg-slate-800 text-slate-400 border border-slate-700'}`}>
                  {statusLabels[lead.status] || lead.status}
                </span>
              </div>
            </div>

            {/* Quick action triggers */}
            <div className="space-y-3 pt-2">
              {/* WhatsApp open outbox */}
              <button
                onClick={() => sendWhatsAppMessage(lead.id, formattedCopyMessage)}
                className="w-full bg-emerald-600 hover:bg-emerald-500 hover:scale-101 text-white py-2.5 rounded-lg text-xs font-bold tracking-wide transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Iniciar Conversão WhatsApp
              </button>

              {/* Create Dynamic proposal */}
              <button
                onClick={() => openCreateProposalModalForLead(lead)}
                className="w-full bg-slate-800 hover:bg-slate-700 hover:scale-101 text-slate-200 border border-slate-700 py-2.5 rounded-lg text-xs font-bold tracking-wide transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4 text-purple-400" />
                Gerar Proposta Oficial
              </button>

              {/* Direct Closed/Won Transform */}
              <button
                onClick={handleConvertToProjectDirectly}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white py-2.5 rounded-lg text-xs font-bold tracking-wide transition-all cursor-pointer flex items-center justify-center gap-2 shadow-md shadow-blue-900/30"
              >
                <CheckCircle className="w-4 h-4" />
                Ganhar Lead & Criar Projeto
              </button>

              <div className="flex gap-2">
                {/* Mark as lost */}
                <button
                  onClick={handleMarkAsLost}
                  className="flex-1 bg-slate-950 hover:bg-red-950/20 text-slate-400 hover:text-red-400 border border-slate-850 hover:border-red-900/30 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <TrendingDown className="w-3.5 h-3.5" />
                  Perder Lead
                </button>
              </div>
            </div>
          </div>

          {/* Box 2: Profile parameters (Whatsapp, City, Offered values) */}
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-3 shadow-md text-xs">
            <h3 className="font-bold text-slate-200 uppercase tracking-widest text-[10px] border-b border-slate-800 pb-2 mb-2">
              Ficha cadastral
            </h3>
            
            <div className="space-y-3">
              <div>
                <span className="text-slate-500 font-bold uppercase text-[9px] block">WhatsApp Comercial</span>
                <span className="text-slate-200 font-medium font-mono">{lead.whatsapp}</span>
              </div>

              {lead.instagram && (
                <div>
                  <span className="text-slate-500 font-bold uppercase text-[9px] block">Instagram Oficial</span>
                  <a href={`https://instagram.com/${lead.instagram.replace('@', '')}`} target="_blank" rel="noreferrer" className="text-pink-400 hover:underline flex items-center gap-1 font-mono">
                    {lead.instagram}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}

              {lead.city && (
                <div>
                  <span className="text-slate-500 font-bold uppercase text-[9px] block">Localização física</span>
                  <span className="text-slate-200 font-medium">{lead.city}</span>
                </div>
              )}

              <div>
                <span className="text-slate-500 font-bold uppercase text-[9px] block">Canal de Origem</span>
                <span className="text-slate-200 font-medium">{lead.source}</span>
              </div>

              <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-850 flex justify-between items-center">
                <div>
                  <span className="text-slate-500 font-bold uppercase text-[9px] block">Valor planejado</span>
                  <span className="text-purple-400 font-bold text-sm block mt-0.5">{lead.offered_service}</span>
                </div>
                <div className="text-right">
                  <span className="text-slate-300 font-mono font-extrabold text-sm block">R$ {lead.proposed_value}</span>
                </div>
              </div>

              {lead.next_followup_date && (
                <div>
                  <span className="text-slate-500 font-bold uppercase text-[9px] block">Data Limite de Follow-up</span>
                  <span className="text-amber-400 font-medium font-mono flex items-center gap-1 mt-0.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(lead.next_followup_date).toLocaleDateString('pt-BR')}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Columns: Notes (History) & Copy preview and Image used */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Card 1: Copy Used & Image Sent panel */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl shadow-md space-y-4">
            <h3 className="font-bold text-slate-200 uppercase tracking-widest text-[10px] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-400" />
              Recurso Criativo Recomendado para o Pitch
            </h3>

            {/* Custom script mockup review */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Box A: Formatted approach copy */}
              <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-850 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex justify-between items-center border-b border-slate-850 pb-2 mb-3">
                    <span className="text-[10px] font-bold text-blue-500 uppercase tracking-wider">
                      Texto de abordagem personalizado
                    </span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(formattedCopyMessage);
                        alert('Mensagem copiada para transferência!');
                      }}
                      className="text-slate-400 hover:text-white flex items-center gap-1 p-1 hover:bg-slate-800 rounded font-bold text-[10px] cursor-pointer"
                    >
                      <Copy className="w-3 h-3" />
                      Copiar
                    </button>
                  </div>
                  <p className="text-slate-300 text-[11.5px] leading-relaxed whitespace-pre-line font-medium italic">
                    "{formattedCopyMessage || 'Nenhum script associado ou nulo.'}"
                  </p>
                </div>
                {matchedCopy && (
                  <div className="pt-2 border-t border-slate-850 text-[10px] text-slate-500">
                    <p>Objetivo: {matchedCopy.objective}</p>
                    <p className="truncate">Nicho: {matchedCopy.niche} | Script: {matchedCopy.title}</p>
                  </div>
                )}
              </div>

              {/* Box B: Image mockup generated */}
              <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-850 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-pink-500 uppercase tracking-wider block border-b border-slate-850 pb-2 mb-3">
                    Mockup / Imagem de Prospecção Digital
                  </span>

                  {lead.image_url ? (
                    <div className="relative rounded overflow-hidden border border-slate-800 bg-slate-900 group">
                      <img
                        src={lead.image_url}
                        alt="Mockup de Prospecção"
                        className="w-full h-32 object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 to-transparent p-2">
                        <span className="text-[9px] text-white font-mono font-bold block">Preview do Mockup Gerado</span>
                      </div>
                    </div>
                  ) : (
                    <div className="border border-dashed border-slate-800/80 rounded-lg p-5 text-center flex flex-col items-center justify-center h-32 bg-slate-900/20">
                      <Layers className="w-8 h-8 text-slate-600 mb-2" />
                      <span className="text-[10.5px] text-slate-500 font-semibold block">Sem imagem criada ainda</span>
                      <p className="text-[9px] text-slate-600 mt-1 max-w-[170px]">Gere ou integre mockups na tela de Biblioteca de Ativos de Prospecção.</p>
                    </div>
                  )}
                </div>

                {matchedNiche && (
                  <div className="pt-3 text-[10px] text-slate-400 space-y-1 mt-2">
                    <p className="font-bold text-slate-300">Diretriz Técnica para {lead.niche}:</p>
                    <p className="italic text-slate-500">"{matchedNiche.ideal_image_type}"</p>
                  </div>
                )}
              </div>

            </div>
          </div>

          {/* Card 2: Interaction History and Notes logs */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl shadow-md space-y-4">
            <h3 className="font-bold text-slate-200 uppercase tracking-widest text-[10px] border-b border-slate-800 pb-2 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-purple-400" />
              Histórico de Acompanhamento (Follow-ups & Log)
            </h3>

            {/* Display notes as conversational blocks */}
            <div className="space-y-4 bg-slate-950/40 p-4 rounded-xl border border-slate-850 max-h-64 overflow-y-auto">
              {!lead.notes ? (
                <div className="text-center py-6 text-slate-600 text-xs italic">
                  Sem anotações ou histórico registrado no momento.
                </div>
              ) : (
                <div className="text-slate-300 text-xs whitespace-pre-line leading-relaxed font-mono">
                  {lead.notes}
                </div>
              )}
            </div>

            {/* Add note interaction form */}
            <form onSubmit={handleAddLog} className="flex gap-2.5">
              <input
                type="text"
                value={newLog}
                onChange={e => setNewLog(e.target.value)}
                placeholder="Insira um novo registro (ex: Reunião reagendada pelo cliente, pediu proposta)..."
                className="flex-1 bg-slate-950 text-white px-3.5 py-2.5 rounded-xl border border-slate-850 hover:border-slate-700 focus:border-blue-500 text-xs transition outline-none"
              />
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1"
              >
                <Send className="w-3.5 h-3.5" />
                Reg
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
