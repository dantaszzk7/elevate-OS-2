import React, { useState } from 'react';
import { useDatabase } from '../services/database';
import { Proposal, ProposalStatus } from '../types';
import {
  FileText,
  Search,
  Plus,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  MoreVertical,
  Edit2,
  Trash2,
  DollarSign,
  Briefcase,
  PlayCircle,
  Copy,
  Calendar,
  Sparkles,
  Printer
} from 'lucide-react';

interface ProposalsProps {
  onEditProposal: (proposal: Proposal) => void;
  openCreateProposalModal: () => void;
  onNavigate: (page: string, params?: any) => void;
}

export default function Proposals({
  onEditProposal,
  openCreateProposalModal,
  onNavigate
}: ProposalsProps) {
  const { proposals, acceptProposalFlow, deleteProposal, updateProposal } = useDatabase();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const STATUS_LABELS: Record<ProposalStatus, string> = {
    rascunho: 'Rascunho',
    enviada: 'Enviada',
    visualizada: 'Visualizada',
    aceita: 'Aceita (Fechada)',
    recusada: 'Recusada',
    expirada: 'Expirada'
  };

  const STATUS_COLORS: Record<ProposalStatus, string> = {
    rascunho: 'bg-slate-805 text-slate-400 border border-slate-700',
    enviada: 'bg-blue-500/10 text-blue-400 border border-blue-550/20',
    visualizada: 'bg-purple-500/10 text-purple-400 border border-purple-500/20',
    aceita: 'bg-green-500/10 text-green-400 border border-green-500/20',
    recusada: 'bg-red-500/10 text-red-400 border border-red-500/20',
    expirada: 'bg-amber-500/10 text-amber-500 border border-amber-505/20'
  };

  // Filter list
  const filteredProposals = proposals.filter(p => {
    const matchesSearch =
      p.client_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.service_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.notes && p.notes.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAcceptAndDeploy = (id: string, clientName: string) => {
    if (
      confirm(
        `Deseja ACEITAR e IMPLANTAR a Proposta Comercial de "${clientName}"? \n\nIsso irá realizar automaticamente:\n1. Transformar o lead em fechado/ganho.\n2. Criar um novo projeto de desenvolvimento.\n3. Criar lançamento de faturamento no controle financeiro.`
      )
    ) {
      const createdProj = acceptProposalFlow(id);
      if (createdProj) {
        alert('Proposta aceita com sucesso! Projeto gerado no operacional e faturado no financeiro.');
        onNavigate('projects');
      }
    }
  };

  const handleUpdateStatus = (id: string, term: ProposalStatus) => {
    updateProposal(id, { status: term });
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Excluir proposta comercial de "${name}"?`)) {
      deleteProposal(id);
    }
  };

  // Display simulated copy check
  const handleCopyProposalLink = (p: Proposal) => {
    const textToCopy = `PROPOSTA DIGITAL ELEVATE\nCliente: ${p.client_name}\nServiço: ${p.service_name}\nInvestimento: R$ ${p.value}\nCondição: ${p.payment_method}\nBônus: ${p.bonus || 'Nenhum'}\n\n*Mensagem final:*\n${p.final_message}`;
    navigator.clipboard.writeText(textToCopy);
    alert('Resumo da proposta comercial copiado para o clipboard!');
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header and trigger */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 tracking-tight">Propostas Comerciais</h1>
          <p className="text-slate-400 text-sm">Contratos, orçamentos, datas de expiração e conversão direta de orçamentos aceitos em produção.</p>
        </div>
        <button
          onClick={openCreateProposalModal}
          className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-900/30 hover:shadow-blue-900/40 hover:-translate-y-0.5 active:translate-y-0"
        >
          <Plus className="w-4.5 h-4.5" />
          Gerar Nova Proposta
        </button>
      </div>

      {proposals.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center max-w-xl mx-auto space-y-4 my-10 animate-fade-in">
          <div className="bg-blue-500/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
            <FileText className="w-6 h-6 text-blue-500" />
          </div>
          <div className="space-y-1">
            <h3 className="text-slate-200 font-bold text-sm">Nenhuma Proposta Registrada</h3>
            <p className="text-slate-400 text-xs">Crie orçamentos formais vinculados a leads, detalhando escopo, valores e condições de pagamento para obter conversões.</p>
          </div>
          <button
            onClick={openCreateProposalModal}
            className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all mx-auto cursor-pointer shadow-md"
          >
            Gerar Nova Proposta
          </button>
        </div>
      ) : (
        <>
          {/* Filter and Search Bar */}
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex flex-col md:flex-row gap-3 shadow-md">
        
        {/* Text Search */}
        <div className="relative flex-1">
          <Search className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 w-5 h-5 my-auto" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Pesquisar por cliente, serviço proposto ou notas comerciais..."
            className="w-full bg-slate-950 text-white pl-10 pr-4 py-2.5 rounded-xl border border-slate-850 hover:border-slate-700 focus:border-blue-500 text-xs transition outline-none"
          />
        </div>

        {/* State selector */}
        <div className="flex items-center gap-2 bg-slate-950 border border-slate-850 px-3 py-1.5 rounded-xl text-xs shrink-0">
          <Filter className="w-3.5 h-3.5 text-blue-400" />
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="bg-transparent text-slate-350 outline-none border-none cursor-pointer pr-4 font-medium"
          >
            <option value="all" className="bg-slate-900 text-white">Todos os Status</option>
            {Object.entries(STATUS_LABELS).map(([k, label]) => (
              <option key={k} value={k} className="bg-slate-900 text-white">{label}</option>
            ))}
          </select>
        </div>

      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredProposals.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center col-span-2 text-slate-500 text-xs">
            Nenhuma proposta comercial cadastrada no momento.
          </div>
        ) : (
          filteredProposals.map(proposal => (
            <div
              key={proposal.id}
              className="bg-slate-900 border border-slate-850 p-5 rounded-xl hover:border-slate-700 transition flex flex-col justify-between space-y-4 shadow-sm relative overflow-hidden group"
            >
              {/* Card top */}
              <div className="space-y-4">
                
                {/* Visual state headers */}
                <div className="flex justify-between items-start border-b border-slate-800 pb-3">
                  <div className="space-y-1">
                    <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider ${STATUS_COLORS[proposal.status]}`}>
                      {STATUS_LABELS[proposal.status] || proposal.status}
                    </span>
                    <h3 className="font-bold text-white text-base mt-2">{proposal.client_name}</h3>
                  </div>

                  <div className="flex gap-1">
                    <button
                      onClick={() => onEditProposal(proposal)}
                      className="bg-slate-950 hover:bg-slate-850 text-slate-400 hover:text-white p-2 rounded-lg border border-slate-850 cursor-pointer"
                      title="Editar"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(proposal.id, proposal.client_name)}
                      className="bg-slate-950 hover:bg-red-950/20 text-slate-400 hover:text-red-400 p-2 rounded-lg border border-slate-850 cursor-pointer"
                      title="Deletar"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Scope parameters */}
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-slate-950/45 p-2.5 rounded-lg border border-slate-850">
                    <span className="text-[8px] text-slate-500 font-extrabold uppercase block tracking-wider mb-0.5">Serviço Proposto</span>
                    <span className="text-purple-400 font-bold flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                      {proposal.service_name}
                    </span>
                  </div>

                  <div className="bg-slate-950/45 p-2.5 rounded-lg border border-slate-850">
                    <span className="text-[8px] text-slate-500 font-extrabold uppercase block tracking-wider mb-0.5">Investimento</span>
                    <span className="text-white font-extrabold font-mono text-[13px] flex items-center gap-0.5">
                      R$ {proposal.value.toLocaleString('pt-BR')}
                    </span>
                  </div>
                </div>

                {/* Additional commercial information blocks */}
                <div className="space-y-2 text-xs">
                  <div>
                    <span className="text-slate-500 font-bold uppercase text-[9px] block">Condição de Pagamento</span>
                    <p className="text-slate-350 font-medium leading-relaxed">{proposal.payment_method}</p>
                  </div>

                  {proposal.bonus && (
                    <div className="bg-indigo-950/20 p-2 rounded border border-indigo-900/35">
                      <span className="text-indigo-400 font-bold uppercase text-[8px] flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        Bônus de Fechamento Integrado
                      </span>
                      <p className="text-slate-350 mt-0.5 italic">"{proposal.bonus}"</p>
                    </div>
                  )}

                  {proposal.notes && (
                    <div>
                      <span className="text-slate-500 font-bold uppercase text-[9px] block">Anotações Internas</span>
                      <p className="text-slate-400 leading-relaxed font-mono text-[10.5px] italic">"{proposal.notes}"</p>
                    </div>
                  )}

                  {proposal.valid_until && (
                    <div className="flex items-center gap-1.5 text-amber-500 font-mono text-[10px] font-semibold mt-1">
                      <Calendar className="w-3.5 h-3.5" />
                      Validade comercial até: {new Date(proposal.valid_until).toLocaleDateString('pt-BR')}
                    </div>
                  )}
                </div>

                {/* PDF Client Message Copy Block */}
                <div className="bg-slate-950/65 p-3 rounded-xl border border-slate-850">
                  <span className="text-slate-500 font-bold uppercase text-[8px] block tracking-wider mb-1">Mensagem comercial para WhatsApp</span>
                  <p className="text-slate-300 font-medium text-[11px] leading-relaxed font-mono whitespace-pre-line">
                    {proposal.final_message}
                  </p>
                </div>

              </div>

              {/* Status updating panel, Copy link & Accept buttons */}
              <div className="border-t border-slate-850 pt-4 flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center justify-between">
                
                {/* Select specific status manually */}
                <div className="flex items-center gap-1">
                  <span className="text-[9px] text-slate-500 font-bold uppercase shrink-0">Definir:</span>
                  <div className="flex gap-1 flex-wrap">
                    {['enviada', 'visualizada', 'recusada'].map(st => (
                      <button
                        key={st}
                        onClick={() => handleUpdateStatus(proposal.id, st as ProposalStatus)}
                        className={`text-[9.5px] px-1.5 py-0.5 rounded font-bold cursor-pointer transition
                          ${proposal.status === st
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-950 hover:bg-slate-800 text-slate-400'
                          }`}
                      >
                        {st === 'enviada' ? 'Enviada' : st === 'visualizada' ? 'Lida' : 'Recusar'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={() => handleCopyProposalLink(proposal)}
                    className="bg-slate-850 hover:bg-slate-800 text-slate-300 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-750 cursor-pointer flex items-center justify-center gap-1"
                    title="Copiar link comercial"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Copiar
                  </button>

                  {/* Accept proposal & create live Project + Financial record */}
                  {proposal.status !== 'aceita' ? (
                    <button
                      onClick={() => handleAcceptAndDeploy(proposal.id, proposal.client_name)}
                      className="bg-green-600 hover:bg-green-500 hover:scale-101 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1 shadow-md shadow-green-900/10"
                    >
                      <PlayCircle className="w-4 h-4" />
                      Aceitar & Implantar
                    </button>
                  ) : (
                    <div className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 select-none">
                      <CheckCircle className="w-3.5 h-3.5" />
                      Contratado
                    </div>
                  )}
                </div>

              </div>

            </div>
          ))
        )}
      </div>
      </>
      )}
    </div>
  );
}
