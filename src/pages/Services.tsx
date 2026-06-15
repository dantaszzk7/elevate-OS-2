import React, { useState } from 'react';
import { useDatabase } from '../services/database';
import { Service } from '../types';
import {
  Search,
  Plus,
  Briefcase,
  Edit2,
  Trash2,
  Clock,
  DollarSign,
  Tag,
  CheckCircle2,
  ListTodo,
  FileSpreadsheet,
  Award,
  BookOpen
} from 'lucide-react';

interface ServicesProps {
  onEditService: (service: Service) => void;
  openCreateServiceModal: () => void;
  onNavigateToCreateProposalForService: (serviceName: string, servicePrice: number) => void;
  onNavigateToProjectsForService: (serviceName: string) => void;
}

export default function Services({
  onEditService,
  openCreateServiceModal,
  onNavigateToCreateProposalForService,
  onNavigateToProjectsForService
}: ServicesProps) {
  const { services, deleteService, importBaseTemplates } = useDatabase();
  const [searchTerm, setSearchTerm] = useState('');

  // Filtering services list
  const filteredServices = services.filter(service =>
    service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Excluir permanentemente o serviço comercial "${name}" do catálogo da agência? This will not affect active contracts.`)) {
      deleteService(id);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header and Add button */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 tracking-tight">Portfólio de Serviços</h1>
          <p className="text-slate-400 text-sm">Estruturação de escopos, estimativa de prazos, preços de tabela e checklists padrão de entrega.</p>
        </div>
        <button
          onClick={openCreateServiceModal}
          className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-900/30 hover:shadow-blue-900/40 hover:-translate-y-0.5 active:translate-y-0"
        >
          <Plus className="w-4.5 h-4.5" />
          Novo Produto / Serviço
        </button>
      </div>

      {services.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center max-w-xl mx-auto space-y-4 my-10 animate-fade-in">
          <div className="bg-blue-500/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
            <Briefcase className="w-6 h-6 text-blue-500" />
          </div>
          <div className="space-y-1">
            <h3 className="text-slate-200 font-bold text-sm">Catálogo de Serviços Vazio</h3>
            <p className="text-slate-400 text-xs">Configure seus pacotes e preços (ex: Landing Pages, Tráfego Pago) ou instale nossos serviços standards de agência digital.</p>
          </div>
          <div className="flex justify-center gap-3">
            <button
              onClick={openCreateServiceModal}
              className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer shadow-md"
            >
              Criar Primeiro Serviço
            </button>
            <button
              onClick={() => {
                importBaseTemplates();
                alert('Tabela de serviços e checklist padrão instalados com sucesso!');
              }}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer"
            >
              Importar Tabela Comercial
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Search Input */}
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-md">
        <div className="relative flex-grow">
          <Search className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 w-5 h-5 my-auto" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Pesquisar por nome de serviço de entrega, categoria do escopo, descrição operacional..."
            className="w-full bg-slate-950 text-white pl-10 pr-4 py-2.5 rounded-xl border border-slate-850 hover:border-slate-700 focus:border-blue-500 text-xs transition outline-none"
          />
        </div>
      </div>

      {/* Grid listing */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredServices.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 p-8 rounded-xl text-center text-slate-500 text-xs col-span-2">
            Nenhum serviço correspondente aos critérios de busca.
          </div>
        ) : (
          filteredServices.map(service => (
            <div
              key={service.id}
              className="bg-slate-900 border border-slate-850 p-5 rounded-xl hover:border-slate-700 transition flex flex-col justify-between space-y-4 shadow-sm"
            >
              {/* Card top */}
              <div className="space-y-4">
                <div className="flex justify-between items-start border-b border-slate-800 pb-3">
                  <div>
                    <span className="bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider">
                      {service.category}
                    </span>
                    <h3 className="font-bold text-white text-base mt-1 flex items-center gap-2">
                      <Briefcase className="w-4.5 h-4.5 text-blue-500" />
                      {service.name}
                    </h3>
                  </div>

                  {/* Edit deleting controls */}
                  <div className="flex gap-1 bg-slate-950 p-1.5 rounded-lg border border-slate-850">
                    <button
                      onClick={() => onEditService(service)}
                      className="text-slate-400 hover:text-white p-1 rounded cursor-pointer"
                      title="Editar"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(service.id, service.name)}
                      className="text-slate-400 hover:text-red-400 p-1 rounded cursor-pointer"
                      title="Excluir"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-350 text-xs leading-relaxed">{service.description}</p>

                {/* Cost & Timeline specs */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-850 flex items-center gap-2.5">
                    <Clock className="w-4.5 h-4.5 text-blue-400 shrink-0" />
                    <div>
                      <span className="text-[8px] text-slate-500 font-bold uppercase tracking-wider block">Prazo Médio</span>
                      <span className="text-slate-200 font-semibold font-mono text-xs">{service.average_deadline}</span>
                    </div>
                  </div>

                  <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-850 flex items-center gap-2.5">
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
                    <div>
                      <span className="text-[8px] text-slate-500 font-bold uppercase tracking-wider block">Valor Base mínimo</span>
                      <span className="text-white font-extrabold font-mono text-[13px]">R$ {service.base_price.toLocaleString('pt-BR')}</span>
                    </div>
                  </div>
                </div>

                {/* Included Materials list */}
                {service.included_items && (
                  <div className="text-xs">
                    <span className="text-slate-500 font-bold uppercase text-[9px] block mb-1">Escopo de entrega incluído</span>
                    <div className="flex flex-wrap gap-1.5">
                      {(service.included_items || '').split(',').filter(item => item && item.trim()).map((item, idx) => (
                        <span key={idx} className="bg-slate-950 border border-slate-850 text-slate-300 rounded px-2 py-0.5 text-[10px] font-medium">
                          • {item.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Default Checklist items */}
                {service.default_checklist && service.default_checklist.length > 0 && (
                  <div className="bg-slate-950/40 p-3.5 rounded-lg border border-slate-850">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mb-2.5">
                      <ListTodo className="w-3.5 h-3.5 text-blue-500" />
                      Checklist Operacional Padrão ({service.default_checklist.length} Etapas)
                    </span>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1.5 text-[10.5px] text-slate-400 font-semibold list-outside pl-1">
                      {service.default_checklist.map((item, id) => (
                        <li key={id} className="flex items-center gap-1.5 text-slate-350">
                          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Possible bonus and target Niches */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[10.5px] text-slate-400">
                  {service.possible_bonus && (
                    <div className="bg-indigo-950/20 p-2.5 rounded border border-indigo-900/30">
                      <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-1">
                        <Award className="w-3.5 h-3.5" />
                        Bônus Comercial de Fechamento
                      </span>
                      <p className="text-slate-350 italic mt-1 font-medium">"{service.possible_bonus}"</p>
                    </div>
                  )}

                  {service.recommended_niches && (
                    <div className="bg-slate-950/40 p-2.5 rounded border border-slate-850">
                      <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider block">Nichos Recomendados</span>
                      <p className="text-purple-400 font-bold mt-1">{service.recommended_niches}</p>
                    </div>
                  )}
                </div>

              </div>

              {/* Action buttons */}
              <div className="border-t border-slate-850 pt-4 flex gap-3">
                <button
                  onClick={() => onNavigateToCreateProposalForService(service.name, service.base_price)}
                  className="flex-1 bg-blue-600 hover:bg-blue-500 hover:scale-101 text-white font-bold py-2 rounded-xl text-xs tracking-wider transition cursor-pointer flex items-center justify-center gap-1.5 shadow-md shadow-blue-900/25"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  Gerar Proposta Comercial
                </button>

                <button
                  onClick={() => onNavigateToProjectsForService(service.name)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 font-semibold px-4 py-2 rounded-xl text-xs transition cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Ver Projetos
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
