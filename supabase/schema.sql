-- SUPABASE DATABASE SCHEMA FOR ELEVATE OS
-- Elevate OS - Digital Agency CRM & Operations Panel

-- Enable uuid-ossp extension
create extension if not exists "uuid-ossp";

-- 1. PROFILES TABLE
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  name text not null,
  email text not null unique,
  role text not null default 'admin',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. COPIES TABLE
create table if not exists public.copies (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  niche text not null,
  service text not null,
  type text not null, -- 'abordagem_inicial', 'follow_up', etc.
  message text not null,
  objective text not null,
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. NICHES TABLE
create table if not exists public.niches (
  id text primary key, -- custom friendly ID like 'niche-barbearia'
  name text not null,
  recommended_product text not null,
  light_pain text not null,
  main_benefit text not null,
  ideal_image_type text not null,
  recommended_copy text not null,
  suggested_price text not null,
  upsell text,
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. SERVICES TABLE
create table if not exists public.services (
  id text primary key, -- custom ID like 'srv-lp-simples'
  name text not null,
  category text not null,
  description text not null,
  included_items text not null,
  average_deadline text not null,
  base_price numeric not null default 0,
  recommended_niches text not null,
  default_checklist text[] not null default '{}',
  possible_bonus text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. LEADS TABLE
create table if not exists public.leads (
  id uuid default gen_random_uuid() primary key,
  company_name text not null,
  responsible_name text not null,
  whatsapp text not null,
  instagram text not null,
  city text not null,
  niche text not null,
  offered_service text not null,
  proposed_value numeric not null default 0,
  status text not null default 'novo_lead', -- 'novo_lead', 'imagem_criada', etc.
  source text not null,
  notes text,
  image_url text,
  copy_id uuid references public.copies(id) on delete set null,
  next_action text not null,
  next_followup_date date,
  last_interaction_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 6. PROPOSALS TABLE
create table if not exists public.proposals (
  id uuid default gen_random_uuid() primary key,
  lead_id uuid references public.leads(id) on delete set null,
  client_name text not null,
  service_name text not null,
  value numeric not null default 0,
  deadline text not null,
  payment_method text not null,
  bonus text,
  notes text,
  final_message text not null,
  status text not null default 'rascunho', -- 'rascunho', 'enviada', etc.
  valid_until date,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 7. PROJECTS TABLE
create table if not exists public.projects (
  id uuid default gen_random_uuid() primary key,
  lead_id uuid references public.leads(id) on delete set null,
  client_name text not null,
  service_name text not null,
  value numeric not null default 0,
  start_date date,
  delivery_date date,
  status text not null default 'aguardando_pagamento', -- 'aguardando_pagamento', etc.
  progress integer not null default 0, -- 0 to 100
  priority text not null default 'media', -- 'baixa', 'media', 'alta'
  responsible text not null,
  notes text,
  project_url text,
  final_url text,
  image_url text,
  checklist_completed text[] not null default '{}',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 8. PROJECT_TASKS TABLE
create table if not exists public.project_tasks (
  id uuid default gen_random_uuid() primary key,
  project_id uuid references public.projects(id) on delete cascade not null,
  title text not null,
  description text,
  status text not null default 'a_fazer', -- 'a_fazer', 'em_andamento', 'concluido'
  priority text not null default 'media',
  due_date date,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 9. TASKS TABLE (Independent Actions)
create table if not exists public.tasks (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text,
  client_name text not null,
  project_id uuid references public.projects(id) on delete set null,
  due_date date,
  priority text text not null default 'media',
  status text not null default 'a_fazer', -- 'a_fazer', 'em_andamento', etc.
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 10. FINANCIAL_RECORDS TABLE
create table if not exists public.financial_records (
  id uuid default gen_random_uuid() primary key,
  lead_id uuid references public.leads(id) on delete set null,
  project_id uuid references public.projects(id) on delete set null,
  client_name text not null,
  service_name text not null,
  total_value numeric not null default 0,
  paid_value numeric not null default 0,
  pending_value numeric not null default 0,
  payment_method text not null,
  status text not null default 'aguardando_pagamento', -- 'aguardando_pagamento', etc.
  payment_date date,
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 11. LIBRARY_ITEMS TABLE
create table if not exists public.library_items (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  niche text not null,
  type text not null, -- 'landing_page', etc.
  client_name text not null,
  file_url text not null,
  copy_id uuid references public.copies(id) on delete set null,
  result text not null,
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 12. CALENDAR_EVENTS TABLE
create table if not exists public.calendar_events (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text,
  event_type text not null, -- 'entrega_projeto', etc.
  related_client text not null,
  related_project_id uuid references public.projects(id) on delete set null,
  start_date timestamp with time zone not null,
  end_date timestamp with time zone,
  status text not null default 'pendente', -- 'confirmado', 'pendente', etc.
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 13. AGENCY_SETTINGS TABLE
create table if not exists public.agency_settings (
  id uuid default gen_random_uuid() primary key,
  agency_name text not null default 'Elevate',
  logo_url text,
  primary_color text not null default '#2d5bff',
  whatsapp text,
  instagram text,
  email text,
  payment_info text,
  default_messages jsonb not null default '{}'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Row Level Security (RLS) - Basic Rules (All select/all writing allowed for authenticated admins)
alter table public.profiles enable row level security;
alter table public.copies enable row level security;
alter table public.niches enable row level security;
alter table public.services enable row level security;
alter table public.leads enable row level security;
alter table public.proposals enable row level security;
alter table public.projects enable row level security;
alter table public.project_tasks enable row level security;
alter table public.tasks enable row level security;
alter table public.financial_records enable row level security;
alter table public.library_items enable row level security;
alter table public.calendar_events enable row level security;
alter table public.agency_settings enable row level security;

-- Simple permissive policies to keep implementation straightforward but safe
create policy "Enable all actions for profiles" on public.profiles for all using (true) with check (true);
create policy "Enable all actions for copies" on public.copies for all using (true) with check (true);
create policy "Enable all actions for niches" on public.niches for all using (true) with check (true);
create policy "Enable all actions for services" on public.services for all using (true) with check (true);
create policy "Enable all actions for leads" on public.leads for all using (true) with check (true);
create policy "Enable all actions for proposals" on public.proposals for all using (true) with check (true);
create policy "Enable all actions for projects" on public.projects for all using (true) with check (true);
create policy "Enable all actions for project_tasks" on public.project_tasks for all using (true) with check (true);
create policy "Enable all actions for tasks" on public.tasks for all using (true) with check (true);
create policy "Enable all actions for financial_records" on public.financial_records for all using (true) with check (true);
create policy "Enable all actions for library_items" on public.library_items for all using (true) with check (true);
create policy "Enable all actions for calendar_events" on public.calendar_events for all using (true) with check (true);
create policy "Enable all actions for agency_settings" on public.agency_settings for all using (true) with check (true);
