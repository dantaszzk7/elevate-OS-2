import React, { useState } from 'react';
import { useDatabase } from '../services/database';
import { Project, ProjectStatus, PriorityType } from '../types';
import {
  Search,
  Plus,
  Filter,
  CheckCircle,
  MoreVertical,
  Edit2,
  Trash2,
  User,
  Calendar,
  Briefcase,
  Layers,
  ChevronLeft,
  ChevronRight,
  Eye,
  Percent,
  CheckSquare,
  AlertTriangle,
  Play
} from 'lucide-react';

interface ProjectsViewProps {
  onNavigate: (page: string, params?: any) => void;
  openCreateProjectModal: () => void;
  onEditProject: (project: Project) => void;
}

export default function Projects({
  onNavigate,
  openCreateProjectModal,
  onEditProject
}: ProjectsViewProps) {
  const { projects, services, deleteProject, updateProject, confirmProjectPaymentFlow } = useDatabase();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedService, setSelectedService] = useState('all');
  const [selectedPriority, setSelectedPriority] = useState('all');

  // Operational Column Steps
  const COLUMNS: { id: ProjectStatus; label: string; textStyle: string }[] = [
    { id: 'aguardando_pagamento', label: 'Fat./Sinal', textStyle: 'border-t-red-500 bg-red-950/5' },
    { id: 'pagamento_confirmado', label: 'Sinal OK', textStyle: 'border-t-green-500 bg-green-950/5' },
    { id: 'coletando_informacoes', label: 'Briefing', textStyle: 'border-t-blue-500 bg-blue-950/5' },
    { id: 'criando_design', label: 'Layout/Figma', textStyle: 'border-t-pink-500 bg-pink-950/5' },
    { id: 'desenvolvendo', label: 'Dev/Wordpress', textStyle: 'border-t-indigo-500 bg-indigo-950/5' },
    { id: 'revisao_interna', label: 'Rev. Interna', textStyle: 'border-t-orange-500 bg-orange-950/5' },
    { id: 'enviado_aprovacao', label: 'Homologação', textStyle: 'border-t-purple-500 bg-purple-950/5' },
    { id: 'ajustes_solicitados', label: 'Ajustes', textStyle: 'border-t-amber-500 bg-amber-950/5' },
    { id: 'finalizado', label: 'Finalizado', textStyle: 'border-t-teal-500 bg-teal-950/5' },
    { id: 'entregue', label: 'Entregue', textStyle: 'border-t-emerald-500 bg-emerald-950/5' }
  ];

  // Filtering list
  const filteredProjects = projects.filter(p => {
    const matchesSearch =
      p.client_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.service_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.responsible.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesService = selectedService === 'all' || p.service_name === selectedService;
    const matchesPriority = selectedPriority === 'all' || p.priority === selectedPriority;

    return matchesSearch && matchesService && matchesPriority;
  });

  const projectsByStatus = COLUMNS.reduce((acc, col) => {
    acc[col.id] = filteredProjects.filter(p => p.status === col.id);
    return acc;
  }, {} as Record<ProjectStatus, Project[]>);

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Excluir permanentemente o projeto de "${name}"? Os lançamentos de faturamento associados continuarão armazenados.`)) {
      deleteProject(id);
    }
  };

  const handleShiftStatus = (p: Project, direction: 'forward' | 'backward') => {
    const statusOrder: ProjectStatus[] = [
      'aguardando_pagamento',
      'pagamento_confirmado',
      'coletando_informacoes',
      'criando_design',
      'desenvolvendo',
      'revisao_interna',
      'enviado_aprovacao',
      'ajustes_solicitados',
      'finalizado',
      'entregue'
    ];
    const currentIndex = statusOrder.indexOf(p.status);
    let nextIndex = currentIndex;

    if (direction === 'forward' && currentIndex < statusOrder.length - 1) {
      nextIndex += 1;
    } else if (direction === 'backward' && currentIndex > 0) {
      nextIndex -= 1;
    }

    if (nextIndex !== currentIndex) {
      updateProject(p.id, { status: statusOrder[nextIndex] });
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header and Add trigger */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 tracking-tight">Painel de Projetos / Produção</h1>
          <p className="text-slate-400 text-sm">Controle de entregas corporativas, aprovações, checklists e porcentagem de andamento.</p>
        </div>
        <button
          onClick={openCreateProjectModal}
          className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-900/30 hover:shadow-blue-900/40 hover:-translate-y-0.5 active:translate-y-0"
        >
          <Plus className="w-4.5 h-4.5" />
          Iniciar Novo Contrato
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center max-w-xl mx-auto space-y-4 my-10 animate-fade-in">
          <div className="bg-blue-500/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
            <Layers className="w-6 h-6 text-blue-500" />
          </div>
          <div className="space-y-1">
            <h3 className="text-slate-200 font-bold text-sm">Nenhum projeto em andamento</h3>
            <p className="text-slate-400 text-xs">Não há nenhum projeto em andamento. Quando uma proposta comercial for aceita por um lead, ela aparecerá aqui para controle de produção de forma automática.</p>
          </div>
          <button
            onClick={openCreateProjectModal}
            className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all mx-auto cursor-pointer"
          >
            Gerar Projeto Manual
          </button>
        </div>
      ) : (
        <>
          {/* Filter and Search Bar */}
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex flex-col lg:flex-row gap-3 shadow-md">
        
        {/* Text search */}
        <div className="relative flex-1">
          <Search className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 w-5 h-5 my-auto" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Pesquisar por nome de cliente, desenvolvedor responsável, serviço contratado..."
            className="w-full bg-slate-950 text-white pl-10 pr-4 py-2.5 rounded-xl border border-slate-850 hover:border-slate-700 focus:border-blue-500 text-xs transition outline-none"
          />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap lg:flex-nowrap gap-3">
          
          {/* Service filter */}
          <div className="flex items-center gap-2 bg-slate-950 border border-slate-850 px-3 py-1.5 rounded-xl text-xs">
            <Briefcase className="w-3.5 h-3.5 text-blue-400" />
            <select
              value={selectedService}
              onChange={e => setSelectedService(e.target.value)}
              className="bg-transparent text-slate-350 outline-none border-none cursor-pointer pr-4 font-medium"
            >
              <option value="all" className="bg-slate-900 text-white">Todos os Escopos</option>
              {services.map(s => (
                <option key={s.id} value={s.name} className="bg-slate-900 text-white">{s.name}</option>
              ))}
            </select>
          </div>

          {/* Priority filter */}
          <div className="flex items-center gap-2 bg-slate-950 border border-slate-850 px-3 py-1.5 rounded-xl text-xs">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
            <select
              value={selectedPriority}
              onChange={e => setSelectedPriority(e.target.value)}
              className="bg-transparent text-slate-350 outline-none border-none cursor-pointer pr-4 font-medium"
            >
              <option value="all" className="bg-slate-900 text-white">Todas as Prioridades</option>
              <option value="alta" className="bg-slate-900 text-white">Alta Prioridade</option>
              <option value="media" className="bg-slate-900 text-white">Média Prioridade</option>
              <option value="baixa" className="bg-slate-900 text-white">Baixa Prioridade</option>
            </select>
          </div>

        </div>
      </div>

      {/* Horizontal Kanban board */}
      <div className="overflow-x-auto pb-4 -mx-6 px-6">
        <div className="flex gap-4 min-w-[2100px] h-[72vh]">
          {COLUMNS.map(column => {
            const list = projectsByStatus[column.id] || [];
            return (
              <div
                key={column.id}
                className={`w-[220px] flex flex-col rounded-xl border p-3 border-slate-800/80 h-full ${column.textStyle}`}
              >
                {/* Column header */}
                <div className="flex items-center justify-between mb-4 px-1 shrink-0">
                  <h3 className="text-[11px] font-bold text-slate-200 uppercase tracking-widest leading-none">
                    {column.label}
                  </h3>
                  <span className="bg-slate-850 text-slate-400 text-[9.5px] font-bold px-2 py-0.5 rounded-full border border-slate-800">
                    {list.length}
                  </span>
                </div>

                {/* Cards stack */}
                <div className="flex-1 overflow-y-auto space-y-3.5 pr-1 scrollbar-thin">
                  {list.length === 0 ? (
                    <div className="text-center py-7 text-slate-600 text-[10px] border border-dashed border-slate-850 rounded-xl">
                      Aguardando progresso operacional
                    </div>
                  ) : (
                    list.map(proj => {
                      const matchedService = services.find(s => s.name.toLowerCase() === proj.service_name.toLowerCase());
                      const totalSteps = matchedService ? matchedService.default_checklist.length : 5;
                      const doneSteps = proj.checklist_completed ? proj.checklist_completed.length : 0;

                      return (
                        <div
                          key={proj.id}
                          className="bg-slate-900 border border-slate-850 p-4 rounded-xl flex flex-col justify-between space-y-3.5 hover:border-slate-700 transition relative"
                        >
                          {/* Priority flag badge */}
                          <div className="flex justify-between items-center">
                            <span className={`text-[8px] px-1.5 py-0.2 rounded font-bold uppercase tracking-wider
                              ${proj.priority === 'alta' ? 'bg-red-500/10 text-red-400 border border-red-500/10' :
                                proj.priority === 'media' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/10' :
                                'bg-slate-950 text-slate-500 border border-slate-850'}`}>
                              {proj.priority} priority
                            </span>
                            
                            <div className="flex gap-1.5 opacity-80 hover:opacity-100">
                              <button
                                onClick={() => onEditProject(proj)}
                                className="text-slate-500 hover:text-white cursor-pointer"
                                title="Editar"
                              >
                                <Edit2 className="w-3 h-3" />
                              </button>
                              <button
                                onClick={() => handleDelete(proj.id, proj.client_name)}
                                className="text-slate-500 hover:text-red-400 cursor-pointer"
                                title="Excluir"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>

                          {/* Client & Service info */}
                          <div>
                            <h4 className="font-bold text-slate-100 text-xs tracking-tight truncate leading-tight mb-1" title={proj.client_name}>
                              {proj.client_name}
                            </h4>
                            <span className="text-[10px] text-purple-400 font-bold block truncate">{proj.service_name}</span>
                          </div>

                          {/* Financial alert bypass: Confirm signal button directly */}
                          {proj.status === 'aguardando_pagamento' && (
                            <button
                              onClick={() => confirmProjectPaymentFlow(proj.id)}
                              className="w-full bg-emerald-600/25 hover:bg-emerald-600 text-emerald-400 hover:text-white border border-emerald-500/30 py-1.5 rounded-lg text-[9px] font-bold tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5"
                            >
                              <CheckCircle className="w-3.5 h-3.5" />
                              Confirmar Sinal (Pago)
                            </button>
                          )}

                          {/* Checklist tracking */}
                          <div className="space-y-1.5 text-[10.5px]">
                            {/* Bar percentage */}
                            <div className="flex justify-between items-center text-slate-400 text-[10px]">
                              <span className="font-bold flex items-center gap-1">
                                <CheckSquare className="w-3 h-3 text-slate-500" />
                                {doneSteps}/{totalSteps} etapas
                              </span>
                              <span className="font-mono text-slate-200 font-extrabold">{proj.progress}%</span>
                            </div>
                            <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-300"
                                style={{ width: `${proj.progress}%` }}
                              />
                            </div>
                          </div>

                          {/* Date and dev info */}
                          <div className="space-y-1 text-[9px] text-slate-500 border-t border-slate-850/80 pt-2 font-medium">
                            <p className="flex items-center gap-1 truncate text-slate-400">
                              <User className="w-3 h-3 text-slate-500 shrink-0" />
                              <span>Responsável: {proj.responsible}</span>
                            </p>
                            {proj.delivery_date && (
                              <p className="flex items-center gap-1 text-slate-450 font-mono">
                                <Calendar className="w-3 h-3 text-slate-500 shrink-0" />
                                <span>Prazo: {new Date(proj.delivery_date).toLocaleDateString('pt-BR')}</span>
                              </p>
                            )}
                          </div>

                          {/* Footer Actions */}
                          <div className="flex items-center justify-between border-t border-slate-850 pt-2">
                            {/* Shift Column helpers */}
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => handleShiftStatus(proj, 'backward')}
                                className="bg-slate-950 hover:bg-slate-850 text-slate-400 hover:text-white p-1 rounded border border-slate-850 cursor-pointer"
                              >
                                <ChevronLeft className="w-3 h-3" />
                              </button>
                              <button
                                onClick={() => handleShiftStatus(proj, 'forward')}
                                className="bg-slate-950 hover:bg-slate-850 text-slate-400 hover:text-white p-1 rounded border border-slate-850 cursor-pointer"
                              >
                                <ChevronRight className="w-3 h-3" />
                              </button>
                            </div>

                            {/* View complete detail check sheet */}
                            <button
                              onClick={() => onNavigate('project-details', { id: proj.id })}
                              className="bg-blue-600/10 hover:bg-blue-600 hover:text-white text-blue-400 border border-blue-500/20 px-2 py-1 rounded text-[9.5px] font-bold tracking-wider transition-all cursor-pointer flex items-center gap-1"
                            >
                              <Eye className="w-3 h-3" />
                              Ficha
                            </button>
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
