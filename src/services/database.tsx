import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import {
  Lead,
  Copy,
  Niche,
  Service,
  Project,
  Task,
  FinancialRecord,
  LibraryItem,
  CalendarEvent,
  AgencySettings,
  Proposal,
  LeadStatus,
  ProjectStatus,
  FinancialStatus,
  ProposalStatus,
  TaskStatus,
  PriorityType,
  LibraryItemType,
  CalendarEventType,
  AITool
} from '../types';
import {
  INITIAL_AGENCY_SETTINGS,
  INITIAL_NICHES,
  INITIAL_SERVICES,
  INITIAL_LEADS,
  INITIAL_COPIES,
  INITIAL_PROPOSALS,
  INITIAL_PROJECTS,
  INITIAL_TASKS,
  INITIAL_FINANCIALS,
  INITIAL_RESOURCE_LIBRARY,
  INITIAL_CALENDAR_EVENTS,
  INITIAL_AI_TOOLS
} from '../data/seed';

// Storage Cache Keys
const STORAGE_KEYS = {
  SETTINGS: 'elevate_settings',
  NICHES: 'elevate_niches',
  SERVICES: 'elevate_services',
  LEADS: 'elevate_leads',
  COPIES: 'elevate_copies',
  PROPOSALS: 'elevate_proposals',
  PROJECTS: 'elevate_projects',
  TASKS: 'elevate_tasks',
  FINANCIALS: 'elevate_financials',
  LIBRARY: 'elevate_library',
  CALENDAR: 'elevate_calendar',
  USER: 'elevate_user',
  AITOOLS: 'elevate_ai_tools'
};

interface DatabaseContextProps {
  user: { email: string; name: string; role: string } | null;
  settings: AgencySettings;
  agencySettings: AgencySettings;
  niches: Niche[];
  services: Service[];
  leads: Lead[];
  copies: Copy[];
  proposals: Proposal[];
  projects: Project[];
  tasks: Task[];
  financials: FinancialRecord[];
  library: LibraryItem[];
  calendar: CalendarEvent[];
  aiTools: AITool[];
  
  // Auth Functions
  login: (email: string, password?: string) => boolean;
  logout: () => void;

  // CRUD Leads
  addLead: (lead: Omit<Lead, 'id' | 'created_at' | 'updated_at'>) => Lead;
  updateLead: (id: string, updates: Partial<Lead>) => void;
  deleteLead: (id: string) => void;
  changeLeadStatus: (id: string, newStatus: LeadStatus) => void;
  sendWhatsAppMessage: (leadId: string, copyMessage: string) => void;

  // CRUD Copies
  addCopy: (copy: Omit<Copy, 'id' | 'created_at' | 'updated_at'>) => Copy;
  updateCopy: (id: string, updates: Partial<Copy>) => void;
  deleteCopy: (id: string) => void;

  // CRUD Niches
  addNiche: (niche: Niche) => void;
  updateNiche: (id: string, updates: Partial<Niche>) => void;
  deleteNiche: (id: string) => void;

  // CRUD Services
  addService: (service: Service) => void;
  updateService: (id: string, updates: Partial<Service>) => void;
  deleteService: (id: string) => void;

  // CRUD Proposals
  addProposal: (proposal: Omit<Proposal, 'id' | 'created_at' | 'updated_at'>) => Proposal;
  updateProposal: (id: string, updates: Partial<Proposal>) => void;
  deleteProposal: (id: string) => void;
  acceptProposalFlow: (id: string) => Project | null;

  // CRUD Projects
  addProject: (project: Omit<Project, 'id' | 'created_at' | 'updated_at'>) => Project;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  toggleProjectChecklistItem: (projectId: string, itemName: string) => void;
  confirmProjectPaymentFlow: (projectId: string) => void;
  deliverProjectFlow: (projectId: string) => void;

  // CRUD Tasks
  addTask: (task: Omit<Task, 'id' | 'created_at' | 'updated_at'>) => Task;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  toggleTaskCompletion: (id: string) => void;

  // CRUD Financials
  addFinancialRecord: (record: Omit<FinancialRecord, 'id' | 'created_at' | 'updated_at'>) => FinancialRecord;
  updateFinancialRecord: (id: string, updates: Partial<FinancialRecord>) => void;
  deleteFinancialRecord: (id: string) => void;

  // CRUD Library
  addLibraryItem: (item: Omit<LibraryItem, 'id' | 'created_at' | 'updated_at'>) => LibraryItem;
  updateLibraryItem: (id: string, updates: Partial<LibraryItem>) => void;
  deleteLibraryItem: (id: string) => void;

  // CRUD Calendar
  addCalendarEvent: (event: Omit<CalendarEvent, 'id' | 'created_at' | 'updated_at'>) => CalendarEvent;
  updateCalendarEvent: (id: string, updates: Partial<CalendarEvent>) => void;
  deleteCalendarEvent: (id: string) => void;

  // CRUD AI Tools
  addAITool: (tool: Omit<AITool, 'id' | 'created_at' | 'updated_at'>) => AITool;
  updateAITool: (id: string, updates: Partial<AITool>) => void;
  deleteAITool: (id: string) => void;

  // Settings Save
  updateSettings: (updates: Partial<AgencySettings>) => void;
  updateAgencySettings: (updates: Partial<AgencySettings>) => void;
  resetAllData: () => void;
  importBaseTemplates: () => void;
  importAllDemoData: () => void;
}

const DatabaseContext = createContext<DatabaseContextProps | undefined>(undefined);

export function DatabaseProvider({ children }: { children: ReactNode }) {
  // Local states
  const [user, setUser] = useState<{ email: string; name: string; role: string } | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.USER);
    return saved ? JSON.parse(saved) : null;
  });

  const [settings, setSettings] = useState<AgencySettings>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return saved ? JSON.parse(saved) : INITIAL_AGENCY_SETTINGS;
  });

  const [niches, setNiches] = useState<Niche[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.NICHES);
    return saved ? JSON.parse(saved) : [];
  });

  const [services, setServices] = useState<Service[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SERVICES);
    return saved ? JSON.parse(saved) : [];
  });

  const [leads, setLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.LEADS);
    return saved ? JSON.parse(saved) : [];
  });

  const [copies, setCopies] = useState<Copy[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.COPIES);
    return saved ? JSON.parse(saved) : [];
  });

  const [proposals, setProposals] = useState<Proposal[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PROPOSALS);
    return saved ? JSON.parse(saved) : [];
  });

  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PROJECTS);
    return saved ? JSON.parse(saved) : [];
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TASKS);
    return saved ? JSON.parse(saved) : [];
  });

  const [financials, setFinancials] = useState<FinancialRecord[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.FINANCIALS);
    return saved ? JSON.parse(saved) : [];
  });

  const [library, setLibrary] = useState<LibraryItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.LIBRARY);
    return saved ? JSON.parse(saved) : [];
  });

  const [calendar, setCalendar] = useState<CalendarEvent[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CALENDAR);
    return saved ? JSON.parse(saved) : [];
  });

  const [aiTools, setAiTools] = useState<AITool[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.AITOOLS);
    return saved ? JSON.parse(saved) : [];
  });

  // Persist transitions in localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USER, user ? JSON.stringify(user) : '');
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NICHES, JSON.stringify(niches));
  }, [niches]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(services));
  }, [services]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LEADS, JSON.stringify(leads));
  }, [leads]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COPIES, JSON.stringify(copies));
  }, [copies]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PROPOSALS, JSON.stringify(proposals));
  }, [proposals]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.FINANCIALS, JSON.stringify(financials));
  }, [financials]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LIBRARY, JSON.stringify(library));
  }, [library]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CALENDAR, JSON.stringify(calendar));
  }, [calendar]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.AITOOLS, JSON.stringify(aiTools));
  }, [aiTools]);

  // Auth Functions
  const login = (email: string, password?: string) => {
    // Simple bypass login as required by the MVP setup
    const name = email.split('@')[0];
    const formattedName = name.charAt(0).toUpperCase() + name.slice(1);
    const mockUser = {
      email,
      name: formattedName || 'Usuário Elevate',
      role: 'Administrador'
    };
    setUser(mockUser);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEYS.USER);
  };

  // CRUD Leeds
  const addLead = (newLeadData: Omit<Lead, 'id' | 'created_at' | 'updated_at'>) => {
    const newLead: Lead = {
      ...newLeadData,
      id: `lead-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    setLeads(prev => [newLead, ...prev]);

    // Also automatically schedule a follow-up calendar event if followup date is defined
    if (newLead.next_followup_date) {
      addCalendarEvent({
        title: `Follow-up: ${newLead.company_name}`,
        description: `Contato para follow-up: ${newLead.next_action}`,
        event_type: 'follow_up',
        related_client: newLead.company_name,
        related_project_id: null,
        start_date: `${newLead.next_followup_date}T09:00:00.000Z`,
        end_date: `${newLead.next_followup_date}T09:30:00.000Z`,
        status: 'pendente'
      });
    }

    return newLead;
  };

  const updateLead = (id: string, updates: Partial<Lead>) => {
    setLeads(prev =>
      prev.map(item => {
        if (item.id === id) {
          const updated = { ...item, ...updates, updated_at: new Date().toISOString() };
          
          // If follow up date is changed/added, create calendar event
          if (updates.next_followup_date && updates.next_followup_date !== item.next_followup_date) {
            addCalendarEvent({
              title: `Follow-up: ${updated.company_name}`,
              description: `Follow-up agendado: ${updated.next_action || 'Entrar em contato'}`,
              event_type: 'follow_up',
              related_client: updated.company_name,
              related_project_id: null,
              start_date: `${updates.next_followup_date}T09:00:00.000Z`,
              status: 'pendente'
            });
          }
          
          return updated;
        }
        return item;
      })
    );
  };

  const deleteLead = (id: string) => {
    setLeads(prev => prev.filter(item => item.id !== id));
  };

  const changeLeadStatus = (id: string, newStatus: LeadStatus) => {
    updateLead(id, {
      status: newStatus,
      last_interaction_at: new Date().toISOString()
    });
  };

  const sendWhatsAppMessage = (leadId: string, copyMessage: string) => {
    const lead = leads.find(l => l.id === leadId);
    if (!lead) return;

    // Simulate sending message (Format phone to remove spaces and symbols)
    const rawPhone = lead.whatsapp.replace(/\D/g, '');
    const cleanPhone = rawPhone.startsWith('55') ? rawPhone : `55${rawPhone}`;
    const encText = encodeURIComponent(copyMessage);
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encText}`;

    // Update lead status and interaction counters
    let updatedStatus: LeadStatus = lead.status;
    if (lead.status === 'novo_lead' || lead.status === 'imagem_criada') {
      updatedStatus = 'mensagem_enviada';
    }

    updateLead(leadId, {
      status: updatedStatus,
      last_interaction_at: new Date().toISOString(),
      notes: `${lead.notes || ''}\n[${new Date().toLocaleDateString('pt-BR')}] Mensagem de prospecção disparada via WhatsApp.`
    });

    // open in new window helper
    window.open(whatsappUrl, '_blank');
  };

  // CRUD Copies
  const addCopy = (copyData: Omit<Copy, 'id' | 'created_at' | 'updated_at'>) => {
    const newCopy: Copy = {
      ...copyData,
      id: `copy-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    setCopies(prev => [newCopy, ...prev]);
    return newCopy;
  };

  const updateCopy = (id: string, updates: Partial<Copy>) => {
    setCopies(prev =>
      prev.map(item => (item.id === id ? { ...item, ...updates, updated_at: new Date().toISOString() } : item))
    );
  };

  const deleteCopy = (id: string) => {
    setCopies(prev => prev.filter(item => item.id !== id));
  };

  // CRUD Niches
  const addNiche = (niche: Niche) => {
    const updated = {
      ...niche,
      created_at: niche.created_at || new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    setNiches(prev => [...prev.filter(n => n.id !== niche.id), updated]);
  };

  const updateNiche = (id: string, updates: Partial<Niche>) => {
    setNiches(prev =>
      prev.map(item => (item.id === id ? { ...item, ...updates, updated_at: new Date().toISOString() } : item))
    );
  };

  const deleteNiche = (id: string) => {
    setNiches(prev => prev.filter(item => item.id !== id));
  };

  // CRUD Services
  const addService = (service: Service) => {
    const updated = {
      ...service,
      created_at: service.created_at || new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    setServices(prev => [...prev.filter(s => s.id !== service.id), updated]);
  };

  const updateService = (id: string, updates: Partial<Service>) => {
    setServices(prev =>
      prev.map(item => (item.id === id ? { ...item, ...updates, updated_at: new Date().toISOString() } : item))
    );
  };

  const deleteService = (id: string) => {
    setServices(prev => prev.filter(item => item.id !== id));
  };

  // CRUD Proposals
  const addProposal = (propData: Omit<Proposal, 'id' | 'created_at' | 'updated_at'>) => {
    const newProp: Proposal = {
      ...propData,
      id: `prop-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    setProposals(prev => [newProp, ...prev]);

    // Update Lead to proposal sent status
    if (propData.lead_id) {
      changeLeadStatus(propData.lead_id, 'proposta_enviada');
    }

    // Insert Calendar Event
    addCalendarEvent({
      title: `Validade da Proposta: ${propData.client_name}`,
      description: `Acompanhar validade da proposta de ${propData.service_name} no valor de R$ ${propData.value}`,
      event_type: 'envio_proposta',
      related_client: propData.client_name,
      related_project_id: null,
      start_date: propData.valid_until ? `${propData.valid_until}T18:00:00.000Z` : new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'pendente'
    });

    return newProp;
  };

  const updateProposal = (id: string, updates: Partial<Proposal>) => {
    setProposals(prev =>
      prev.map(item => (item.id === id ? { ...item, ...updates, updated_at: new Date().toISOString() } : item))
    );
  };

  const deleteProposal = (id: string) => {
    setProposals(prev => prev.filter(item => item.id !== id));
  };

  // Flow sales: acceptProposalFlow (transforms a proposal to a live Project + pending financial record)
  const acceptProposalFlow = (proposalId: string): Project | null => {
    const proposal = proposals.find(p => p.id === proposalId);
    if (!proposal) return null;

    // 1. Mark proposal as accepted
    updateProposal(proposalId, { status: 'aceita' });

    // 2. Fetch the matched service to copy its checklist
    const matchedService = services.find(s => s.name.toLowerCase() === proposal.service_name.toLowerCase()) || services[0];
    const defaultChecklist = matchedService ? matchedService.default_checklist : [
      'Alinhamento de escopo',
      'Configuração de ambiente',
      'Criação de design',
      'Homologação com cliente',
      'Publicação final'
    ];

    // 3. Create the direct project
    const newProject: Project = {
      id: `proj-${Date.now()}`,
      lead_id: proposal.lead_id,
      client_name: proposal.client_name.split('(')[0].trim(),
      service_name: proposal.service_name,
      value: proposal.value,
      start_date: new Date().toISOString().split('T')[0],
      delivery_date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // default 10 days
      status: 'aguardando_pagamento', // initial status
      progress: 0,
      priority: 'media',
      responsible: 'Lucas Silva',
      notes: proposal.notes || 'Projeto gerado automaticamente através do fechamento da Proposta Comercial.',
      project_url: '',
      final_url: '',
      image_url: '',
      checklist_completed: [],
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    setProjects(prev => [newProject, ...prev]);

    // 4. Update Lead to Closed / Fechado
    if (proposal.lead_id) {
       changeLeadStatus(proposal.lead_id, 'fechado');
    }

    // 5. Create Financial Record (Revenue Flow)
    addFinancialRecord({
      lead_id: proposal.lead_id,
      project_id: newProject.id,
      client_name: newProject.client_name,
      service_name: newProject.service_name,
      total_value: newProject.value,
      paid_value: 0,
      pending_value: newProject.value,
      payment_method: proposal.payment_method,
      status: 'aguardando_pagamento',
      notes: `Venda registrada automaticamente. Aguardando confirmação do sinal financeiro.`
    });

    // 6. Create Calendar Event for delivery date
    addCalendarEvent({
      title: `Entrega: ${newProject.client_name}`,
      description: `Data limite para finalizar o projeto de de ${newProject.service_name}`,
      event_type: 'entrega_projeto',
      related_client: newProject.client_name,
      related_project_id: newProject.id,
      start_date: `${newProject.delivery_date}T17:00:00.000Z`,
      status: 'pendente'
    });

    // 7. Add primary tasks in independent task registry
    addTask({
      title: `Coletar briefing para ${newProject.client_name}`,
      description: 'Entrar em contato para receber acessos e logos da empresa.',
      client_name: newProject.client_name,
      project_id: newProject.id,
      due_date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      priority: 'alta',
      status: 'a_fazer'
    });

    return newProject;
  };

  // CRUD Projects
  const addProject = (projData: Omit<Project, 'id' | 'created_at' | 'updated_at'>) => {
    const newProj: Project = {
      ...projData,
      id: `proj-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    setProjects(prev => [newProj, ...prev]);
    return newProj;
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    setProjects(prev =>
      prev.map(item => (item.id === id ? { ...item, ...updates, updated_at: new Date().toISOString() } : item))
    );
  };

  const deleteProject = (id: string) => {
    setProjects(prev => prev.filter(item => item.id !== id));
  };

  // Change project checklist steps & compute completion percentage automatically
  const toggleProjectChecklistItem = (projectId: string, itemName: string) => {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;

    // Fetch the service default checklist to understand maximum steps
    const matchedService = services.find(s => s.name.toLowerCase() === project.service_name.toLowerCase()) || services[0];
    const totalSteps = matchedService ? matchedService.default_checklist : [
      'Receber informações', 'Design', 'Desenvolvimento', 'Ajustes', 'Entrega'
    ];

    let currentCompleted = project.checklist_completed || [];
    if (currentCompleted.includes(itemName)) {
      currentCompleted = currentCompleted.filter(i => i !== itemName);
    } else {
      currentCompleted = [...currentCompleted, itemName];
    }

    // Calculate percentage progress
    const progressPercent = Math.round((currentCompleted.length / totalSteps.length) * 100);

    // Flow production transition checking
    let nextSuggestedStatus: ProjectStatus = project.status;
    if (progressPercent > 0 && progressPercent < 30 && project.status === 'aguardando_pagamento') {
      // Suggesting that work has started
    } else if (progressPercent >= 30 && progressPercent < 60 && project.status === 'coletando_informacoes') {
      nextSuggestedStatus = 'criando_design';
    } else if (progressPercent >= 60 && progressPercent < 80 && project.status === 'criando_design') {
      nextSuggestedStatus = 'desenvolvendo';
    } else if (progressPercent >= 85 && progressPercent < 100 && project.status === 'desenvolvendo') {
      nextSuggestedStatus = 'revisao_interna';
    } else if (progressPercent === 100) {
      nextSuggestedStatus = 'enviado_aprovacao';
    }

    updateProject(projectId, {
      checklist_completed: currentCompleted,
      progress: Math.min(progressPercent, 100),
      status: nextSuggestedStatus
    });
  };

  // Confirm project payment (switches status, Updates Financial and triggers calendar)
  const confirmProjectPaymentFlow = (projectId: string) => {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;

    // 1. Update project status
    updateProject(projectId, {
      status: 'pagamento_confirmado',
      progress: Math.max(project.progress, 15)
    });

    // 2. Fetch financial record for project and mark as Pago
    const matchingFin = financials.find(f => f.project_id === projectId);
    if (matchingFin) {
      updateFinancialRecord(matchingFin.id, {
        status: 'pago_completo',
        paid_value: matchingFin.total_value,
        pending_value: 0,
        payment_date: new Date().toISOString().split('T')[0],
        notes: `${matchingFin.notes || ''}\n[PAGAMENTO CONFIRMADO INICIO DE PROJETO]`
      });
    }

    // 3. Move status to information collecting automatically
    setTimeout(() => {
      updateProject(projectId, {
        status: 'coletando_informacoes'
      });
    }, 500);
  };

  // Mark project as Delivered
  const deliverProjectFlow = (projectId: string) => {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;

    // 1. Update project progress
    updateProject(projectId, {
      status: 'entregue',
      progress: 100
    });

    // 2. Add Calendar Event of feedback (Pós venda) 7 days from now
    const posVendaDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    addCalendarEvent({
      title: `Pós-Venda Coleta Feedback: ${project.client_name}`,
      description: `Ligação para capturar feedback e apresentar UpSell de recorrência e tráfego.`,
      event_type: 'pos_venda',
      related_client: project.client_name,
      related_project_id: project.id,
      start_date: `${posVendaDate}T14:00:00.000Z`,
      status: 'pendente'
    });

    // 3. Register design item in Library Gallery automatically if project has image url
    addLibraryItem({
      title: `${project.service_name} - ${project.client_name}`,
      niche: 'Geral',
      type: 'landing_page',
      client_name: project.client_name,
      file_url: project.image_url || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
      result: 'Projeto publicado e entregue com aprovação imediata.',
      notes: `Hospedado no link: ${project.project_url || 'Sem link'}`
    });
  };

  // CRUD Tasks
  const addTask = (taskData: Omit<Task, 'id' | 'created_at' | 'updated_at'>) => {
    const newTask: Task = {
      ...taskData,
      id: `task-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    setTasks(prev => [newTask, ...prev]);
    return newTask;
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(prev =>
      prev.map(item => (item.id === id ? { ...item, ...updates, updated_at: new Date().toISOString() } : item))
    );
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(item => item.id !== id));
  };

  const toggleTaskCompletion = (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    updateTask(id, {
      status: task.status === 'concluido' ? 'a_fazer' : 'concluido'
    });
  };

  // CRUD Financials
  const addFinancialRecord = (finData: Omit<FinancialRecord, 'id' | 'created_at' | 'updated_at'>) => {
    const newRecord: FinancialRecord = {
      ...finData,
      id: `fin-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    setFinancials(prev => [newRecord, ...prev]);
    return newRecord;
  };

  const updateFinancialRecord = (id: string, updates: Partial<FinancialRecord>) => {
    setFinancials(prev =>
      prev.map(item => (item.id === id ? { ...item, ...updates, updated_at: new Date().toISOString() } : item))
    );
  };

  const deleteFinancialRecord = (id: string) => {
    setFinancials(prev => prev.filter(item => item.id !== id));
  };

  // CRUD Library
  const addLibraryItem = (libData: Omit<LibraryItem, 'id' | 'created_at' | 'updated_at'>) => {
    const newItem: LibraryItem = {
      ...libData,
      id: `lib-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    setLibrary(prev => [newItem, ...prev]);
    return newItem;
  };

  const updateLibraryItem = (id: string, updates: Partial<LibraryItem>) => {
    setLibrary(prev =>
      prev.map(item => (item.id === id ? { ...item, ...updates, updated_at: new Date().toISOString() } : item))
    );
  };

  const deleteLibraryItem = (id: string) => {
    setLibrary(prev => prev.filter(item => item.id !== id));
  };

  // CRUD Calendar
  const addCalendarEvent = (calData: Omit<CalendarEvent, 'id' | 'created_at' | 'updated_at'>) => {
    const newEvent: CalendarEvent = {
      ...calData,
      id: `event-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    setCalendar(prev => [newEvent, ...prev]);
    return newEvent;
  };

  const updateCalendarEvent = (id: string, updates: Partial<CalendarEvent>) => {
    setCalendar(prev =>
      prev.map(item => (item.id === id ? { ...item, ...updates, updated_at: new Date().toISOString() } : item))
    );
  };

  const deleteCalendarEvent = (id: string) => {
    setCalendar(prev => prev.filter(item => item.id !== id));
  };

  // CRUD AI Tools
  const addAITool = (toolData: Omit<AITool, 'id' | 'created_at' | 'updated_at'>) => {
    const newTool: AITool = {
      ...toolData,
      id: `ai-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    setAiTools(prev => [newTool, ...prev]);
    return newTool;
  };

  const updateAITool = (id: string, updates: Partial<AITool>) => {
    setAiTools(prev =>
      prev.map(item => (item.id === id ? { ...item, ...updates, updated_at: new Date().toISOString() } : item))
    );
  };

  const deleteAITool = (id: string) => {
    setAiTools(prev => prev.filter(item => item.id !== id));
  };

  // Save Config Agency Settings
  const updateSettings = (updates: Partial<AgencySettings>) => {
    setSettings(prev => {
      const merged = { ...prev, ...updates, updated_at: new Date().toISOString() };
      
      // Keep keys in sync for legacy code
      if (updates.default_whatsapp_template) {
        merged.default_messages = {
          ...merged.default_messages,
          approach: updates.default_whatsapp_template
        };
      }
      if (updates.pix_key) {
        merged.payment_info = updates.pix_key;
      }
      if (updates.support_email) {
        merged.email = updates.support_email;
      }
      
      return merged;
    });
  };

  const updateAgencySettings = updateSettings;

  const resetAllData = () => {
    setSettings(INITIAL_AGENCY_SETTINGS);
    setNiches([]);
    setServices([]);
    setLeads([]);
    setCopies([]);
    setProposals([]);
    setProjects([]);
    setTasks([]);
    setFinancials([]);
    setLibrary([]);
    setCalendar([]);
    setAiTools([]);
    localStorage.clear();
  };

  const importBaseTemplates = () => {
    setNiches(INITIAL_NICHES);
    setServices(INITIAL_SERVICES);
    setCopies(INITIAL_COPIES);
    setAiTools(INITIAL_AI_TOOLS);
  };

  const importAllDemoData = () => {
    setNiches(INITIAL_NICHES);
    setServices(INITIAL_SERVICES);
    setCopies(INITIAL_COPIES);
    setLeads(INITIAL_LEADS);
    setProposals(INITIAL_PROPOSALS);
    setProjects(INITIAL_PROJECTS);
    setTasks(INITIAL_TASKS);
    setFinancials(INITIAL_FINANCIALS);
    setLibrary(INITIAL_RESOURCE_LIBRARY);
    setCalendar(INITIAL_CALENDAR_EVENTS);
    setAiTools(INITIAL_AI_TOOLS);
  };

  return (
    <DatabaseContext.Provider
      value={{
        user,
        settings,
        agencySettings: settings,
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
        aiTools,
        login,
        logout,
        addLead,
        updateLead,
        deleteLead,
        changeLeadStatus,
        sendWhatsAppMessage,
        addCopy,
        updateCopy,
        deleteCopy,
        addNiche,
        updateNiche,
        deleteNiche,
        addService,
        updateService,
        deleteService,
        addProposal,
        updateProposal,
        deleteProposal,
        acceptProposalFlow,
        addProject,
        updateProject,
        deleteProject,
        toggleProjectChecklistItem,
        confirmProjectPaymentFlow,
        deliverProjectFlow,
        addTask,
        updateTask,
        deleteTask,
        toggleTaskCompletion,
        addFinancialRecord,
        updateFinancialRecord,
        deleteFinancialRecord,
        addLibraryItem,
        updateLibraryItem,
        deleteLibraryItem,
        addCalendarEvent,
        updateCalendarEvent,
        deleteCalendarEvent,
        addAITool,
        updateAITool,
        deleteAITool,
        updateSettings,
        updateAgencySettings,
        resetAllData,
        importBaseTemplates,
        importAllDemoData
      }}
    >
      {children}
    </DatabaseContext.Provider>
  );
}

export function useDatabase() {
  const context = useContext(DatabaseContext);
  if (context === undefined) {
    throw new Error('useDatabase must be used within a DatabaseProvider');
  }
  return context;
}
