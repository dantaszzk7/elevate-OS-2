import React, { useState } from 'react';
import { useDatabase } from '../services/database';
import { LibraryItem } from '../types';
import {
  Image,
  Search,
  Plus,
  Filter,
  Copy,
  Link,
  Edit2,
  Trash2,
  ExternalLink,
  Layers,
  Sparkles,
  Award,
  PlusCircle
} from 'lucide-react';

interface LibraryProps {
  onEditItem: (item: LibraryItem) => void;
  openCreateItemModal: () => void;
  onNavigateToCRMWithMockup: (imageUrl: string) => void;
}

export default function Library({
  onEditItem,
  openCreateItemModal,
  onNavigateToCRMWithMockup
}: LibraryProps) {
  const { library, deleteLibraryItem } = useDatabase();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Filter list
  const filteredItems = library.filter(item => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.niche.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.tags && item.tags.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || item.niche === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDelete = (id: string, title: string) => {
    if (confirm(`Excluir permanentemente o mockup "${title}" da galeria de ativos?`)) {
      deleteLibraryItem(id);
    }
  };

  const handleCopyLink = (url: string) => {
    navigator.clipboard.writeText(url);
    alert('URL do mockup copiada para área de transferência!');
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header and Add trigger */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 tracking-tight">Biblioteca de Ativos / Imagens</h1>
          <p className="text-slate-400 text-sm">Portfólio de mockups visuais criados sob demanda para alimentar fluxos de abordagem visual fria.</p>
        </div>
        <button
          onClick={openCreateItemModal}
          className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-900/30 hover:shadow-blue-900/40 hover:-translate-y-0.5 active:translate-y-0"
        >
          <Plus className="w-4.5 h-4.5" />
          Novo Ativo / Mockup
        </button>
      </div>

      {library.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center max-w-xl mx-auto space-y-4 my-10 animate-fade-in">
          <div className="bg-blue-500/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
            <Image className="w-6 h-6 text-blue-500" />
          </div>
          <div className="space-y-1">
            <h3 className="text-slate-200 font-bold text-sm">Biblioteca de Ativos Vazia</h3>
            <p className="text-slate-400 text-xs">Nenhuma imagem ou mockup salvo ainda. Cadastre aqui capturas de tela e mockups visuais antes de enviar abordagens personalizadas.</p>
          </div>
          <button
            onClick={openCreateItemModal}
            className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all mx-auto cursor-pointer"
          >
            Cadastrar Primeiro Mockup
          </button>
        </div>
      ) : (
        <>
          {/* Filter and Search Bar */}
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex flex-col md:flex-row gap-3 shadow-md">
        
        {/* Search */}
        <div className="relative flex-grow">
          <Search className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 w-5 h-5 my-auto" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Pesquisar mockups por título, tags visuais (ex: minimalista, escuro), nicho associado..."
            className="w-full bg-slate-950 text-white pl-10 pr-4 py-2.5 rounded-xl border border-slate-850 hover:border-slate-700 focus:border-blue-500 text-xs transition outline-none"
          />
        </div>

        {/* Niche selector */}
        <div className="flex items-center gap-2 bg-slate-950 border border-slate-850 px-3 py-1.5 rounded-xl text-xs shrink-0">
          <Filter className="w-3.5 h-3.5 text-blue-400" />
          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            className="bg-transparent text-slate-350 outline-none border-none cursor-pointer pr-4 font-medium"
          >
            <option value="all" className="bg-slate-900 text-white">Todos os Nichos</option>
            <option value="Dentista" className="bg-slate-900 text-white">Dentistas</option>
            <option value="Advocacia" className="bg-slate-900 text-white">Advocacia</option>
            <option value="Barbearia" className="bg-slate-900 text-white">Barbearias</option>
            <option value="Petshop" className="bg-slate-900 text-white">Petshops</option>
            <option value="Geral" className="bg-slate-900 text-white">Geral / Institucional</option>
          </select>
        </div>

      </div>

      {/* Grid of Portfolio Assets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center col-span-3 text-slate-500 text-xs">
            Nenhum mockup catalogado correspondente a esta categoria na galeria.
          </div>
        ) : (
          filteredItems.map(item => (
            <div
              key={item.id}
              className="bg-slate-900 border border-slate-850 rounded-xl overflow-hidden hover:border-slate-700 transition flex flex-col justify-between shadow-md relative group"
            >
              {/* Image banner area */}
              <div className="relative h-44 bg-slate-950 overflow-hidden border-b border-slate-850">
                <img
                  src={item.image_url}
                  alt={item.title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                  referrerPolicy="no-referrer"
                />
                
                {/* Float tag badge */}
                <span className="absolute top-3 left-3 bg-blue-600 text-white text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md shadow">
                  {item.niche}
                </span>

                <div className="absolute top-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <button
                    onClick={() => onEditItem(item)}
                    className="bg-slate-950 hover:bg-slate-800 text-slate-300 p-1.5 rounded-lg border border-slate-850 cursor-pointer"
                    title="Editar informações"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id, item.title)}
                    className="bg-slate-950 hover:bg-red-950 text-slate-300 hover:text-red-400 p-1.5 rounded-lg border border-slate-850 cursor-pointer"
                    title="Remover mockup"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Bottom detail area */}
              <div className="p-4.5 space-y-3.5">
                <div>
                  <h3 className="font-bold text-slate-100 text-sm tracking-tight leading-tight group-hover:text-blue-400 transition">
                    {item.title}
                  </h3>
                  <div className="flex flex-wrap gap-1 mt-2 text-[8.5px] uppercase font-bold text-slate-450 tracking-wider">
                    {(item.tags || '').split(',').filter(tag => tag && tag.trim()).map((tag, i) => (
                      <span key={i} className="bg-slate-950 border border-slate-850 px-1.5 py-0.2 rounded text-slate-400">
                        #{tag.trim()}
                      </span>
                    ))}
                  </div>
                </div>

                {item.copy_id && (
                  <div className="bg-slate-950/70 p-2.5 rounded border border-slate-850 text-[10.5px] italic text-slate-400 select-all font-mono leading-normal">
                    <span className="font-bold text-slate-500 uppercase text-[8px] block tracking-wider not-italic mb-0.5">Roteiro associado</span>
                    "Script recomendado na ficha do Lead para conversão visual."
                  </div>
                )}

                {/* Grid controls */}
                <div className="flex gap-2 border-t border-slate-850/80 pt-3 flex-wrap sm:flex-nowrap">
                  {/* Copy URL layout */}
                  <button
                    onClick={() => handleCopyLink(item.image_url)}
                    className="flex-1 bg-slate-800 hover:bg-slate-705 text-slate-300 border border-slate-700 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition flex items-center justify-center gap-1.5"
                    title="Copiar URL para usar na copy"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Copiar URL
                  </button>

                  <button
                    onClick={() => onNavigateToCRMWithMockup(item.image_url)}
                    className="flex-1 bg-blue-600/10 hover:bg-blue-600 text-blue-450 hover:text-white border border-blue-500/20 hover:border-blue-500/40 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition flex items-center justify-center gap-1.5"
                    title="Vincular este mockup visual na ficha de CRM de algum lead"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    Vincular CRM
                  </button>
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
