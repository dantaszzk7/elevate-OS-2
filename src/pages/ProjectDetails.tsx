import React, { useState } from 'react';
import { useDatabase } from '../services/database';
import { Project, ProjectStatus, PriorityType } from '../types';
import {
  ChevronLeft,
  Briefcase,
  Layers,
  Calendar,
  User,
  ExternalLink,
  Save,
  Link,
  Plus,
  Trash2,
  CheckCircle,
  FileText,
  DollarSign,
  Send,
  AlertTriangle,
  PlaySquare,
  Sparkles,
  Award
} from 'lucide-react';

interface ProjectDetailsProps {
  projectId: string;
  onNavigate: (page: string, params?: any) => void;
}

export default function ProjectDetails({ projectId, onNavigate }: ProjectDetailsProps) {
  const {
    projects,
    services,
    tasks,
    financials,
    updateProject,
    toggleProjectChecklistItem,
    confirmProjectPaymentFlow,
    deliverProjectFlow,
    addTask,
    deleteTask,
    toggleTaskCompletion
  } = useDatabase();

  const [projectUrlInput, setProjectUrlInput] = useState('');
  const [finalUrlInput, setFinalUrlInput] = useState('');
  const [customTaskTitle, setCustomTaskTitle] = useState('');

  // Fetch match project
  const project = projects.find(p => p.id === projectId);

  if (!project) {
    return (
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-xl text-center font-sans space-y-4">
        <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto" />
        <h2 className="text-xl font-bold text-white">Projeto não localizado</h2>
        <p className="text-slate-400 text-sm">O contrato operacional solicitado pode ter sido deletado ou concluído.</p>
        <button
          onClick={() => onNavigate('projects')}
          className="bg-slate-800 text-white px-4 py-2 rounded-lg text-xs"
        >
          Voltar para Projetos
        </button>
      </div>
    );
  }

  // Fetch matching service template to load checklist & bonuses
  const matchedService = services.find(
    s => s.name.toLowerCase() === project.service_name.toLowerCase()
  ) || services[0];

  const totalStepsList = matchedService ? matchedService.default_checklist : [
    'Definição inicial de briefing',
    'Escolha e configuração do template / código',
    'Criação do design gráfico no Figma',
    'Escrever as copies dos blocos',
    'Codificar / Desenvolver responsivo',
    'Integrar botões do WhatsApp',
    'Entrega para validação',
    'Desenvolvimento pós revisão'
  ];

  // Fetch financial status for project
  const projectInvoice = financials.find(f => f.project_id === projectId);

  // Fetch tasks associated with this project
  const projectTasks = tasks.filter(t => t.project_id === projectId);

  const STATUS_LABELS: Record<ProjectStatus, string> = {
    aguardando_pagamento: 'Aguardand Sinal/Faturamento',
    pagamento_confirmado: 'Sinal OK / Briefing',
    coletando_informacoes: 'Coletando Informações',
    criando_design: 'Criação do Layout (Figma)',
    desenvolvendo: 'Desenvolvimento e Codificação',
    revisao_interna: 'Revisão da Agência',
    enviado_aprovacao: 'Homologação com Cliente',
    ajustes_solicitados: 'Ajustes Solicitados',
    finalizado: 'Projeto Finalizado',
    entregue: 'Entregue / Publicado'
  };

  const handleSaveUrls = (e: React.FormEvent) => {
    e.preventDefault();
    updateProject(project.id, {
      project_url: projectUrlInput || project.project_url,
      final_url: finalUrlInput || project.final_url
    });
    alert('Links operacionais registrados na ficha com sucesso!');
  };

  const handleAddCustomTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTaskTitle.trim()) return;

    addTask({
      title: customTaskTitle,
      description: `Task operacional interna vinculada ao projeto de ${project.client_name}`,
      client_name: project.client_name,
      project_id: project.id,
      due_date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      priority: 'media',
      status: 'a_fazer'
    });

    setCustomTaskTitle('');
  };

  const handleRequestApproval = () => {
    updateProject(project.id, { status: 'enviado_aprovacao' });
    alert('Status alterado para "Enviado para Aprovação". O cliente recebeu o link de homologação!');
  };

  const handleSolicitAdjustments = () => {
    updateProject(project.id, { status: 'ajustes_solicitados' });
    alert('Ajustes solicitados registrados! Foco operacional ativo para correções.');
  };

  const handleMarkAsDelivered = () => {
    if (confirm('Marcar projeto como ENTREGUE E PUBLICADO? Isso irá habilitar o bônus final e configurar o pós-venda.')) {
      deliverProjectFlow(project.id);
      alert('Sensacional! Projeto entregue, catalogado no portfólio de mockups e pós-vendas agendado.');
    }
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Back to Operational Panel */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => onNavigate('projects')}
          className="bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 p-2.5 rounded-xl cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div>
          <span className="text-[10px] uppercase tracking-wider font-extrabold text-blue-500">Voltar para Projetos</span>
          <h1 className="text-xl font-bold text-white tracking-tight">Painel de Entrega: {project.client_name}</h1>
        </div>
      </div>

      {/* Grid: 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Interactive operational checklist */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Box 1: Core Progress */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl shadow-md space-y-4">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-slate-850 pb-4">
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Estágio Conectado</span>
                <span className="text-white font-bold text-sm block mt-0.5">
                  STATUS: {STATUS_LABELS[project.status]}
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Responsável</span>
                <span className="text-blue-400 font-bold text-xs">{project.responsible}</span>
              </div>
            </div>

            {/* Checklist progress bar */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-slate-300">
                <span>Checklist de Produção e Implementação</span>
                <span className="text-blue-400 font-mono text-sm">{project.progress}% Completo</span>
              </div>
              <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-850">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 via-indigo-600 to-green-500 transition-all duration-300 shadow-md"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>

            {/* Checklist checkbox list */}
            <div className="bg-slate-950/50 rounded-xl p-4 border border-slate-850 space-y-3.5">
              <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest block mb-1">
                Etapas Padrão ({matchedService ? matchedService.category : 'Serviço'})
              </span>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {totalStepsList.map((step, idx) => {
                  const isChecked = project.checklist_completed?.includes(step) || false;
                  return (
                    <label
                      key={idx}
                      className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition select-none
                        ${isChecked
                          ? 'bg-blue-600/5 border-blue-500/20 text-slate-200'
                          : 'bg-slate-900/40 border-slate-850/80 hover:border-slate-800 text-slate-400'
                        }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleProjectChecklistItem(project.id, step)}
                        className="w-4 h-4 rounded border-slate-700 text-blue-600 focus:ring-blue-500 cursor-pointer mt-0.5"
                      />
                      <div className="text-xs">
                        <span className={`font-semibold ${isChecked ? 'line-through text-slate-500' : ''}`}>
                          {step}
                        </span>
                      </div>
                    </label>
                  );
                })}
              </div>

            </div>

            {/* Dynamic Status Action Hub */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 flex flex-wrap gap-3 items-center justify-between">
              <div>
                <span className="font-bold text-[9px] uppercase tracking-wider text-slate-500 block">Esteira de Validação</span>
                <span className="text-[10.5px] text-slate-400 font-medium mt-0.5 block">Mova o estágio operacional ou registre homologações.</span>
              </div>

              <div className="flex gap-2">
                {project.status !== 'enviado_aprovacao' && (
                  <button
                    onClick={handleRequestApproval}
                    className="bg-purple-600/10 hover:bg-purple-650 text-purple-400 hover:text-white border border-purple-500/20 px-3.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Enviar Prova
                  </button>
                )}

                {project.status === 'enviado_aprovacao' && (
                  <button
                    onClick={handleSolicitAdjustments}
                    className="bg-amber-600/10 hover:bg-amber-600 text-amber-500 hover:text-white border border-amber-500/20 px-3.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer flex items-center gap-1.5"
                  >
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Ajustes
                  </button>
                )}

                {project.status !== 'entregue' ? (
                  <button
                    onClick={handleMarkAsDelivered}
                    className="bg-emerald-600 hover:bg-emerald-505 text-white px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer flex items-center gap-1.5 shadow-md shadow-emerald-950/20"
                  >
                    <CheckCircle className="w-3.5 h-3.5" />
                    Entregar Site/Deploy
                  </button>
                ) : (
                  <div className="bg-emerald-600/10 text-emerald-400 border border-emerald-500/20 px-3.5 py-2 rounded-lg text-xs font-black flex items-center gap-1.5 select-none uppercase tracking-wider">
                    <Award className="w-4 h-4 text-emerald-500" />
                    Publicado / Ativo
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Box 2: Contract-driven Custom micro tasks */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl shadow-md space-y-4">
            <h3 className="font-bold text-slate-200 uppercase tracking-widest text-[10px] border-b border-slate-850 pb-2">
              Micro-tarefas Internas deste Cliente ({projectTasks.length})
            </h3>

            {projectTasks.length === 0 ? (
              <p className="text-center py-6 text-slate-500 text-xs italic">Sem tarefas customizadas criadas para este contrato. Adicione abaixo para microgestão.</p>
            ) : (
              <div className="divide-y divide-slate-850">
                {projectTasks.map(t => (
                  <div key={t.id} className="py-2.5 flex items-center justify-between hover:bg-slate-950/20 px-2 rounded">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={t.status === 'concluido'}
                        onChange={() => toggleTaskCompletion(t.id)}
                        className="w-4.5 h-4.5 rounded text-blue-600 cursor-pointer border-slate-800 bg-slate-950"
                      />
                      <div>
                        <span className={`text-xs font-semibold ${t.status === 'concluido' ? 'text-slate-500 line-through' : 'text-slate-300'}`}>
                          {t.title}
                        </span>
                        <span className="text-[9.5px] text-slate-400 block mt-0.5">Prazo: {t.due_date ? new Date(t.due_date).toLocaleDateString('pt-BR') : 'Sem data estabelecida'}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => deleteTask(t.id)}
                      className="text-slate-500 hover:text-red-400 transition p-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Quick add custom task */}
            <form onSubmit={handleAddCustomTask} className="flex gap-2.5 pt-2">
              <input
                type="text"
                value={customTaskTitle}
                onChange={e => setCustomTaskTitle(e.target.value)}
                placeholder="Exemplo: Comprar domínio oficial do cliente, Ajustar roteiro do figma..."
                className="flex-grow bg-slate-950 text-white px-3 py-2 rounded-lg border border-slate-850 hover:border-slate-700 text-xs outline-none focus:border-blue-500 transition-all"
              />
              <button
                type="submit"
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-750 px-4 py-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer"
              >
                <Plus className="w-4.5 h-4.5" />
                Add
              </button>
            </form>
          </div>

        </div>

        {/* Right Column: Links, Financial entries, and Contract guidelines */}
        <div className="space-y-6">
          
          {/* Card A: Staging Destination Links (Client visual parameters) */}
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-md space-y-4">
            <h3 className="font-bold text-slate-200 uppercase tracking-widest text-[10px] border-b border-slate-850 pb-2 flex items-center gap-1.5">
              <Link className="w-4 h-4 text-pink-400" />
              Links do Projeto comercial
            </h3>

            <form onSubmit={handleSaveUrls} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="text-slate-500 font-bold uppercase text-[9px] block">Endereço de Homologação / Staging</label>
                <input
                  type="url"
                  value={projectUrlInput}
                  onChange={e => setProjectUrlInput(e.target.value)}
                  placeholder={project.project_url || "https://staging-client.elevate.com"}
                  className="w-full bg-slate-950 text-white px-3 py-2 rounded-lg border border-slate-850 hover:border-slate-700 outline-none font-mono text-[11px]"
                />
                {project.project_url && (
                  <a
                    href={project.project_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-400 hover:underline inline-flex items-center gap-1 text-[10px] mt-1"
                  >
                    Ver prévia ao vivo <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-500 font-bold uppercase text-[9px] block">Domínio Oficial de Produção</label>
                <input
                  type="url"
                  value={finalUrlInput}
                  onChange={e => setFinalUrlInput(e.target.value)}
                  placeholder={project.final_url || "https://client-oficial.com.br"}
                  className="w-full bg-slate-950 text-white px-3 py-2 rounded-lg border border-slate-850 hover:border-slate-700 outline-none font-mono text-[11px]"
                />
                {project.final_url && (
                  <a
                    href={project.final_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-emerald-400 hover:underline inline-flex items-center gap-1 text-[10px] mt-1"
                  >
                    Acessar domínio oficial <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-750 font-bold py-2 rounded-lg transition text-[11px] flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                Salvar Links e URLs
              </button>
            </form>
          </div>

          {/* Card B: Project Invoicing Ledger ledger */}
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-md space-y-4">
            <h3 className="font-bold text-slate-200 uppercase tracking-widest text-[10px] border-b border-slate-850 pb-2 flex items-center gap-1.5">
              <DollarSign className="w-4 h-4 text-emerald-400" />
              Controle de Faturamento do Lote
            </h3>

            {projectInvoice ? (
              <div className="space-y-3.5 text-xs text-slate-350">
                <div className="flex justify-between items-center bg-slate-950/60 p-3 rounded-lg border border-slate-850">
                  <div>
                    <span className="text-[8px] text-slate-500 font-extrabold uppercase block tracking-wider">Valor Contratado</span>
                    <span className="text-white font-extrabold text-sm block mt-0.5">R$ {projectInvoice.total_value.toLocaleString('pt-BR')}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[8px] text-slate-500 font-extrabold uppercase block tracking-wider">Status Financeiro</span>
                    <span className={`text-[9.5px] font-bold px-2 py-0.5 rounded uppercase mt-1 inline-block
                      ${projectInvoice.status === 'pago_completo' ? 'bg-green-500/10 text-green-400 border border-green-500/15' :
                        projectInvoice.status === 'pago_parcialmente' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/15' :
                        'bg-red-500/10 text-red-500 border border-red-500/15'}`}>
                      {projectInvoice.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5 text-[11px]">
                  <div className="flex justify-between items-center text-slate-400">
                    <span>Valores Recebidos:</span>
                    <span className="font-semibold text-emerald-400 font-mono">R$ {projectInvoice.paid_value.toLocaleString('pt-BR')}</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-400">
                    <span>Valores Pendentes adicionais:</span>
                    <span className="font-semibold text-amber-500 font-mono">R$ {projectInvoice.pending_value.toLocaleString('pt-BR')}</span>
                  </div>
                </div>

                {/* Bypass payment confirmation button */}
                {projectInvoice.status !== 'pago_completo' && (
                  <button
                    onClick={() => confirmProjectPaymentFlow(project.id)}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 rounded-lg text-[10px] tracking-widest transition-all cursor-pointer flex items-center justify-center gap-1.5 uppercase shadow-md shadow-emerald-950/20"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Registrar Baixa Financeira
                  </button>
                )}
              </div>
            ) : (
              <p className="text-[11px] text-slate-500 italic">Nenhum faturamento ou lançamento financeiro mapeado para este contrato.</p>
            )}
          </div>

          {/* Card C: Bonus delivery criteria guidelines */}
          {matchedService && matchedService.possible_bonus && (
            <div className="bg-indigo-950/10 border border-indigo-900/25 p-5 rounded-xl shadow-sm text-xs">
              <span className="text-indigo-400 font-bold uppercase text-[9px] flex items-center gap-1">
                <Plus className="w-3.5 h-3.5" />
                Bônus Comercial Acordado
              </span>
              <p className="text-slate-350 italic mt-1.5 font-medium leading-relaxed bg-slate-950/40 p-2.5 rounded border border-slate-900/50">
                "{matchedService.possible_bonus}"
              </p>
              <span className="text-[9.5px] text-slate-450 block mt-2 font-semibold">Garantir a liberação e deploy deste brinde junto com a homologação oficial do projeto.</span>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
