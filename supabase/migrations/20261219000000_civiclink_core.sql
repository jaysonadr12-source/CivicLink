create extension if not exists pgcrypto;

create table if not exists public.roles (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.permissions (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists public.role_permissions (
  role_id uuid not null references public.roles(id) on delete cascade,
  permission_id uuid not null references public.permissions(id) on delete cascade,
  primary key (role_id, permission_id)
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text,
  phone text,
  account_status text not null default 'active' check (account_status in ('active', 'suspended', 'deactivated')),
  mfa_enrolled boolean not null default false,
  consent_accepted_at timestamptz,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  role_id uuid not null references public.roles(id) on delete restrict,
  assigned_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  unique (user_id, role_id)
);

create table if not exists public.households (
  id uuid primary key default gen_random_uuid(),
  household_code text not null unique,
  purok text not null,
  address_line text not null,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.residents (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid unique references public.profiles(id) on delete set null,
  household_id uuid references public.households(id) on delete set null,
  resident_code text not null unique,
  birth_date date not null,
  residency_status text not null default 'pending' check (residency_status in ('pending', 'verified', 'rejected')),
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.document_types (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  base_fee_centavos integer not null default 0 check (base_fee_centavos >= 0),
  sla_hours integer not null default 48 check (sla_hours > 0),
  validity_days integer,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.document_requests (
  id uuid primary key default gen_random_uuid(),
  reference_no text not null unique,
  resident_id uuid not null references public.residents(id) on delete restrict,
  document_type_id uuid not null references public.document_types(id) on delete restrict,
  purpose text not null,
  processing_status text not null default 'submitted' check (processing_status in (
    'draft', 'submitted', 'under_review', 'for_correction',
    'approved', 'rejected', 'processing', 'ready_for_release', 'released', 'completed', 'revoked'
  )),
  payment_status text not null default 'unpaid' check (payment_status in (
    'unpaid', 'exempt', 'pending_verification', 'verified', 'refunded'
  )),
  submitted_at timestamptz,
  sla_due_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.issued_documents (
  id uuid primary key default gen_random_uuid(),
  document_request_id uuid not null unique references public.document_requests(id) on delete restrict,
  certificate_no text not null unique,
  qr_token_hash text not null unique,
  storage_path text not null,
  issued_by uuid not null references public.profiles(id),
  issued_at timestamptz not null default now(),
  expires_at timestamptz,
  revoked_at timestamptz,
  revoked_reason text
);

create table if not exists public.audit_logs (
  id bigserial primary key,
  actor_id uuid references public.profiles(id),
  action text not null,
  entity_type text not null,
  entity_id text not null,
  request_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.roles enable row level security;
alter table public.permissions enable row level security;
alter table public.role_permissions enable row level security;
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.households enable row level security;
alter table public.residents enable row level security;
alter table public.document_types enable row level security;
alter table public.document_requests enable row level security;
alter table public.issued_documents enable row level security;
alter table public.audit_logs enable row level security;

create policy profiles_select_own on public.profiles
  for select using (auth.uid() = id);

create policy profiles_update_own on public.profiles
  for update using (auth.uid() = id)
  with check (auth.uid() = id and account_status = 'active');

create policy document_types_select_active on public.document_types
  for select using (is_active = true);

create policy audit_logs_no_update on public.audit_logs
  for update using (false);

create policy audit_logs_no_delete on public.audit_logs
  for delete using (false);
