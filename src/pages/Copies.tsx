import React, { useState } from 'react';
import { useDatabase } from '../services/database';
import { Copy, CopyType } from '../types';
import {
  Search,
  Plus,
  Filter,
  Copy as CopyIcon,
  Edit2,
  Trash2,
  Sparkles,
  ClipboardCheck,
  Tag,
  Target,
  FileCode
} from 'lucide-react';

interface CopiesProps {
  onEditCopy: (copy: Copy) => void;
  openCreateCopyModal: () => void;
}

export default function Copies({ onEditCopy, openCreateCopyModal }: CopiesProps) {
  const { copies, niches, services, deleteCopy, importBaseTemplates } = useDatabase();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedNiche, setSelectedNiche] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const COPY_TYPES_LABELS: Record<CopyType, string> = {
    abordagem_inicial: 'Abordagem Inicial',
    follow_up: 'Follow Up Visual',
    envio_proposta: 'Envio de Proposta',
    fechamento: 'Fechamento Comercial',
    cobranca_pagamento: 'Cobrança / Faturamento',
    entrega_projeto: 'Entrega de Projeto',
    pos_venda: 'Pós-Venda / UpSell'
  };

  // Filtering list
  const filteredCopies = copies.filter(copy => {
    const matchesSearch =
      copy.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      copy.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      copy.objective.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesNiche = selectedNiche === 'all' || copy.niche === selectedNiche;
    const matchesType = selectedType === 'all' || copy.type === selectedType;
    return matchesSearch && matchesNiche && matchesType;
  });

  const handleCopyClipboard = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleDelete = (id: string, title: string) => {
    if (confirm(`Excluir permanentemente o script de copywriting "${title}"?`)) {
      deleteCopy(id);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 tracking-tight">Biblioteca de Copies</h1>
          <p className="text-slate-400 text-sm">Scripts persuasivos de copywriting organizados por nicho para alavancar abordagens e follow-ups.</p>
        </div>
        <button
          onClick={openCreateCopyModal}
          className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-900/30 hover:shadow-blue-900/40 hover:-translate-y-0.5 active:translate-y-0"
        >
          <Plus className="w-4.5 h-4.5" />
          Nova Cópia / Roteiro
        </button>
      </div>

      {copies.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center max-w-xl mx-auto space-y-4 my-10 animate-fade-in">
          <div className="bg-purple-500/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
            <Sparkles className="w-6 h-6 text-purple-500" />
          </div>
          <div className="space-y-1">
            <h3 className="text-slate-200 font-bold text-sm">Biblioteca de Scripts Vazia</h3>
            <p className="text-slate-400 text-xs">Nenhuma copy cadastrada ainda. Crie sua primeira mensagem de abordagem ou instale nossos modelos comerciais padrões.</p>
          </div>
          <div className="flex justify-center gap-3">
            <button
              onClick={openCreateCopyModal}
              className="bg-purple-600 hover:bg-purple-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer shadow-md"
            >
              Criar Primeira Copy
            </button>
            <button
              onClick={() => {
                importBaseTemplates();
                alert('Modelos base importados com sucesso! Agora você já possui copies prontas para todos os nichos e fases de venda.');
              }}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer"
            >
              Importar Modelos Oficiais
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Filter and Search controls */}
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex flex-col lg:flex-row gap-3 shadow-md">
        
        {/* Text Search */}
        <div className="relative flex-1">
          <Search className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 w-5 h-5 my-auto" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Pesquisar por título de script, objetivo ou palavras chaves da copy..."
            className="w-full bg-slate-950 text-white pl-10 pr-4 py-2.5 rounded-xl border border-slate-850 hover:border-slate-700 focus:border-blue-500 text-xs transition duration-250 outline-none"
          />
        </div>

        {/* Categories togglers */}
        <div className="flex flex-wrap lg:flex-nowrap gap-3">
          
          {/* Niche selector filter */}
          <div className="flex items-center gap-2 bg-slate-950 border border-slate-850 px-3 py-1.5 rounded-xl text-xs">
            <Filter className="w-3.5 h-3.5 text-blue-400" />
            <select
              value={selectedNiche}
              onChange={e => setSelectedNiche(e.target.value)}
              className="bg-transparent text-slate-350 outline-none border-none cursor-pointer pr-4 font-medium"
            >
              <option value="all" className="bg-slate-900 text-white">Todos os Nichos</option>
              {niches.map(n => (
                <option key={n.id} value={n.name} className="bg-slate-900 text-white">{n.name}</option>
              ))}
              <option value="Geral" className="bg-slate-900 text-white">Geral / Amplo</option>
            </select>
          </div>

          {/* Type of Copy selector filter */}
          <div className="flex items-center gap-2 bg-slate-950 border border-slate-850 px-3 py-1.5 rounded-xl text-xs">
            <Target className="w-3.5 h-3.5 text-purple-400" />
            <select
              value={selectedType}
              onChange={e => setSelectedType(e.target.value)}
              className="bg-transparent text-slate-350 outline-none border-none cursor-pointer pr-4 font-medium"
            >
              <option value="all" className="bg-slate-900 text-white">Todas as Fases</option>
              {Object.entries(COPY_TYPES_LABELS).map(([k, label]) => (
                <option key={k} value={k} className="bg-slate-900 text-white">{label}</option>
              ))}
            </select>
          </div>

        </div>
      </div>

      {/* Copies Cards Grid (2 cols) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredCopies.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center col-span-2 text-slate-500 text-xs">
            Nenhuma copy ou modelo correspondente aos termos de busca.
          </div>
        ) : (
          filteredCopies.map(copy => (
            <div
              key={copy.id}
              className="bg-slate-900 border border-slate-800 p-5 rounded-xl hover:border-slate-700 transition flex flex-col justify-between space-y-4 shadow-sm"
            >
              {/* Card header */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider">
                      {COPY_TYPES_LABELS[copy.type] || copy.type}
                    </span>
                    <h3 className="font-bold text-slate-200 text-sm mt-1">{copy.title}</h3>
                  </div>
                  
                  {/* Edit deleting controls */}
                  <div className="flex gap-1 bg-slate-950 p-1 rounded-lg border border-slate-850">
                    <button
                      onClick={() => onEditCopy(copy)}
                      className="text-slate-400 hover:text-white p-1 rounded cursor-pointer"
                      title="Editar copy"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(copy.id, copy.title)}
                      className="text-slate-400 hover:text-red-400 p-1 rounded cursor-pointer"
                      title="Deletar"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 text-[9px] text-slate-400 font-semibold uppercase tracking-wider">
                  <span className="bg-slate-950 border border-slate-850 rounded px-1.5 py-0.2 flex items-center gap-1">
                    <Tag className="w-2.5 h-2.5 text-blue-400" />
                    Nicho: {copy.niche}
                  </span>
                  <span className="bg-slate-950 border border-slate-850 rounded px-1.5 py-0.2 flex items-center gap-1">
                    <FileCode className="w-2.5 h-2.5 text-purple-400" />
                    Serviço: {copy.service}
                  </span>
                </div>
              </div>

              {/* Message text block */}
              <div className="bg-slate-950/80 rounded-lg p-3.5 border border-slate-850 relative">
                <p className="text-[11.5px] text-slate-300 whitespace-pre-line leading-relaxed font-mono select-all">
                  {copy.message}
                </p>
                
                {/* Visual variable warning tag */}
                <span className="absolute top-1 right-2 text-[8px] text-slate-600 font-extrabold uppercase font-mono tracking-wider">
                  Tags no texto: &#123;client&#125; &#123;company&#125;
                </span>
              </div>

              {/* Info footer */}
              <div className="border-t border-slate-800/80 pt-3 flex items-center justify-between">
                <div>
                  <span className="text-slate-500 font-bold uppercase text-[8px] block">Meta Principal</span>
                  <p className="text-[10.5px] text-slate-350 font-medium">{copy.objective}</p>
                </div>

                <button
                  onClick={() => handleCopyClipboard(copy.id, copy.message)}
                  className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer
                    ${copiedId === copy.id
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                    }`}
                >
                  {copiedId === copy.id ? (
                    <>
                      <ClipboardCheck className="w-4 h-4" />
                      Copiado!
                    </>
                  ) : (
                    <>
                      <CopyIcon className="w-4 h-4" />
                      Copiar Copy
                    </>
                  )}
                </button>
              </div>

              {copy.notes && (
                <div className="bg-slate-950/40 p-2 rounded border border-slate-850 text-[10px] text-slate-500">
                  <span className="font-bold text-slate-400 block uppercase text-[8px] mb-0.5">Dica de Conversão</span>
                  {copy.notes}
                </div>
              )}

            </div>
          ))
        )}
      </div>
      </>
      )}
    </div>
  );
}
