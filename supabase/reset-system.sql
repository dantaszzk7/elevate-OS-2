-- reset-system.sql
-- Use este arquivo apenas para zerar o sistema e remover dados de teste/demo.

BEGIN;

-- Se as tabelas existirem no schema público:
TRUNCATE TABLE
  public.project_tasks,
  public.calendar_events,
  public.financial_records,
  public.library_items,
  public.tasks,
  public.projects,
  public.proposals,
  public.leads,
  public.copies,
  public.niches,
  public.services
RESTART IDENTITY CASCADE;

DELETE FROM public.agency_settings;

INSERT INTO public.agency_settings (
  id,
  agency_name,
  logo_url,
  primary_color,
  whatsapp,
  instagram,
  email,
  payment_info,
  default_messages,
  created_at,
  updated_at
)
VALUES (
  gen_random_uuid(),
  'Elevate',
  '',
  '#2563EB',
  '',
  '',
  '',
  '',
  '{}'::jsonb,
  NOW(),
  NOW()
);

COMMIT;
