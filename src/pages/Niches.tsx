import React, { useState } from 'react';
import { useDatabase } from '../services/database';
import { Niche } from '../types';
import {
  Search,
  Plus,
  Compass,
  Edit2,
  Trash2,
  MoreVertical,
  Activity,
  Award,
  CircleDollarSign,
  Briefcase,
  AlertOctagon,
  Image,
  ArrowRight,
  MessageSquarePlus,
  UserPlus
} from 'lucide-react';

interface NichesProps {
  onEditNiche: (niche: Niche) => void;
  openCreateNicheModal: () => void;
  onQuickCreateLeadFromNiche: (nicheName: string) => void;
  onQuickCreateCopyFromNiche: (nicheName: string) => void;
}

export default function Niches({
  onEditNiche,
  openCreateNicheModal,
  onQuickCreateLeadFromNiche,
  onQuickCreateCopyFromNiche
}: NichesProps) {
  const { niches, deleteNiche, importBaseTemplates } = useDatabase();
  const [searchTerm, setSearchTerm] = useState('');

  // Filter niches array
  const filteredNiches = niches.filter(n =>
    n.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    n.recommended_product.toLowerCase().includes(searchTerm.toLowerCase()) ||
    n.light_pain.toLowerCase().includes(searchTerm.toLowerCase()) ||
    n.main_benefit.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Excluir permanentemente o nicho estratégico "${name}"? Os leads ativos correspondentes continuarão no CRM.`)) {
      deleteNiche(id);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header and Add Button */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 tracking-tight">Nichos de Atuação</h1>
          <p className="text-slate-400 text-sm">Estruturação de propostas comerciais direcionadas, dores específicas e setups recomendados de prospecção.</p>
        </div>
        <button
          onClick={openCreateNicheModal}
          className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-900/30 hover:shadow-blue-900/40 hover:-translate-y-0.5 active:translate-y-0"
        >
          <Plus className="w-4.5 h-4.5" />
          Novo Nicho de Negócios
        </button>
      </div>

      {niches.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center max-w-xl mx-auto space-y-4 my-10 animate-fade-in">
          <div className="bg-blue-500/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
            <Compass className="w-6 h-6 text-blue-500" />
          </div>
          <div className="space-y-1">
            <h3 className="text-slate-200 font-bold text-sm">Nenhum Nicho Configurado</h3>
            <p className="text-slate-400 text-xs">Configure seus nichos de mercado (ex: Barbearias, Advogados) ou instale nossos nichos estratégicos demonstrativos padrões.</p>
          </div>
          <div className="flex justify-center gap-3">
            <button
              onClick={openCreateNicheModal}
              className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer shadow-md"
            >
              Criar Primeiro Nicho
            </button>
            <button
              onClick={() => {
                importBaseTemplates();
                alert('Nichos comerciais base importados com sucesso! Agora você possui configurações estratégicas prontas.');
              }}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer"
            >
              Importar Nichos Recomendados
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Search Filter input */}
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center shadow-md">
        <div className="relative flex-1">
          <Search className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 w-5 h-5 my-auto" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Pesquisar por nome de nicho, dores mapeadas, benefícios principais, upsells estratégicos..."
            className="w-full bg-slate-950 text-white pl-10 pr-4 py-2.5 rounded-xl border border-slate-850 hover:border-slate-700 focus:border-blue-500 text-xs transition duration-250 outline-none"
          />
        </div>
      </div>

      {/* Grid listing */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {filteredNiches.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 p-8 rounded-xl text-center text-slate-500 text-xs col-span-2">
            Nenhum nicho estratégico encontrado para os termos de busca informados.
          </div>
        ) : (
          filteredNiches.map(niche => (
            <div
              key={niche.id}
              className="bg-slate-900 border border-slate-850 p-5 rounded-xl hover:border-slate-700 transition flex flex-col justify-between space-y-4 shadow-sm group"
            >
              {/* Card top */}
              <div className="space-y-4">
                <div className="flex justify-between items-start border-b border-slate-800/80 pb-3">
                  <div>
                    <h3 className="font-bold text-white text-base flex items-center gap-2">
                      <Compass className="w-5 h-5 text-blue-500" />
                      {niche.name}
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-1">Nicho Empresarial Mapeado</p>
                  </div>

                  <div className="flex gap-1.5">
                    <button
                      onClick={() => onEditNiche(niche)}
                      className="bg-slate-950 hover:bg-slate-800 p-1.5 rounded-lg border border-slate-850 text-slate-400 hover:text-white cursor-pointer"
                      title="Editar"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(niche.id, niche.name)}
                      className="bg-slate-950 hover:bg-red-950/20 p-1.5 rounded-lg border border-slate-850 text-slate-400 hover:text-red-400 cursor-pointer"
                      title="Excluir"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Info Matrix */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  
                  {/* Pain point */}
                  <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-850">
                    <span className="text-[9px] font-bold text-red-400 uppercase tracking-wider flex items-center gap-1">
                      <AlertOctagon className="w-3.5 h-3.5 text-red-500" />
                      Dor / Gargalo Principal
                    </span>
                    <p className="text-slate-300 mt-1 font-medium leading-relaxed">{niche.light_pain}</p>
                  </div>

                  {/* Main Benefit */}
                  <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-850">
                    <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-emerald-500" />
                      Diferencial / Benefício Prometido
                    </span>
                    <p className="text-slate-300 mt-1 font-medium leading-relaxed">{niche.main_benefit}</p>
                  </div>

                  {/* Product mapping */}
                  <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-850 md:col-span-2">
                    <span className="text-[9px] font-bold text-blue-400 uppercase tracking-wider flex items-center gap-1">
                      <Briefcase className="w-3.5 h-3.5 text-blue-500" />
                      Produto de Entrada Recomendado
                    </span>
                    <p className="text-slate-200 mt-1 font-bold leading-relaxed text-[12px]">{niche.recommended_product}</p>
                  </div>

                  {/* Visual ideal Mockup style */}
                  <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-850">
                    <span className="text-[9px] font-bold text-pink-400 uppercase tracking-wider flex items-center gap-1">
                      <Image className="w-3.5 h-3.5 text-pink-500" />
                      Vibe do Layout / Mockup Ideal
                    </span>
                    <p className="text-slate-400 mt-1 leading-relaxed italic">{niche.ideal_image_type}</p>
                  </div>

                  {/* Pricing and UpSell */}
                  <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-850 space-y-2">
                    <div>
                      <span className="text-[9px] font-bold text-amber-500 uppercase tracking-wider block">Preço Sugerido (Recorrência)</span>
                      <span className="text-slate-200 font-mono font-bold">{niche.suggested_price}</span>
                    </div>
                    {niche.upsell && (
                      <div className="pt-1.5 border-t border-slate-850">
                        <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-wider block">Oportunidade UpSell</span>
                        <span className="text-slate-400">{niche.upsell}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Copy recommendation summary */}
                <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-850 text-xs">
                  <span className="text-[9px] font-bold text-blue-400 uppercase tracking-wider block">Script de Copy Recomendado</span>
                  <p className="text-slate-300 mt-1 font-medium leading-relaxed font-mono italic">"{niche.recommended_copy}"</p>
                </div>
              </div>

              {/* Connected CRM and Copy actions */}
              <div className="border-t border-slate-850 pt-4 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => onQuickCreateLeadFromNiche(niche.name)}
                  className="flex-1 bg-slate-800 hover:bg-slate-700 hover:scale-101 border border-slate-700 text-slate-200 font-bold py-2 rounded-xl text-xs tracking-wider transition cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <UserPlus className="w-3.5 h-3.5 text-blue-400" />
                  Mapear Novo Lead {niche.name}
                </button>

                <button
                  onClick={() => onQuickCreateCopyFromNiche(niche.name)}
                  className="flex-1 bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-500/20 hover:border-blue-500/40 font-bold py-2 rounded-xl text-xs tracking-wider transition cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <MessageSquarePlus className="w-3.5 h-3.5" />
                  Criar Roteiro / Copy {niche.name}
                </button>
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
