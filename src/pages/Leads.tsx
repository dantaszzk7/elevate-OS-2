import React, { useState } from 'react';
import { useDatabase } from '../services/database';
import { Lead, LeadStatus, Niche, Service, Copy } from '../types';
import {
  Search,
  Plus,
  Filter,
  Instagram,
  Compass,
  MoreVertical,
  Edit2,
  Trash2,
  User,
  MapPin,
  Briefcase,
  AlertCircle,
  Copy as CopyIcon,
  CheckCircle2,
  Phone,
  Eye,
  ExternalLink,
  DollarSign,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LeadsViewProps {
  onNavigate: (page: string, params?: any) => void;
  openCreateLeadModal: () => void;
  onEditLead: (lead: Lead) => void;
}

export default function Leads({
  onNavigate,
  openCreateLeadModal,
  onEditLead
}: LeadsViewProps) {
  const {
    leads,
    niches,
    services,
    copies,
    changeLeadStatus,
    deleteLead,
    sendWhatsAppMessage
  } = useDatabase();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedNiche, setSelectedNiche] = useState('all');
  const [selectedService, setSelectedService] = useState('all');

  // Kanban Columns List
  const COLUMNS: { id: LeadStatus; label: string; color: string }[] = [
    { id: 'novo_lead', label: 'Novo Lead', color: 'border-t-blue-500 bg-blue-950/10' },
    { id: 'imagem_criada', label: 'Img Criada', color: 'border-t-pink-500 bg-pink-950/10' },
    { id: 'mensagem_enviada', label: 'Mensagem Enviada', color: 'border-t-amber-500 bg-amber-950/10' },
    { id: 'respondeu', label: 'Respondeu', color: 'border-t-indigo-500 bg-indigo-950/10' },
    { id: 'interessado', label: 'Interessado', color: 'border-t-teal-500 bg-teal-950/10' },
    { id: 'proposta_enviada', label: 'Proposta Enviada', color: 'border-t-purple-500 bg-purple-950/10' },
    { id: 'fechado', label: 'Fechado/Ganho', color: 'border-t-green-500 bg-green-950/10' },
    { id: 'perdido', label: 'Perdido', color: 'border-t-red-500 bg-red-950/10' }
  ];

  // Filter leads based on Search and dropdowns
  const filteredLeads = leads.filter(lead => {
    const matchesSearch =
      lead.company_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.responsible_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.whatsapp.includes(searchTerm);
    const matchesNiche = selectedNiche === 'all' || lead.niche === selectedNiche;
    const matchesService = selectedService === 'all' || lead.offered_service === selectedService;
    return matchesSearch && matchesNiche && matchesService;
  });

  // Organize filtered leads by status column
  const leadsByStatus = COLUMNS.reduce((acc, col) => {
    acc[col.id] = filteredLeads.filter(lead => lead.status === col.id);
    return acc;
  }, {} as Record<LeadStatus, Lead[]>);

  // Trigger copying approach message to Clipboard
  const handleCopyMessage = (lead: Lead) => {
    const matchedCopy = copies.find(c => c.niche === lead.niche || c.id === lead.copy_id) || copies[0];
    if (!matchedCopy) return;

    // Formatting placeholder tags: {client}, {company}, {service}, {niche}
    let formattedMessage = matchedCopy.message
      .replace(/{client}/g, lead.responsible_name)
      .replace(/{company}/g, lead.company_name)
      .replace(/{service}/g, lead.offered_service)
      .replace(/{niche}/g, lead.niche);

    navigator.clipboard.writeText(formattedMessage);
    alert('Mensagem personalizada copiada com sucesso!');
  };

  const getActiveCopyText = (lead: Lead): string => {
    const matchedCopy = copies.find(c => c.niche === lead.niche || c.id === lead.copy_id) || copies[0];
    if (!matchedCopy) return '';
    return matchedCopy.message
      .replace(/{client}/g, lead.responsible_name)
      .replace(/{company}/g, lead.company_name)
      .replace(/{service}/g, lead.offered_service)
      .replace(/{niche}/g, lead.niche);
  };

  const promoteStatus = (lead: Lead, direction: 'forward' | 'backward') => {
    const statusOrder: LeadStatus[] = [
      'novo_lead',
      'imagem_criada',
      'mensagem_enviada',
      'respondeu',
      'interessado',
      'proposta_enviada',
      'fechado',
      'perdido'
    ];
    const currentIndex = statusOrder.indexOf(lead.status);
    let nextIndex = currentIndex;

    if (direction === 'forward' && currentIndex < statusOrder.length - 1) {
      nextIndex += 1;
    } else if (direction === 'backward' && currentIndex > 0) {
      nextIndex -= 1;
    }

    if (nextIndex !== currentIndex) {
      changeLeadStatus(lead.id, statusOrder[nextIndex]);
    }
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Tem certeza de que deseja remover o lead "${name}"?`)) {
      deleteLead(id);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header and Add button */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 tracking-tight">CRM / Funil de Vendas</h1>
          <p className="text-slate-400 text-sm">Gira captações de leads, contatos rápidos do WhatsApp e agendamentos de propostas.</p>
        </div>
        <button
          onClick={openCreateLeadModal}
          className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-900/30 hover:shadow-blue-900/40 hover:-translate-y-0.5 active:translate-y-0"
        >
          <Plus className="w-4.5 h-4.5" />
          Mapear Novo Lead
        </button>
      </div>

      {leads.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center max-w-xl mx-auto space-y-4 my-10 animate-fade-in">
          <div className="bg-blue-500/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
            <User className="w-6 h-6 text-blue-500" />
          </div>
          <div className="space-y-1">
            <h3 className="text-slate-200 font-bold text-sm">Seu funil está vazio</h3>
            <p className="text-slate-400 text-xs">Nenhum lead cadastrado ainda. Adicione seu primeiro possível cliente para iniciar abordagens.</p>
          </div>
          <button
            onClick={openCreateLeadModal}
            className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all mx-auto cursor-pointer"
          >
            Cadastrar Primeiro Lead
          </button>
        </div>
      ) : (
        <>
          {/* Search & Filter Bar */}
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex flex-col lg:flex-row gap-3 shadow-md">
        <div className="relative flex-1">
          <Search className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 w-5 h-5 my-auto" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Pesquisar por empresa, responsável ou celular..."
            className="w-full bg-slate-950 text-white pl-10 pr-4 py-2.5 rounded-xl border border-slate-850 hover:border-slate-700 focus:border-blue-500 text-xs transition duration-250 outline-none"
          />
        </div>

        <div className="flex flex-wrap lg:flex-nowrap gap-3">
          {/* Niche select */}
          <div className="flex items-center gap-2 bg-slate-950 border border-slate-850 px-3 py-1.5 rounded-xl text-xs">
            <Filter className="w-3.5 h-3.5 text-blue-400" />
            <select
              value={selectedNiche}
              onChange={e => setSelectedNiche(e.target.value)}
              className="bg-transparent text-slate-350 outline-none border-none cursor-pointer pr-4 font-medium"
            >
              <option value="all" className="bg-slate-900 text-white">Todos os Nichos</option>
              {niches.map(n => (
                <option key={n.id} value={n.name} className="bg-slate-900 text-white">
                  {n.name}
                </option>
              ))}
            </select>
          </div>

          {/* Offered Service select */}
          <div className="flex items-center gap-2 bg-slate-950 border border-slate-850 px-3 py-1.5 rounded-xl text-xs">
            <Briefcase className="w-3.5 h-3.5 text-purple-400" />
            <select
              value={selectedService}
              onChange={e => setSelectedService(e.target.value)}
              className="bg-transparent text-slate-350 outline-none border-none cursor-pointer pr-4 font-medium"
            >
              <option value="all" className="bg-slate-900 text-white">Todos os Serviços</option>
              {services.map(s => (
                <option key={s.id} value={s.name} className="bg-slate-900 text-white">
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll Kanban Container */}
      <div className="overflow-x-auto pb-4 -mx-6 px-6">
        <div className="flex gap-4 min-w-[1900px] h-[75vh]">
          {COLUMNS.map(column => {
            const columnLeads = leadsByStatus[column.id] || [];
            return (
              <div
                key={column.id}
                className={`w-[235px] flex flex-col rounded-xl border-t-2 border-x border-b border-slate-800/80 p-3 h-full ${column.color}`}
              >
                {/* Column Title Header */}
                <div className="flex items-center justify-between mb-3.5 px-1">
                  <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                    {column.label}
                  </h3>
                  <span className="bg-slate-800 text-slate-400 text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {columnLeads.length}
                  </span>
                </div>

                {/* Cards stack */}
                <div className="flex-1 overflow-y-auto space-y-3 pr-1 scrollbar-thin">
                  {columnLeads.length === 0 ? (
                    <div className="text-center py-8 border border-dashed border-slate-800/60 rounded-xl text-slate-500 text-[10px]">
                      Arrastar ou mover leads para cá
                    </div>
                  ) : (
                    columnLeads.map(lead => {
                      const matchedCopy = copies.find(c => c.niche === lead.niche || c.id === lead.copy_id);
                      const hasLinkedCopy = Boolean(matchedCopy);

                      return (
                        <div
                          key={lead.id}
                          className="bg-slate-900 border border-slate-800/80 hover:border-slate-700 hover:shadow-lg transition-all p-3.5 rounded-xl space-y-3 text-xs relative group flex flex-col justify-between"
                        >
                          {/* Card Title & Settings */}
                          <div>
                            <div className="flex justify-between items-start mb-1.5">
                              <h4 className="font-bold text-slate-200 tracking-tight leading-tight block truncate pr-3">
                                {lead.company_name}
                              </h4>
                              <div className="flex gap-1">
                                <button
                                  onClick={() => onEditLead(lead)}
                                  className="text-slate-400 hover:text-white p-0.5 rounded cursor-pointer"
                                  title="Editar lead"
                                >
                                  <Edit2 className="w-3 h-3" />
                                </button>
                                <button
                                  onClick={() => handleDelete(lead.id, lead.company_name)}
                                  className="text-slate-400 hover:text-red-400 p-0.5 rounded cursor-pointer"
                                  title="Deletar lead"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                            </div>

                            {/* City & Contact Info */}
                            <div className="space-y-1 text-[10px] text-slate-400 font-medium">
                              <p className="flex items-center gap-1">
                                <User className="w-3 h-3 text-slate-500" />
                                <span className="truncate">{lead.responsible_name}</span>
                              </p>
                              {lead.city && (
                                <p className="flex items-center gap-1">
                                  <MapPin className="w-3 h-3 text-slate-500" />
                                  <span className="truncate">{lead.city}</span>
                                </p>
                              )}
                              <p className="flex items-center gap-1 font-semibold text-blue-400">
                                <Phone className="w-3 h-3 text-blue-500" />
                                <span>{lead.whatsapp}</span>
                              </p>
                              {lead.instagram && (
                                <p className="flex items-center gap-1 text-pink-400">
                                  <Instagram className="w-3 h-3 text-pink-500" />
                                  <span className="truncate">{lead.instagram}</span>
                                </p>
                              )}
                            </div>
                          </div>

                          {/* Split segment: services and value */}
                          <div className="border-t border-slate-800/80 pt-2 flex flex-col gap-1.5">
                            <div className="flex justify-between items-center text-[10.5px]">
                              <span className="text-purple-400 font-semibold truncate max-w-[110px]" title={lead.offered_service}>
                                {lead.offered_service}
                              </span>
                              <span className="font-bold text-slate-300">
                                R$ {lead.proposed_value}
                              </span>
                            </div>

                            {/* indicators tags for copy and image */}
                            <div className="flex flex-wrap gap-1 mt-1">
                              {lead.image_url ? (
                                <span className="bg-pink-500/10 text-pink-400 border border-pink-500/20 rounded px-1.5 py-0.2 text-[9px] font-bold">
                                  IMAGEM PRONTA
                                </span>
                              ) : (
                                <span className="bg-slate-800 text-slate-500 rounded px-1.5 py-0.2 text-[9px]">
                                  SEM IMAGEM
                                </span>
                              )}
                              {hasLinkedCopy ? (
                                <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded px-1.5 py-0.2 text-[9px] font-bold">
                                  CÓPIA VINCULADA
                                </span>
                              ) : (
                                <span className="bg-slate-800 text-slate-500 rounded px-1.5 py-0.2 text-[9px]">
                                  SEM CÓPIA
                                </span>
                              )}
                            </div>

                            {/* Next Action Box */}
                            <div className="bg-slate-950/60 rounded p-1.5 border border-slate-850">
                              <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest block">Próximo Passo</span>
                              <p className="text-[10px] text-slate-300 font-medium line-clamp-1">{lead.next_action}</p>
                            </div>
                          </div>

                          {/* Quick Interactive Actions */}
                          <div className="flex items-center justify-between border-t border-slate-800/80 pt-2 bg-slate-900/40">
                            {/* Directional Shifter button */}
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => promoteStatus(lead, 'backward')}
                                className="bg-slate-950 hover:bg-slate-800 text-slate-400 p-1 rounded-md cursor-pointer border border-slate-850"
                                title="Mover para esquerda"
                              >
                                <ChevronLeft className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => promoteStatus(lead, 'forward')}
                                className="bg-slate-950 hover:bg-slate-800 text-slate-400 p-1 rounded-md cursor-pointer border border-slate-850"
                                title="Mover para direita"
                              >
                                <ChevronRight className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="flex items-center gap-1.5">
                              {/* View full lead detail sheet */}
                              <button
                                onClick={() => onNavigate('lead-details', { id: lead.id })}
                                className="bg-slate-950 hover:bg-slate-850 text-slate-300 p-1.5 rounded-lg border border-slate-850 flex items-center justify-center cursor-pointer hover:border-slate-600"
                                title="Ver Ficha Completa"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>

                              {/* Copy message button */}
                              <button
                                onClick={() => handleCopyMessage(lead)}
                                className="bg-slate-950 hover:bg-slate-850 text-indigo-400 p-1.5 rounded-lg border border-slate-850 flex items-center justify-center cursor-pointer hover:border-indigo-500/30"
                                title="Copiar Mensagem do Lead"
                              >
                                <CopyIcon className="w-3.5 h-3.5" />
                              </button>

                              {/* Direct Whatsapp Outbox */}
                              <button
                                onClick={() => sendWhatsAppMessage(lead.id, getActiveCopyText(lead))}
                                className="bg-emerald-600 hover:bg-emerald-500 hover:scale-105 hover:shadow-md hover:shadow-emerald-900/25 text-white p-1.5 rounded-lg flex items-center justify-center transition-all cursor-pointer"
                                title="Abrir Whatsapp Conversão"
                              >
                                <Phone className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  )}
</div>
);
}
