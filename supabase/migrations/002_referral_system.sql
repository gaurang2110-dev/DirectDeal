-- DirectDeal Referral Link & Tracking System Migration
-- Run this script inside Supabase Dashboard -> SQL Editor

create extension if not exists pgcrypto;

-- 1. Referral Codes table
create table if not exists public.referral_codes (
  id uuid primary key default gen_random_uuid(),
  referral_code text not null unique check (
    referral_code ~ '^[A-Z0-9_-]{3,32}$'
  ),
  owner_name text not null check (char_length(trim(owner_name)) between 1 and 80),
  owner_mobile text check (
    owner_mobile is null or owner_mobile ~ '^[6-9][0-9]{9}$'
  ),
  status text not null default 'active' check (status in ('active', 'inactive')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_referral_codes_status
  on public.referral_codes (status, created_at desc);

create or replace function public.set_referral_codes_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_referral_codes_updated_at on public.referral_codes;
create trigger trg_referral_codes_updated_at
  before update on public.referral_codes
  for each row
  execute function public.set_referral_codes_updated_at();

-- 2. Referral Registrations table (first valid attribution permanently wins)
create table if not exists public.referral_registrations (
  id uuid primary key default gen_random_uuid(),
  customer_mobile text not null unique check (
    customer_mobile ~ '^[6-9][0-9]{9}$'
  ),
  referral_code_id uuid not null references public.referral_codes(id) on delete restrict,
  assigned_group_id uuid references public.whatsapp_groups(id) on delete set null,
  registration_source text not null default 'referral_link' check (
    char_length(trim(registration_source)) between 1 and 50
  ),
  created_at timestamptz not null default now()
);

create index if not exists idx_referral_registrations_code_created
  on public.referral_registrations (referral_code_id, created_at desc);

create index if not exists idx_referral_registrations_created
  on public.referral_registrations (created_at desc);

-- 3. Strict Row Level Security (only server Route Handlers via service_role read/write)
alter table public.referral_codes enable row level security;
alter table public.referral_registrations enable row level security;

revoke all on public.referral_codes from anon, authenticated;
revoke all on public.referral_registrations from anon, authenticated;

-- 4. Atomic registration function enforcing first-attribution-wins & self-referral prevention
create or replace function public.register_referral_lead(
  p_customer_mobile text,
  p_referral_code text,
  p_assigned_group_id uuid default null,
  p_registration_source text default 'referral_link'
)
returns table (
  outcome text,
  registration_id uuid,
  referral_code_id uuid,
  referral_code text,
  owner_name text,
  assigned_group_id uuid,
  created_at timestamptz
)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_code public.referral_codes%rowtype;
  v_existing public.referral_registrations%rowtype;
  v_inserted public.referral_registrations%rowtype;
  v_clean_mobile text := trim(coalesce(p_customer_mobile, ''));
  v_clean_code text := upper(trim(coalesce(p_referral_code, '')));
  v_clean_source text := coalesce(nullif(trim(p_registration_source), ''), 'referral_link');
begin
  if v_clean_mobile !~ '^[6-9][0-9]{9}$' then
    return query select 'invalid_mobile'::text, null::uuid, null::uuid, null::text, null::text, null::uuid, null::timestamptz;
    return;
  end if;

  select * into v_code
  from public.referral_codes rc
  where rc.referral_code = v_clean_code
  limit 1;

  if not found or v_code.status <> 'active' then
    return query select 'invalid_code'::text, null::uuid, null::uuid, null::text, null::text, null::uuid, null::timestamptz;
    return;
  end if;

  -- Prevent self-referral when referral owner's mobile is configured
  if v_code.owner_mobile is not null and v_code.owner_mobile = v_clean_mobile then
    return query select 'self_referral'::text, null::uuid, v_code.id, v_code.referral_code, v_code.owner_name, null::uuid, null::timestamptz;
    return;
  end if;

  -- Attempt atomic insert; DO NOTHING preserves original referral attribution permanently
  insert into public.referral_registrations (
    customer_mobile,
    referral_code_id,
    assigned_group_id,
    registration_source
  )
  values (
    v_clean_mobile,
    v_code.id,
    p_assigned_group_id,
    v_clean_source
  )
  on conflict (customer_mobile) do nothing
  returning * into v_inserted;

  if v_inserted.id is not null then
    return query select
      'registered'::text,
      v_inserted.id,
      v_code.id,
      v_code.referral_code,
      v_code.owner_name,
      v_inserted.assigned_group_id,
      v_inserted.created_at;
    return;
  end if;

  -- Already registered previously: return original attribution untouched
  select * into v_existing
  from public.referral_registrations rr
  where rr.customer_mobile = v_clean_mobile
  limit 1;

  select * into v_code
  from public.referral_codes rc
  where rc.id = v_existing.referral_code_id
  limit 1;

  return query select
    'already_registered'::text,
    v_existing.id,
    v_existing.referral_code_id,
    v_code.referral_code,
    v_code.owner_name,
    v_existing.assigned_group_id,
    v_existing.created_at;
end;
$$;

revoke all on function public.register_referral_lead(text, text, uuid, text) from public, anon, authenticated;
grant execute on function public.register_referral_lead(text, text, uuid, text) to service_role;

-- 5. Initial sample referral code (admin can edit or deactivate anytime)
insert into public.referral_codes (referral_code, owner_name, status)
values ('DD1025', 'Sample Partner', 'active')
on conflict (referral_code) do nothing;

