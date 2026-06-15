import React, { useState } from 'react';
import { DatabaseProvider, useDatabase } from './services/database';
import {
  Lead,
  Copy,
  Niche,
  Service,
  Proposal,
  Project,
  CalendarEvent,
  Task,
  FinancialRecord,
  LibraryItem,
  LeadStatus,
  ProjectStatus,
  ProposalStatus,
  TaskStatus,
  PriorityType,
  CalendarEventType
} from './types';

// Importing beautiful client pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Leads from './pages/Leads';
import LeadDetails from './pages/LeadDetails';
import Copies from './pages/Copies';
import Niches from './pages/Niches';
import Services from './pages/Services';
import Proposals from './pages/Proposals';
import Projects from './pages/Projects';
import ProjectDetails from './pages/ProjectDetails';
import Calendar from './pages/Calendar';
import Tasks from './pages/Tasks';
import Financial from './pages/Financial';
import Library from './pages/Library';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import AICenter from './pages/AICenter';

import {
  Compass,
  LayoutDashboard,
  Users,
  Copy as CopyIcon,
  Briefcase,
  FileText,
  Settings as SettingsIcon,
  LogOut,
  CalendarDays,
  CheckSquare,
  DollarSign,
  Layers,
  TrendingDown,
  ChevronRight,
  TrendingUp,
  Search,
  Plus,
  Bell,
  X,
  User,
  Activity,
  Menu,
  ChevronLeft,
  FileSpreadsheet,
  Image as ImageIcon,
  Brain
} from 'lucide-react';

function AppContent() {
  const {
    user,
    logout,
    settings,
    niches,
    services,
    leads,
    copies,
    proposals,
    projects,
    tasks,
    financials,
    library,
    calendar,
    addLead,
    updateLead,
    addCopy,
    updateCopy,
    addNiche,
    updateNiche,
    addService,
    updateService,
    addProposal,
    updateProposal,
    addProject,
    updateProject,
    addCalendarEvent,
    updateCalendarEvent,
    addTask,
    updateTask,
    addFinancialRecord,
    updateFinancialRecord,
    addLibraryItem,
    updateLibraryItem,
    resetAllData
  } = useDatabase();

  // Basic Router State
  const [currentPage, setCurrentPage] = useState<string>('login');
  const [pageParams, setPageParams] = useState<any>({});
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Global search text
  const [globalSearch, setGlobalSearch] = useState('');

  // Modals active states
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<any | null>(null);

  // Redirect to login if user not logged in
  if (!user) {
    return <Login onLoginSuccess={() => setCurrentPage('dashboard')} />;
  }

  // Handle centralized routing
  const navigateTo = (page: string, params: any = {}) => {
    setCurrentPage(page);
    setPageParams(params);
    setMobileMenuOpen(false); // Auto close mobile drawer
  };

  const handleGlobalSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!globalSearch.trim()) return;
    
    // Quick search routing
    const matchLead = leads.find(l => l.company_name.toLowerCase().includes(globalSearch.toLowerCase()));
    if (matchLead) {
      navigateTo('lead-details', { id: matchLead.id });
      setGlobalSearch('');
      alert(`Lead encontrado! Abrindo ficha de "${matchLead.company_name}"`);
    } else {
      alert(`Nenhum cliente ou projeto localizado com o termo "${globalSearch}"`);
    }
  };

  // Preset specific modal triggers
  const openCreateProposalForLead = (leadObj: Lead) => {
    setSelectedItem({
      lead_id: leadObj.id,
      client_name: leadObj.company_name,
      service_name: leadObj.offered_service,
      value: leadObj.proposed_value,
      payment_method: 'Sinal de 50% + 50% na aprovação',
      bonus: 'Instalação de Pixel e Setup Google Ads de brinde',
      final_message: `Olá, ${leadObj.responsible_name}! Conforme conversamos, segue nossa proposta para o projeto de ${leadObj.offered_service}. Investimento total de R$ ${leadObj.proposed_value}. Qualquer dúvida, estou à disposição!`,
      notes: `Gerado automaticamente via painel de CRM.`,
      status: 'enviada',
      valid_until: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    });
    setActiveModal('create-proposal');
  };

  const openCreateProposalForServicePreset = (serviceName: string, servicePrice: number) => {
    setSelectedItem({
      client_name: 'Novo Cliente Corporativo',
      service_name: serviceName,
      value: servicePrice,
      payment_method: 'À vista com 10% desconto ou 3x no Cartão',
      bonus: 'Hospedagem inclusa por 30 dias',
      final_message: `Prezado cliente, segue orçamento oficial para implantação de ${serviceName}. Investimento: R$ ${servicePrice}. Aguardo seu retorno para iniciarmos!`,
      status: 'rascunho'
    });
    setActiveModal('create-proposal');
  };

  const openQuickCRMWithMockupPreset = (imageUrl: string) => {
    setSelectedItem({
      image_url: imageUrl,
      proposed_value: 1200,
      status: 'imagem_criada'
    });
    setActiveModal('create-lead');
  };

  return (
    <div className="min-h-screen bg-[#070b13] text-slate-100 flex font-sans antialiased overflow-x-hidden">
      
      {/* 1. LEFT SIDEBAR: Premium graphite side drawer (Hidden on mobile) */}
      <aside className={`w-[250px] bg-[#0c121e] border-r border-slate-850 flex flex-col justify-between shrink-0 fixed inset-y-0 left-0 z-40 transition-transform duration-300 md:translate-x-0
        ${mobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full md:translate-x-0'}`}>
        
        <div className="space-y-6">
          {/* Brand header */}
          <div className="p-5 border-b border-slate-850 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8.5 h-8.5 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center font-black text-white text-base tracking-widest shadow-md shadow-blue-900/30 font-mono">
                E
              </div>
              <div>
                <span className="font-extrabold text-sm text-white block tracking-tight font-sans">Elevate OS</span>
                <span className="text-[10px] text-blue-500 font-bold uppercase tracking-widest block leading-none font-mono">Operations Unit</span>
              </div>
            </div>
            
            {/* Mobile close trigger */}
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="md:hidden text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="px-3.5 space-y-1.5 overflow-y-auto max-h-[70vh] scrollbar-thin">
            
            <p className="text-[9px] uppercase tracking-widest font-black text-slate-500 px-3 pb-1">Painéis Principais</p>

            <button
              onClick={() => navigateTo('dashboard')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition cursor-pointer
                ${currentPage === 'dashboard' ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/40 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-850/40'}`}
            >
              <LayoutDashboard className="w-4 h-4 shrink-0" />
              Geral / Dashboard
            </button>

            <button
              onClick={() => navigateTo('crm')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition cursor-pointer
                ${currentPage === 'crm' || currentPage === 'lead-details' ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/40 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-850/40'}`}
            >
              <Users className="w-4 h-4 shrink-0" />
              CRM / Prospecção
            </button>

            <p className="text-[9px] uppercase tracking-widest font-black text-slate-500 px-3 pt-4 pb-1">Comercial</p>

            <button
              onClick={() => navigateTo('copies')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition cursor-pointer
                ${currentPage === 'copies' ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/40 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-850/40'}`}
            >
              <CopyIcon className="w-4 h-4 shrink-0" />
              Modelos de Copies
            </button>

            <button
              onClick={() => navigateTo('niches')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition cursor-pointer
                ${currentPage === 'niches' ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/40 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-850/40'}`}
            >
              <Compass className="w-4 h-4 shrink-0" />
              Nichos Mapeados
            </button>

            <button
              onClick={() => navigateTo('services')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition cursor-pointer
                ${currentPage === 'services' ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/40 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-850/40'}`}
            >
              <Briefcase className="w-4 h-4 shrink-0" />
              Serviços / Escopos
            </button>

            <button
              onClick={() => navigateTo('proposals')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition cursor-pointer
                ${currentPage === 'proposals' ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/40 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-850/40'}`}
            >
              <FileSpreadsheet className="w-4 h-4 shrink-0" />
              Propostas Enviadas
            </button>

            <p className="text-[9px] uppercase tracking-widest font-black text-slate-500 px-3 pt-4 pb-1">Operacional & Delivery</p>

            <button
              onClick={() => navigateTo('projects')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition cursor-pointer
                ${currentPage === 'projects' || currentPage === 'project-details' ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/40 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-850/40'}`}
            >
              <Layers className="w-4 h-4 shrink-0" />
              Projetos Ativos (Filtro)
            </button>

            <button
              onClick={() => navigateTo('calendar')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition cursor-pointer
                ${currentPage === 'calendar' ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/40 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-850/40'}`}
            >
              <CalendarDays className="w-4 h-4 shrink-0" />
              Agenda / Datas
            </button>

            <button
              onClick={() => navigateTo('tasks')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition cursor-pointer
                ${currentPage === 'tasks' ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/40 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-850/40'}`}
            >
              <CheckSquare className="w-4 h-4 shrink-0" />
              Afazeres Equipe
            </button>

            <p className="text-[9px] uppercase tracking-widest font-black text-slate-500 px-3 pt-4 pb-1">Administrativo</p>

            <button
              onClick={() => navigateTo('financial')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition cursor-pointer
                ${currentPage === 'financial' ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/40 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-850/40'}`}
            >
              <DollarSign className="w-4 h-4 shrink-0" />
              Caixa / Financeiro
            </button>

            <button
              onClick={() => navigateTo('library')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition cursor-pointer
                ${currentPage === 'library' ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/40 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-850/40'}`}
            >
              <ImageIcon className="w-4 h-4 shrink-0" />
              Biblioteca de Mockups
            </button>

            <button
              onClick={() => navigateTo('ai-center')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition cursor-pointer
                ${currentPage === 'ai-center' ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/40 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-850/40'}`}
            >
              <Brain className="w-4 h-4 shrink-0" />
              Central de IAs
            </button>

            <button
              onClick={() => navigateTo('reports')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition cursor-pointer
                ${currentPage === 'reports' ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/40 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-850/40'}`}
            >
              <TrendingUp className="w-4 h-4 shrink-0" />
              Relatórios Geral / Stats
            </button>

            <button
              onClick={() => navigateTo('settings')}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition cursor-pointer
                ${currentPage === 'settings' ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/40 font-bold' : 'text-slate-400 hover:text-white hover:bg-slate-850/40'}`}
            >
              <SettingsIcon className="w-4 h-4 shrink-0" />
              Ajustes Gerais
            </button>

          </nav>
        </div>

        {/* User logout footer */}
        <div className="p-4 border-t border-slate-850 bg-slate-950/20 text-xs">
          <div className="flex items-center gap-3 mb-3 pl-1">
            <div className="w-8.5 h-8.5 rounded-full bg-blue-600/10 border border-blue-500/20 flex items-center justify-center font-bold text-blue-400">
              {user.name.slice(0, 1).toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <span className="font-bold text-white block truncate leading-tight">{user.name}</span>
              <span className="text-[10px] text-slate-500 block truncate leading-none">Lucas Silva (Sócio)</span>
            </div>
          </div>
          
          <button
            onClick={() => logout()}
            className="w-full bg-[#182335]/40 hover:bg-red-950/10 hover:text-red-400 border border-slate-800 text-slate-400 py-2 rounded-xl text-xs font-medium cursor-pointer transition flex items-center justify-center gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            Desconectar
          </button>
        </div>

      </aside>

      {/* 2. CHOSEN MAIN APP FRAME */}
      <div className="flex-1 flex flex-col md:pl-[250px] min-h-screen">
        
        {/* TOP BAR */}
        <header className="h-[65px] bg-[#0c121e] border-b border-slate-850 px-6 flex items-center justify-between sticky top-0 z-30 shadow-sm shrink-0">
          
          {/* Burger menu on Mobile */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden text-slate-400 hover:text-white p-1.5 hover:bg-slate-850 rounded-xl cursor-pointer"
            >
              <Menu className="w-5.5 h-5.5" />
            </button>

            {/* Global quick leads mapping search */}
            <form onSubmit={handleGlobalSearchSubmit} className="relative hidden sm:block w-72 md:w-96">
              <Search className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400 w-5 h-5 my-auto" />
              <input
                type="text"
                value={globalSearch}
                onChange={e => setGlobalSearch(e.target.value)}
                placeholder="Pesquisar faturamento de prospecção do cliente..."
                className="w-full bg-[#070b13] text-white pl-10 pr-4 py-2 rounded-xl border border-slate-850 hover:border-slate-700 text-xs outline-none transition"
              />
            </form>
          </div>

          {/* Quick action triggers */}
          <div className="flex items-center gap-3">
            
            <button
              onClick={() => {
                setSelectedItem(null);
                setActiveModal('create-lead');
              }}
              className="bg-blue-600 hover:bg-blue-500 text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Mapear Lead
            </button>

            <div className="w-px h-6 bg-slate-800 hidden sm:block" />

            {/* Indicator alerts */}
            <button className="text-slate-400 hover:text-white p-2 hover:bg-slate-850/50 rounded-xl cursor-pointer relative hidden sm:block">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-blue-500 rounded-full" />
            </button>

            {/* Admin identity display */}
            <div className="hidden sm:flex items-center gap-2.5">
              <div className="text-right">
                <span className="text-[10.5px] font-bold text-white block leading-tight">{settings.agency_name}</span>
                <span className="text-[9px] text-blue-500 font-extrabold uppercase tracking-widest block leading-none font-mono">Operations unit</span>
              </div>
            </div>

          </div>

        </header>

        {/* CHOSEN SCREEN AREA */}
        <main className="flex-grow p-6 md:p-8 overflow-y-auto">
          {currentPage === 'dashboard' && (
            <Dashboard
              onNavigate={navigateTo}
              openQuickLeadModal={() => { setSelectedItem(null); setActiveModal('create-lead'); }}
              openQuickProposalModal={() => { setSelectedItem(null); setActiveModal('create-proposal'); }}
              openQuickEventModal={() => { setSelectedItem(null); setActiveModal('create-event'); }}
            />
          )}

          {currentPage === 'crm' && (
            <Leads
              onNavigate={navigateTo}
              onEditLead={(lead) => { setSelectedItem(lead); setActiveModal('edit-lead'); }}
              openCreateLeadModal={() => { setSelectedItem(null); setActiveModal('create-lead'); }}
            />
          )}

          {currentPage === 'lead-details' && (
            <LeadDetails
              leadId={pageParams.id}
              onNavigate={navigateTo}
              openCreateProposalModalForLead={openCreateProposalForLead}
            />
          )}

          {currentPage === 'copies' && (
            <Copies
              onEditCopy={(copy) => { setSelectedItem(copy); setActiveModal('edit-copy'); }}
              openCreateCopyModal={() => { setSelectedItem(null); setActiveModal('create-copy'); }}
            />
          )}

          {currentPage === 'niches' && (
            <Niches
              onEditNiche={(niche) => { setSelectedItem(niche); setActiveModal('edit-niche'); }}
              openCreateNicheModal={() => { setSelectedItem(null); setActiveModal('create-niche'); }}
              onQuickCreateLeadFromNiche={(nicheName) => {
                setSelectedItem({ niche: nicheName, proposed_value: 1500 });
                setActiveModal('create-lead');
              }}
              onQuickCreateCopyFromNiche={(nicheName) => {
                setSelectedItem({ niche: nicheName, message: `Olá! Proposta comercial para ${nicheName}...` });
                setActiveModal('create-copy');
              }}
            />
          )}

          {currentPage === 'services' && (
            <Services
              onEditService={(service) => { setSelectedItem(service); setActiveModal('edit-service'); }}
              openCreateServiceModal={() => { setSelectedItem(null); setActiveModal('create-service'); }}
              onNavigateToCreateProposalForService={openCreateProposalForServicePreset}
              onNavigateToProjectsForService={(servName) => navigateTo('projects')}
            />
          )}

          {currentPage === 'proposals' && (
            <Proposals
              onEditProposal={(prop) => { setSelectedItem(prop); setActiveModal('edit-proposal'); }}
              openCreateProposalModal={() => { setSelectedItem(null); setActiveModal('create-proposal'); }}
              onNavigate={navigateTo}
            />
          )}

          {currentPage === 'projects' && (
            <Projects
              onNavigate={navigateTo}
              openCreateProjectModal={() => { setSelectedItem(null); setActiveModal('create-project'); }}
              onEditProject={(proj) => { setSelectedItem(proj); setActiveModal('edit-project'); }}
            />
          )}

          {currentPage === 'project-details' && (
            <ProjectDetails
              projectId={pageParams.id}
              onNavigate={navigateTo}
            />
          )}

          {currentPage === 'calendar' && (
            <Calendar
              onEditEvent={(ev) => { setSelectedItem(ev); setActiveModal('edit-event'); }}
              openCreateEventModal={() => { setSelectedItem(null); setActiveModal('create-event'); }}
            />
          )}

          {currentPage === 'tasks' && (
            <Tasks
              onEditTask={(tsk) => { setSelectedItem(tsk); setActiveModal('edit-task'); }}
              openCreateTaskModal={() => { setSelectedItem(null); setActiveModal('create-task'); }}
            />
          )}

          {currentPage === 'financial' && (
            <Financial
              onEditRecord={(rec) => { setSelectedItem(rec); setActiveModal('edit-record'); }}
              openCreateRecordModal={() => { setSelectedItem(null); setActiveModal('create-record'); }}
            />
          )}

          {currentPage === 'library' && (
            <Library
              onEditItem={(item) => { setSelectedItem(item); setActiveModal('edit-library-item'); }}
              openCreateItemModal={() => { setSelectedItem(null); setActiveModal('create-library-item'); }}
              onNavigateToCRMWithMockup={openQuickCRMWithMockupPreset}
            />
          )}

          {currentPage === 'ai-center' && <AICenter />}

          {currentPage === 'reports' && <Reports />}

          {currentPage === 'settings' && <Settings />}
        </main>

      </div>

      {/* CENTRALIZED MODALS PANEL */}
      {/* 1. Modal: Mapear Lead (Create or Edit) */}
      {(activeModal === 'create-lead' || activeModal === 'edit-lead') && (
        <ModalWrapper
          title={activeModal === 'create-lead' ? 'Mapear Novo Lead CRM' : 'Editar Informações do Lead'}
          onClose={() => setActiveModal(null)}
        >
          <LeadForm
            selectedLead={selectedItem}
            niches={niches}
            services={services}
            cookies={copies}
            onSave={(formData) => {
              if (activeModal === 'create-lead') {
                addLead(formData);
              } else {
                updateLead(selectedItem.id, formData);
              }
              setActiveModal(null);
            }}
          />
        </ModalWrapper>
      )}

      {/* 2. Modal: Copy Editor (Create or Edit) */}
      {(activeModal === 'create-copy' || activeModal === 'edit-copy') && (
        <ModalWrapper
          title={activeModal === 'create-copy' ? 'Adicionar Copy / Roteiro Comercial' : 'Editar Roteiro Comercial'}
          onClose={() => setActiveModal(null)}
        >
          <CopyForm
            defaultValue={selectedItem}
            niches={niches}
            onSave={(formData) => {
              if (activeModal === 'create-copy') {
                addCopy(formData);
              } else {
                updateCopy(selectedItem.id, formData);
              }
              setActiveModal(null);
            }}
          />
        </ModalWrapper>
      )}

      {/* 3. Modal: Proposal generator */}
      {(activeModal === 'create-proposal' || activeModal === 'edit-proposal') && (
        <ModalWrapper
          title={activeModal === 'create-proposal' ? 'Gerar Orçamento / Proposta Comercial' : 'Editar Proposta'}
          onClose={() => setActiveModal(null)}
        >
          <ProposalForm
            defaultValue={selectedItem}
            leads={leads}
            services={services}
            onSave={(formData) => {
              if (activeModal === 'create-proposal') {
                addProposal(formData);
              } else {
                updateProposal(selectedItem.id, formData);
              }
              setActiveModal(null);
            }}
          />
        </ModalWrapper>
      )}

      {/* 4. Modal: Create or Edit Projects Contract */}
      {(activeModal === 'create-project' || activeModal === 'edit-project') && (
        <ModalWrapper
          title={activeModal === 'create-project' ? 'Iniciar Contrato Ativo' : 'Editar Contrato'}
          onClose={() => setActiveModal(null)}
        >
          <ProjectForm
            defaultValue={selectedItem}
            services={services}
            onSave={(formData) => {
              if (activeModal === 'create-project') {
                addProject(formData);
              } else {
                updateProject(selectedItem.id, formData);
              }
              setActiveModal(null);
            }}
          />
        </ModalWrapper>
      )}

      {/* 5. Modal: Event Scheduler */}
      {(activeModal === 'create-event' || activeModal === 'edit-event') && (
        <ModalWrapper
          title={activeModal === 'create-event' ? 'Agendar Compromisso Agenda' : 'Editar Compromisso'}
          onClose={() => setActiveModal(null)}
        >
          <EventForm
            defaultValue={selectedItem}
            leads={leads}
            projects={projects}
            onSave={(formData) => {
              if (activeModal === 'create-event') {
                addCalendarEvent(formData);
              } else {
                updateCalendarEvent(selectedItem.id, formData);
              }
              setActiveModal(null);
            }}
          />
        </ModalWrapper>
      )}

      {/* 6. Modal: Register Task */}
      {(activeModal === 'create-task' || activeModal === 'edit-task') && (
        <ModalWrapper
          title={activeModal === 'create-task' ? 'Registrar Tarefa Interna' : 'Editar Tarefa'}
          onClose={() => setActiveModal(null)}
        >
          <TaskForm
            defaultValue={selectedItem}
            projects={projects}
            onSave={(formData) => {
              if (activeModal === 'create-task') {
                addTask(formData);
              } else {
                updateTask(selectedItem.id, formData);
              }
              setActiveModal(null);
            }}
          />
        </ModalWrapper>
      )}

      {/* 7. Modal: Register financial records */}
      {(activeModal === 'create-record' || activeModal === 'edit-record') && (
        <ModalWrapper
          title={activeModal === 'create-record' ? 'Lançamento Controle Caixa' : 'Editar Lançamento Caixa'}
          onClose={() => setActiveModal(null)}
        >
          <FinancialForm
            defaultValue={selectedItem}
            projects={projects}
            onSave={(formData) => {
              if (activeModal === 'create-record') {
                addFinancialRecord(formData);
              } else {
                updateFinancialRecord(selectedItem.id, formData);
              }
              setActiveModal(null);
            }}
          />
        </ModalWrapper>
      )}

      {/* 8. Modal: Creative library asset */}
      {(activeModal === 'create-library-item' || activeModal === 'edit-library-item') && (
        <ModalWrapper
          title={activeModal === 'create-library-item' ? 'Adicionar Ativo Mockup' : 'Editar Mockup'}
          onClose={() => setActiveModal(null)}
        >
          <LibraryForm
            defaultValue={selectedItem}
            copies={copies}
            onSave={(formData) => {
              if (activeModal === 'create-library-item') {
                addLibraryItem(formData);
              } else {
                updateLibraryItem(selectedItem.id, formData);
              }
              setActiveModal(null);
            }}
          />
        </ModalWrapper>
      )}

      {/* 9. Modal: Edit Niche */}
      {(activeModal === 'create-niche' || activeModal === 'edit-niche') && (
        <ModalWrapper
          title={activeModal === 'create-niche' ? 'Adicionar Nicho Estratégico' : 'Editar Nicho Estratégico'}
          onClose={() => setActiveModal(null)}
        >
          <NicheForm
            defaultValue={selectedItem}
            onSave={(formData) => {
              if (activeModal === 'create-niche') {
                addNiche(formData);
              } else {
                updateNiche(selectedItem.id, formData);
              }
              setActiveModal(null);
            }}
          />
        </ModalWrapper>
      )}

      {/* 10. Modal: Edit Service */}
      {(activeModal === 'create-service' || activeModal === 'edit-service') && (
        <ModalWrapper
          title={activeModal === 'create-service' ? 'Adicionar Novo Serviço Catalogo' : 'Editar Serviço Catalogo'}
          onClose={() => setActiveModal(null)}
        >
          <ServiceForm
            defaultValue={selectedItem}
            onSave={(formData) => {
              if (activeModal === 'create-service') {
                addService(formData);
              } else {
                updateService(selectedItem.id, formData);
              }
              setActiveModal(null);
            }}
          />
        </ModalWrapper>
      )}

    </div>
  );
}

// ----------------------------------------------------
// DEDICATED MODAL COMPOSE WRAPPER
// ----------------------------------------------------
interface ModalWrapperProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

function ModalWrapper({ title, onClose, children }: ModalWrapperProps) {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-55 overflow-y-auto">
      <div className="bg-[#0c121e] border border-slate-800 rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl relative">
        {/* Header */}
        <div className="p-5 border-b border-slate-850 flex items-center justify-between bg-slate-950/40 shrink-0">
          <h2 className="text-sm font-bold text-slate-100 uppercase tracking-wider">{title}</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 hover:bg-slate-850 rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content body with custom scroll */}
        <div className="p-6 overflow-y-auto flex-grow space-y-4 font-sans">
          {children}
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// COMPONENT: FORM CRM (LEADS)
// ----------------------------------------------------
function LeadForm({ selectedLead, niches, services, cookies, onSave }: any) {
  const [companyName, setCompanyName] = useState(selectedLead?.company_name || '');
  const [responsibleName, setResponsibleName] = useState(selectedLead?.responsible_name || '');
  const [whatsapp, setWhatsapp] = useState(selectedLead?.whatsapp || '');
  const [instagram, setInstagram] = useState(selectedLead?.instagram || '@');
  const [city, setCity] = useState(selectedLead?.city || 'São Paulo - SP');
  const [niche, setNiche] = useState(selectedLead?.niche || niches[0]?.name || 'Odontologia');
  const [offeredService, setOfferedService] = useState(selectedLead?.offered_service || services[0]?.name || 'Landing Page Básica');
  const [proposedValue, setProposedValue] = useState(selectedLead?.proposed_value || 1200);
  const [nextAction, setNextAction] = useState(selectedLead?.next_action || 'Montar mockup em figma e mandar direct');
  const [nextFollowup, setNextFollowup] = useState(selectedLead?.next_followup_date || '2026-06-20');
  const [notes, setNotes] = useState(selectedLead?.notes || '');
  const [imageUrl, setImageUrl] = useState(selectedLead?.image_url || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      company_name: companyName,
      responsible_name: responsibleName,
      whatsapp,
      instagram,
      city,
      niche,
      offered_service: offeredService,
      proposed_value: Number(proposedValue),
      next_action: nextAction,
      next_followup_date: nextFollowup,
      notes,
      image_url: imageUrl,
      status: selectedLead?.status || 'novo_lead',
      source: selectedLead?.source || 'Instagram Outbound'
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5Col">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Empresa do Prospect</label>
          <input
            type="text"
            value={companyName}
            onChange={e => setCompanyName(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white font-semibold outline-none focus:border-blue-500"
            required
            placeholder="Ex: Barbearia do Zé"
          />
        </div>
        <div className="space-y-1.5Col">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Nome do Responsável</label>
          <input
            type="text"
            value={responsibleName}
            onChange={e => setResponsibleName(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white font-semibold outline-none focus:border-blue-500"
            required
            placeholder="Ex: Zé Carlos"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5Col">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">WhatsApp Comercial</label>
          <input
            type="text"
            value={whatsapp}
            onChange={e => setWhatsapp(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white font-mono outline-none focus:border-blue-500"
            required
            placeholder="EX: (11) 98888-7777"
          />
        </div>
        <div className="space-y-1.5Col">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Instagram Oficial</label>
          <input
            type="text"
            value={instagram}
            onChange={e => setInstagram(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white outline-none focus:border-blue-500"
            placeholder="@estabelecimento"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5Col">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Nicho Estratégico</label>
          <select
            value={niche}
            onChange={e => setNiche(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white outline-none focus:border-blue-500 cursor-pointer"
          >
            {niches.map((n: Niche) => (
              <option key={n.id} value={n.name}>{n.name}</option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5Col">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Serviço Oferecido</label>
          <select
            value={offeredService}
            onChange={e => setOfferedService(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white outline-none focus:border-blue-500 cursor-pointer"
          >
            {services.map((s: Service) => (
              <option key={s.id} value={s.name}>{s.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5Col">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Valor Mapeado (R$)</label>
          <input
            type="number"
            value={proposedValue}
            onChange={e => setProposedValue(Number(e.target.value))}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white font-mono outline-none focus:border-blue-500"
            required
          />
        </div>
        <div className="space-y-1.5Col">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Cidade / State</label>
          <input
            type="text"
            value={city}
            onChange={e => setCity(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-slate-500 font-bold uppercase tracking-wider block">Próxima Ação operacional</label>
        <input
          type="text"
          value={nextAction}
          onChange={e => setNextAction(e.target.value)}
          className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white outline-none focus:border-blue-500"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Data Limite de Follow-up</label>
          <input
            type="date"
            value={nextFollowup}
            onChange={e => setNextFollowup(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white font-mono outline-none focus:border-blue-500"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Imagem / Mockup de Pitch URL</label>
          <input
            type="url"
            value={imageUrl}
            onChange={e => setImageUrl(e.target.value)}
            placeholder="https://images.unsplash.com/photo-..."
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-slate-300 font-mono outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-slate-500 font-bold uppercase tracking-wider block">Historico / Anotações</label>
        <textarea
          value={notes}
          onChange={e => setNotes(e.target.value)}
          rows={3}
          className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-slate-100 outline-none focus:border-blue-500 font-mono leading-relaxed"
          placeholder="Ex: Reagendou chamada..."
        />
      </div>

      <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 rounded-xl cursor-pointer transition text-xs uppercase tracking-widest">
        Salvar Dados do Lead
      </button>
    </form>
  );
}

// ----------------------------------------------------
// COMPONENT: FORM COPY
// ----------------------------------------------------
function CopyForm({ defaultValue, niches, onSave }: any) {
  const [title, setTitle] = useState(defaultValue?.title || '');
  const [type, setType] = useState(defaultValue?.type || 'abordagem_inicial');
  const [niche, setNiche] = useState(defaultValue?.niche || 'Dentista');
  const [service, setService] = useState(defaultValue?.service || 'Landing Page Profissional');
  const [message, setMessage] = useState(defaultValue?.message || '');
  const [objective, setObjective] = useState(defaultValue?.objective || 'Chamar atenção para o direct');
  const [notes, setNotes] = useState(defaultValue?.notes || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      title,
      type,
      niche,
      service,
      message,
      objective,
      notes
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Título do Roteiro / Rascunho</label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white font-semibold outline-none focus:border-blue-500"
            required
            placeholder="Ex: Abordagem fria Clinicas"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Fase Comercial da Copy</label>
          <select
            value={type}
            onChange={e => setType(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white outline-none focus:border-blue-500 cursor-pointer"
          >
            <option value="abordagem_inicial">Abordagem Inicial</option>
            <option value="follow_up">Follow Up Visual</option>
            <option value="envio_proposta">Envio de Proposta</option>
            <option value="fechamento">Fechamento Comercial</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Nicho Estimulado</label>
          <select
            value={niche}
            onChange={e => setNiche(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white outline-none focus:border-blue-500 cursor-pointer"
          >
            {niches.map((n: Niche) => (
              <option key={n.id} value={n.name}>{n.name}</option>
            ))}
            <option value="Geral">Geral / Sem Nicho</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Objetivo / Meta Proposta</label>
          <input
            type="text"
            value={objective}
            onChange={e => setObjective(e.target.value)}
            className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg text-white outline-none focus:border-blue-500"
            required
            placeholder="Ex: Obter Whatsapp"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-slate-500 font-bold uppercase tracking-wider block">Serviço de referência</label>
        <input
          type="text"
          value={service}
          onChange={e => setService(e.target.value)}
          className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg text-white outline-none focus:border-blue-500"
          required
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-slate-500 font-bold uppercase tracking-wider block">Roteiro da Mensagem (Suporta variáveis de tag)</label>
        <textarea
          value={message}
          onChange={e => setMessage(e.target.value)}
          rows={5}
          className="w-full bg-slate-950 border border-slate-850 px-3 py-2.5 rounded-lg text-slate-100 font-mono leading-relaxed outline-none focus:border-blue-500"
          placeholder="Use {client} e {company} no corpo..."
          required
        />
      </div>

      <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 rounded-xl cursor-pointer transition text-xs uppercase tracking-widest">
        Salvar Roteiro / Copy
      </button>
    </form>
  );
}

// ----------------------------------------------------
// COMPONENT: FORM PROPOSAL
// ----------------------------------------------------
function ProposalForm({ defaultValue, leads, services, onSave }: any) {
  const [clientName, setClientName] = useState(defaultValue?.client_name || leads[0]?.company_name || '');
  const [serviceName, setServiceName] = useState(defaultValue?.service_name || services[0]?.name || '');
  const [value, setValue] = useState(defaultValue?.value || 1500);
  const [paymentMethod, setPaymentMethod] = useState(defaultValue?.payment_method || 'Sinal de 50% + 50% na aprovação');
  const [bonus, setBonus] = useState(defaultValue?.bonus || 'Setup de Pixel Grátis');
  const [finalMessage, setFinalMessage] = useState(defaultValue?.final_message || '');
  const [validUntil, setValidUntil] = useState(defaultValue?.valid_until || '2026-06-25');
  const [notes, setNotes] = useState(defaultValue?.notes || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      client_name: clientName,
      service_name: serviceName,
      value: Number(value),
      payment_method: paymentMethod,
      bonus,
      final_message: finalMessage || `Olá, segue proposta formalizada para entrega de ${serviceName}. Investimento: R$ ${value}. Qualquer dúvida estou no chat!`,
      valid_until: validUntil,
      notes,
      status: defaultValue?.status || 'enviada',
      lead_id: defaultValue?.lead_id || null
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Nome do Cliente / Prospect</label>
          <input
            type="text"
            value={clientName}
            onChange={e => setClientName(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white font-semibold outline-none focus:border-blue-500"
            required
            placeholder="Ex: Clinica Odonto"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Serviço de Escopo Comercial</label>
          <select
            value={serviceName}
            onChange={e => setServiceName(e.target.value)}
            className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg text-white outline-none focus:border-blue-500 cursor-pointer"
          >
            {services.map((s: Service) => (
              <option key={s.id} value={s.name}>{s.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Investimento Comercial (R$)</label>
          <input
            type="number"
            value={value}
            onChange={e => setValue(Number(e.target.value))}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white font-mono outline-none focus:border-blue-500"
            required
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Validade Comercial</label>
          <input
            type="date"
            value={validUntil}
            onChange={e => setValidUntil(e.target.value)}
            className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg text-white font-mono outline-none focus:border-blue-500"
            required
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-slate-500 font-bold uppercase tracking-wider block">Garantia / Bônus Especial</label>
        <input
          type="text"
          value={bonus}
          onChange={e => setBonus(e.target.value)}
          className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-slate-200 outline-none focus:border-blue-500"
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-slate-500 font-bold uppercase tracking-wider block">Condições de Pagamento</label>
        <input
          type="text"
          value={paymentMethod}
          onChange={e => setPaymentMethod(e.target.value)}
          className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-slate-100 outline-none focus:border-blue-500"
          required
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-slate-500 font-bold uppercase tracking-wider block">Mensagem Formatada do Orçamento</label>
        <textarea
          value={finalMessage}
          onChange={e => setFinalMessage(e.target.value)}
          rows={3}
          className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-slate-300 outline-none focus:border-blue-500 leading-relaxed font-mono"
          placeholder="Será preenchido automaticamente se deixado em branco."
        />
      </div>

      <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 rounded-xl cursor-pointer transition text-xs uppercase tracking-widest">
        Gerar e Registrar Proposta
      </button>
    </form>
  );
}

// ----------------------------------------------------
// COMPONENT: FORM PROJECT
// ----------------------------------------------------
function ProjectForm({ defaultValue, services, onSave }: any) {
  const [clientName, setClientName] = useState(defaultValue?.client_name || '');
  const [serviceName, setServiceName] = useState(defaultValue?.service_name || services[0]?.name || '');
  const [value, setValue] = useState(defaultValue?.value || 1200);
  const [deliveryDate, setDeliveryDate] = useState(defaultValue?.delivery_date || '2026-06-25');
  const [priority, setPriority] = useState(defaultValue?.priority || 'media');
  const [responsible, setResponsible] = useState(defaultValue?.responsible || 'Lucas Silva');
  const [notes, setNotes] = useState(defaultValue?.notes || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      client_name: clientName,
      service_name: serviceName,
      value: Number(value),
      start_date: defaultValue?.start_date || new Date().toISOString().split('T')[0],
      delivery_date: deliveryDate,
      status: defaultValue?.status || 'coletando_informacoes',
      progress: defaultValue?.progress || 10,
      priority,
      responsible,
      notes,
      project_url: defaultValue?.project_url || '',
      final_url: defaultValue?.final_url || '',
      image_url: defaultValue?.image_url || '',
      checklist_completed: defaultValue?.checklist_completed || [],
      lead_id: defaultValue?.lead_id || null
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Nome do Cliente</label>
          <input
            type="text"
            value={clientName}
            onChange={e => setClientName(e.target.value)}
            className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg text-white font-bold outline-none focus:border-blue-500"
            required
            placeholder="Ex: Clínicas Dentais"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Serviço de escopo</label>
          <select
            value={serviceName}
            onChange={e => setServiceName(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white outline-none focus:border-blue-500 cursor-pointer"
          >
            {services.map((s: Service) => (
              <option key={s.id} value={s.name}>{s.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Valor do Contrato (R$)</label>
          <input
            type="number"
            value={value}
            onChange={e => setValue(Number(e.target.value))}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white outline-none focus:border-blue-500"
            required
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Prazo Operacional de Entrega</label>
          <input
            type="date"
            value={deliveryDate}
            onChange={e => setDeliveryDate(e.target.value)}
            className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg text-white outline-none focus:border-blue-500"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Prioridade</label>
          <select
            value={priority}
            onChange={e => setPriority(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white outline-none focus:border-blue-500 cursor-pointer"
          >
            <option value="baixa">Baixa prioridade</option>
            <option value="media">Média prioridade</option>
            <option value="alta">Alta prioridade</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Desenvolvedor Responsável</label>
          <input
            type="text"
            value={responsible}
            onChange={e => setResponsible(e.target.value)}
            className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg text-slate-200 font-semibold outline-none focus:border-blue-500"
            required
          />
        </div>
      </div>

      <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 rounded-xl cursor-pointer transition text-xs uppercase tracking-widest">
        Gravar Contrato Ativo
      </button>
    </form>
  );
}

// ----------------------------------------------------
// COMPONENT: FORM CALENDAR EVENT
// ----------------------------------------------------
function EventForm({ defaultValue, leads, projects, onSave }: any) {
  const [title, setTitle] = useState(defaultValue?.title || '');
  const [description, setDescription] = useState(defaultValue?.description || '');
  const [eventType, setEventType] = useState(defaultValue?.event_type || 'reuniao');
  const [relatedClient, setRelatedClient] = useState(defaultValue?.related_client || leads[0]?.company_name || 'Geral');
  const [startDate, setStartDate] = useState(defaultValue?.start_date?.split('T')[0] || '2026-06-15');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      title,
      description,
      event_type: eventType,
      related_client: relatedClient,
      start_date: `${startDate}T14:30:00.000Z`,
      end_date: `${startDate}T15:00:00.000Z`,
      status: defaultValue?.status || 'pendente',
      related_project_id: defaultValue?.related_project_id || null
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
      <div className="space-y-1.5">
        <label className="text-slate-500 font-bold uppercase tracking-wider block">Título do Compromisso</label>
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg text-white font-bold outline-none focus:border-blue-500"
          required
          placeholder="Ex: Call de Alinhamento"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Tipo de Compromisso</label>
          <select
            value={eventType}
            onChange={e => setEventType(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white outline-none focus:border-blue-500 cursor-pointer"
          >
            <option value="reuniao">Reunião Diagnóstico</option>
            <option value="follow_up">Follow-up Comercial</option>
            <option value="entrega_projeto">Entrega de Projeto</option>
            <option value="cobranca_pagamento">Cobrança Comercial</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Data do Compromisso</label>
          <input
            type="date"
            value={startDate}
            onChange={e => setStartDate(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white font-mono outline-none focus:border-blue-500"
            required
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-slate-500 font-bold uppercase tracking-wider block">Cliente Associado</label>
        <input
          type="text"
          value={relatedClient}
          onChange={e => setRelatedClient(e.target.value)}
          className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white outline-none focus:border-blue-500"
          placeholder="Ex: Barbearia Luxo"
          required
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-slate-500 font-bold uppercase tracking-wider block">Resumo do Roteiro / Local</label>
        <input
          type="text"
          value={description}
          onChange={e => setDescription(e.target.value)}
          className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg text-slate-300 outline-none focus:border-blue-500"
          placeholder="Ex: Google Meet, link no calendário..."
        />
      </div>

      <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 rounded-xl cursor-pointer transition text-xs uppercase tracking-widest">
        Agendar na Agenda da Agência
      </button>
    </form>
  );
}

// ----------------------------------------------------
// COMPONENT: FORM TASK
// ----------------------------------------------------
function TaskForm({ defaultValue, projects, onSave }: any) {
  const [title, setTitle] = useState(defaultValue?.title || '');
  const [description, setDescription] = useState(defaultValue?.description || '');
  const [dueDate, setDueDate] = useState(defaultValue?.due_date || '2026-06-15');
  const [priority, setPriority] = useState(defaultValue?.priority || 'media');
  const [clientName, setClientName] = useState(defaultValue?.client_name || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      title,
      description,
      client_name: clientName || 'Interno',
      due_date: dueDate,
      priority,
      status: defaultValue?.status || 'a_fazer',
      project_id: defaultValue?.project_id || null
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
      <div className="space-y-1.5">
        <label className="text-slate-500 font-bold uppercase tracking-wider block">Título da Tarefa</label>
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white font-bold outline-none focus:border-blue-500"
          required
          placeholder="Ex: Comprar registro de domínio"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Data Limite de Vencimento</label>
          <input
            type="date"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
            className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg text-white font-mono outline-none focus:border-blue-500"
            required
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Prioridade</label>
          <select
            value={priority}
            onChange={e => setPriority(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white outline-none focus:border-blue-500 cursor-pointer"
          >
            <option value="baixa">Baixa prioridade</option>
            <option value="media">Média prioridade</option>
            <option value="alta">Alta prioridade</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-slate-500 font-bold uppercase tracking-wider block">Identidade do Cliente Relacionado</label>
        <input
          type="text"
          value={clientName}
          onChange={e => setClientName(e.target.value)}
          className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg text-white outline-none focus:border-blue-500"
          placeholder="Deixe em branco para tarefa interna geral"
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-slate-500 font-bold uppercase tracking-wider block">Resumo do escopo operacional</label>
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          rows={3}
          className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg text-slate-350 outline-none focus:border-blue-500 text-xs"
        />
      </div>

      <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 rounded-xl cursor-pointer transition text-xs uppercase tracking-widest">
        Salvar Tarefa Equipe
      </button>
    </form>
  );
}

// ----------------------------------------------------
// COMPONENT: FORM FINANCIAL RECORD
// ----------------------------------------------------
function FinancialForm({ defaultValue, projects, onSave }: any) {
  const [clientName, setClientName] = useState(defaultValue?.client_name || '');
  const [serviceName, setServiceName] = useState(defaultValue?.service_name || '');
  const [totalValue, setTotalValue] = useState(defaultValue?.total_value || 1200);
  const [type, setType] = useState(defaultValue?.type || 'receita');
  const [category, setCategory] = useState(defaultValue?.category || 'Sinal Vendas');
  const [paymentMethod, setPaymentMethod] = useState(defaultValue?.payment_method || 'Pix');
  const [dueDate, setDueDate] = useState(defaultValue?.due_date || '2026-06-25');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      client_name: clientName,
      service_name: serviceName,
      total_value: Number(totalValue),
      paid_value: defaultValue?.paid_value || 0,
      pending_value: defaultValue?.pending_value || Number(totalValue),
      payment_method: paymentMethod,
      status: defaultValue?.status || 'pendente',
      category,
      type,
      due_date: dueDate,
      notes: defaultValue?.notes || '',
      project_id: defaultValue?.project_id || null
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Favorecido / Sacado</label>
          <input
            type="text"
            value={clientName}
            onChange={e => setClientName(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white font-bold outline-none focus:border-blue-500"
            required
            placeholder="Ex: Lucas Silva (Freelancer) ou Clinica Odonto"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Categoria Fatura</label>
          <input
            type="text"
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg text-slate-200 outline-none focus:border-blue-500"
            required
            placeholder="Ex: Licença Servidor, Adiantamento, Pagamento"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Tipo de Movimentação</label>
          <select
            value={type}
            onChange={e => setType(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white outline-none focus:border-blue-500 cursor-pointer"
          >
            <option value="receita">Receita (Entrada em caixa)</option>
            <option value="despesa">Despesa (Gargalo de custo)</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Valor Previsto (R$)</label>
          <input
            type="number"
            value={totalValue}
            onChange={e => setTotalValue(Number(e.target.value))}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white outline-none focus:border-blue-500 font-mono"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Aparelho / Condição Pagamento</label>
          <input
            type="text"
            value={paymentMethod}
            onChange={e => setPaymentMethod(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-slate-350 outline-none focus:border-blue-500"
            required
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Data de Vencimento</label>
          <input
            type="date"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
            className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg text-white font-mono outline-none focus:border-blue-500"
            required
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-slate-500 font-bold uppercase tracking-wider block">Escopo de serviço de contratação</label>
        <input
          type="text"
          value={serviceName}
          onChange={e => setServiceName(e.target.value)}
          className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white outline-none focus:border-blue-500"
          placeholder="Ex: Landing Page Advocacia"
        />
      </div>

      <button type="submit" className="w-full bg-blue-600 hover:bg-blue-505 text-white font-bold py-2.5 rounded-xl cursor-pointer transition text-xs uppercase tracking-widest">
        Salvar Transação Escriturada
      </button>
    </form>
  );
}

// ----------------------------------------------------
// COMPONENT: FORM LIBRARY MOCK_UP
// ----------------------------------------------------
function LibraryForm({ defaultValue, copies, onSave }: any) {
  const [title, setTitle] = useState(defaultValue?.title || '');
  const [niche, setNiche] = useState(defaultValue?.niche || 'Geral');
  const [imageUrl, setImageUrl] = useState(defaultValue?.image_url || defaultValue?.file_url || '');
  const [tags, setTags] = useState(defaultValue?.tags || 'minimalista, escuro, figma');
  const [result, setResult] = useState(defaultValue?.result || 'Mockup visual muito bem recebido, converteu lead.');
  const [notes, setNotes] = useState(defaultValue?.notes || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      title,
      niche,
      type: defaultValue?.type || 'landing_page',
      client_name: defaultValue?.client_name || 'Acervo Geral',
      image_url: imageUrl,
      file_url: imageUrl,
      result,
      tags,
      notes,
      copy_id: defaultValue?.copy_id || null
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Título do Ativo Mockup</label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white font-bold outline-none focus:border-blue-500"
            required
            placeholder="Ex: Figma LP Dentistas de elite"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Nicho</label>
          <input
            type="text"
            value={niche}
            onChange={e => setNiche(e.target.value)}
            className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg text-slate-100 outline-none focus:border-blue-500"
            required
            placeholder="Ex: Barbearia ou Dentista"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-slate-500 font-bold uppercase tracking-wider block">Imagem Mockup URL do Asset</label>
        <input
          type="url"
          value={imageUrl}
          onChange={e => setImageUrl(e.target.value)}
          className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-slate-300 font-mono outline-none focus:border-blue-500"
          required
          placeholder="https://images.unsplash.com/photo-..."
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Tags de Estilo (Separado por vírgula)</label>
          <input
            type="text"
            value={tags}
            onChange={e => setTags(e.target.value)}
            className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg text-slate-350 outline-none"
            placeholder="fino, preto, moderno"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Resultado Promitente de Reação</label>
          <input
            type="text"
            value={result}
            onChange={e => setResult(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-slate-200 outline-none"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-slate-500 font-bold uppercase tracking-wider block">Dicas e Anotações de Layout</label>
        <textarea
          value={notes}
          onChange={e => setNotes(e.target.value)}
          rows={3}
          className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg text-slate-300"
        />
      </div>

      <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 rounded-xl cursor-pointer transition text-xs uppercase tracking-widest">
        Salvar Mockup na Biblioteca
      </button>
    </form>
  );
}

// ----------------------------------------------------
// COMPONENT: FORM NICHE PROFILE
// ----------------------------------------------------
function NicheForm({ defaultValue, onSave }: any) {
  const [name, setName] = useState(defaultValue?.name || '');
  const [lightPain, setLightPain] = useState(defaultValue?.light_pain || '');
  const [mainBenefit, setMainBenefit] = useState(defaultValue?.main_benefit || '');
  const [recommendedProduct, setRecommendedProduct] = useState(defaultValue?.recommended_product || '');
  const [suggestedPrice, setSuggestedPrice] = useState(defaultValue?.suggested_price || 'R$ 1.500 (+ Hospedagem)');
  const [recommendedCopy, setRecommendedCopy] = useState(defaultValue?.recommended_copy || 'Olá {client}, notei seu posicionamento...');
  const [idealImageType, setIdealImageType] = useState(defaultValue?.ideal_image_type || 'Dark premium neon design mockup');
  const [upsell, setUpsell] = useState(defaultValue?.upsell || 'Tráfego Pago mensal de R$ 900');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: defaultValue?.id || `niche-${Date.now()}`,
      name,
      light_pain: lightPain,
      main_benefit: mainBenefit,
      recommended_product: recommendedProduct,
      suggested_price: suggestedPrice,
      recommended_copy: recommendedCopy,
      ideal_image_type: idealImageType,
      upsell
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Nome do Nicho Estratégico</label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white font-bold outline-none focus:border-blue-500"
            required
            placeholder="Ex: Clínicas Estéticas"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Produto de Entrada Recomendado</label>
          <input
            type="text"
            value={recommendedProduct}
            onChange={e => setRecommendedProduct(e.target.value)}
            className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg text-white outline-none"
            required
            placeholder="Ex: Landing Page de Agendamento Profissional"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Dor / Gargalo Principal do Prospect</label>
          <input
            type="text"
            value={lightPain}
            onChange={e => setLightPain(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white outline-none"
            required
            placeholder="Ex: Site antigo lento, sem conversão"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Diferencial / Benefício Oferecido</label>
          <input
            type="text"
            value={mainBenefit}
            onChange={e => setMainBenefit(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white outline-none"
            required
            placeholder="Ex: Dobrar velocidade e agendamentos diretos"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Preço de Tabela Recomendado</label>
          <input
            type="text"
            value={suggestedPrice}
            onChange={e => setSuggestedPrice(e.target.value)}
            className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg"
            required
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Oportunidade UpSell Recorrente</label>
          <input
            type="text"
            value={upsell}
            onChange={e => setUpsell(e.target.value)}
            className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-slate-500 font-bold uppercase tracking-wider block">Foco de Design / Mockup Ideal</label>
        <input
          type="text"
          value={idealImageType}
          onChange={e => setIdealImageType(e.target.value)}
          className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg text-white outline-none"
          required
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-slate-500 font-bold uppercase tracking-wider block">Texto Recomendado do Pitch Inicial</label>
        <textarea
          value={recommendedCopy}
          onChange={e => setRecommendedCopy(e.target.value)}
          rows={3}
          className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg text-slate-200"
          required
        />
      </div>

      <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 rounded-xl cursor-pointer transition text-xs uppercase tracking-widest">
        Salvar Perfil de Nicho
      </button>
    </form>
  );
}

// ----------------------------------------------------
// COMPONENT: FORM SERVICE CATALOG
// ----------------------------------------------------
function ServiceForm({ defaultValue, onSave }: any) {
  const [name, setName] = useState(defaultValue?.name || '');
  const [category, setCategory] = useState(defaultValue?.category || 'Desenvolvimento');
  const [description, setDescription] = useState(defaultValue?.description || '');
  const [averageDeadline, setAverageDeadline] = useState(defaultValue?.average_deadline || '7 dias');
  const [basePrice, setBasePrice] = useState(defaultValue?.base_price || 1500);
  const [includedItems, setIncludedItems] = useState(defaultValue?.included_items || 'Figma Layout, Setup Hospedagem, Integração Whatsapp');
  const [possibleBonus, setPossibleBonus] = useState(defaultValue?.possible_bonus || 'Campanha Google Ads básica');
  const [recommendedNiches, setRecommendedNiches] = useState(defaultValue?.recommended_niches || 'Dentistas, Advogados');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: defaultValue?.id || `service-${Date.now()}`,
      name,
      category,
      description,
      average_deadline: averageDeadline,
      base_price: Number(basePrice),
      included_items: includedItems,
      possible_bonus: possibleBonus,
      recommended_niches: recommendedNiches,
      default_checklist: defaultValue?.default_checklist || [
        'Definição de Briefing com o Cliente',
        'Modelagem Visual e Mockups no Figma',
        'Codificação Responsiva e Testes mobile',
        'Instalação de Botão WhatsApp e Pixels',
        'Homologação Final com Cliente'
      ]
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Nome do Serviço</label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white font-bold outline-none"
            required
            placeholder="Ex: Landing Page Premium"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Categoria do Serviço</label>
          <input
            type="text"
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg text-white outline-none"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Preço Mínimo de Tabela</label>
          <input
            type="number"
            value={basePrice}
            onChange={e => setBasePrice(Number(e.target.value))}
            className="w-full bg-slate-950 border border-slate-850 px-3 py-2 rounded-lg text-white"
            required
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Prazo Médio de Despacho</label>
          <input
            type="text"
            value={averageDeadline}
            onChange={e => setAverageDeadline(e.target.value)}
            className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg text-white"
            required
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-slate-500 font-bold uppercase tracking-wider block">Metas / Itens Incluídos (Separado por vírgula)</label>
        <input
          type="text"
          value={includedItems}
          onChange={e => setIncludedItems(e.target.value)}
          className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Bônus Comercial Oferecido</label>
          <input
            type="text"
            value={possibleBonus}
            onChange={e => setPossibleBonus(e.target.value)}
            className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-slate-500 font-bold uppercase tracking-wider block">Nichos Alvo Recomendados</label>
          <input
            type="text"
            value={recommendedNiches}
            onChange={e => setRecommendedNiches(e.target.value)}
            className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-slate-500 font-bold uppercase tracking-wider block">Descrição Geral do Escopo</label>
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          rows={3}
          className="w-full bg-[#070b13] border border-slate-850 px-3 py-2 rounded-lg"
          required
        />
      </div>

      <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 rounded-xl cursor-pointer transition text-xs uppercase tracking-widest">
        Salvar Serviço no Catálogo
      </button>
    </form>
  );
}

// Wrapping global export with Context Provider provider
export default function App() {
  return (
    <DatabaseProvider>
      <AppContent />
    </DatabaseProvider>
  );
}
