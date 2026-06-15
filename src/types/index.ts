/**
 * TypeScript Type Definitions for Elevate OS
 */

export interface Profile {
  id: string;
  user_id?: string;
  name: string;
  email: string;
  role: string;
  created_at: string;
}

export type LeadStatus =
  | 'novo_lead'
  | 'imagem_criada'
  | 'mensagem_enviada'
  | 'respondeu'
  | 'interessado'
  | 'proposta_enviada'
  | 'fechado'
  | 'perdido';

export interface Lead {
  id: string;
  company_name: string;
  responsible_name: string;
  whatsapp: string;
  instagram: string;
  city: string;
  niche: string;
  offered_service: string;
  proposed_value: number;
  status: LeadStatus;
  source: string;
  notes: string;
  image_url: string;
  copy_id?: string | null;
  next_action: string;
  next_followup_date?: string | null;
  last_interaction_at?: string | null;
  created_at: string;
  updated_at: string;
}

export type CopyType =
  | 'abordagem_inicial'
  | 'follow_up'
  | 'envio_proposta'
  | 'fechamento'
  | 'cobranca_pagamento'
  | 'entrega_projeto'
  | 'pos_venda';

export interface Copy {
  id: string;
  title: string;
  niche: string;
  service: string;
  type: CopyType;
  message: string;
  objective: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface Niche {
  id: string;
  name: string;
  recommended_product: string;
  light_pain: string;
  main_benefit: string;
  ideal_image_type: string;
  recommended_copy: string;
  suggested_price: string;
  upsell: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: string;
  name: string;
  category: string;
  description: string;
  included_items: string; // Comma separated or multi-line text
  average_deadline: string;
  base_price: number;
  recommended_niches: string;
  default_checklist: string[]; // checklist items array
  possible_bonus: string;
  created_at: string;
  updated_at: string;
}

export type ProposalStatus =
  | 'rascunho'
  | 'enviada'
  | 'visualizada'
  | 'aceita'
  | 'recusada'
  | 'expirada';

export interface Proposal {
  id: string;
  lead_id?: string | null;
  client_name: string;
  service_name: string;
  value: number;
  deadline: string;
  payment_method: string;
  bonus: string;
  notes: string;
  final_message: string;
  status: ProposalStatus;
  valid_until?: string | null;
  created_at: string;
  updated_at: string;
}

export type ProjectStatus =
  | 'aguardando_pagamento'
  | 'pagamento_confirmado'
  | 'coletando_informacoes'
  | 'criando_design'
  | 'desenvolvendo'
  | 'revisao_interna'
  | 'enviado_aprovacao'
  | 'ajustes_solicitados'
  | 'finalizado'
  | 'entregue';

export type PriorityType = 'baixa' | 'media' | 'alta';

export interface Project {
  id: string;
  lead_id?: string | null;
  client_name: string;
  service_name: string;
  value: number;
  start_date?: string | null;
  delivery_date?: string | null;
  status: ProjectStatus;
  progress: number; // 0 to 100
  priority: PriorityType;
  responsible: string;
  notes: string;
  project_url: string;
  final_url: string;
  image_url: string;
  checklist_completed?: string[]; // track standard checklists completed e.g. ["logo", "text"]
  created_at: string;
  updated_at: string;
}

export interface ProjectTask {
  id: string;
  project_id: string;
  title: string;
  description: string;
  status: 'a_fazer' | 'em_andamento' | 'concluido';
  priority: PriorityType;
  due_date?: string | null;
  created_at: string;
  updated_at: string;
}

export type TaskStatus =
  | 'a_fazer'
  | 'em_andamento'
  | 'aguardando_cliente'
  | 'concluido'
  | 'atrasado';

export interface Task {
  id: string;
  title: string;
  description: string;
  client_name: string;
  project_id?: string | null;
  due_date?: string | null;
  priority: PriorityType;
  status: TaskStatus;
  created_at: string;
  updated_at: string;
}

export type FinancialStatus =
  | 'aguardando_pagamento'
  | 'pago_parcialmente'
  | 'pago_completo'
  | 'atrasado'
  | 'cancelado';

export interface FinancialRecord {
  id: string;
  lead_id?: string | null;
  project_id?: string | null;
  client_name: string;
  service_name: string;
  total_value: number;
  paid_value: number;
  pending_value: number;
  payment_method: string;
  status: FinancialStatus;
  payment_date?: string | null;
  notes: string;
  created_at: string;
  updated_at: string;
}

export type LibraryItemType =
  | 'landing_page'
  | 'cardapio_digital'
  | 'agendamento'
  | 'catalogo'
  | 'crm'
  | 'pagina_institucional'
  | 'mockup_prospeccao';

export interface LibraryItem {
  id: string;
  title: string;
  niche: string;
  type: LibraryItemType;
  client_name: string;
  file_url: string;
  copy_id?: string | null;
  result: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

export type CalendarEventType =
  | 'entrega_projeto'
  | 'follow_up'
  | 'reuniao'
  | 'cobranca_pagamento'
  | 'producao_imagem'
  | 'envio_proposta'
  | 'pos_venda';

export interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  event_type: CalendarEventType;
  related_client: string;
  related_project_id?: string | null;
  start_date: string;
  end_date?: string | null;
  status: 'confirmado' | 'pendente' | 'cancelado';
  created_at: string;
  updated_at: string;
}

export interface AgencySettings {
  id: string;
  agency_name: string;
  logo_url: string;
  primary_color: string;
  whatsapp: string;
  instagram: string;
  email: string;
  payment_info: string;
  default_messages: {
    approach?: string;
    follow_up?: string;
    proposal_sent?: string;
  };
  created_at: string;
  updated_at: string;
  default_whatsapp_template?: string;
  pix_key?: string;
  support_email?: string;
}

export interface AITool {
  id: string;
  name: string;
  category?: string;
  description?: string;
  main_function?: string;
  use_cases?: string;
  services_related?: string;
  tool_url?: string;
  pricing_type?: string;
  monthly_cost?: number;
  status?: string; // 'ativo', 'testando', 'favorito', 'pausado', 'substituido', 'nao_usar'
  priority?: string; // 'baixa', 'media', 'alta'
  prompts?: string;
  example_usage?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

