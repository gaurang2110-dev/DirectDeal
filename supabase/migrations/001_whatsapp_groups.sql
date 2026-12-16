-- DirectDeal WhatsApp Group Joining & Feedback Migration
-- Run this script inside Supabase Dashboard -> SQL Editor

create extension if not exists pgcrypto;

-- 1. WhatsApp Groups table
create table if not exists public.whatsapp_groups (
  id uuid primary key default gen_random_uuid(),
  group_name text not null check (char_length(trim(group_name)) between 1 and 80),
  invite_url text not null unique check (
    invite_url ~ '^https://chat\.whatsapp\.com/[A-Za-z0-9_-]{10,64}/?$'
  ),
  is_active boolean not null default true,
  click_count integer not null default 0 check (click_count >= 0),
  full_reports_count integer not null default 0 check (full_reports_count >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_whatsapp_groups_active
  on public.whatsapp_groups (is_active);

create index if not exists idx_whatsapp_groups_attention
  on public.whatsapp_groups (is_active, full_reports_count desc, updated_at desc);

-- Auto-update updated_at
create or replace function public.set_whatsapp_groups_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_whatsapp_groups_updated_at on public.whatsapp_groups;
create trigger trg_whatsapp_groups_updated_at
  before update on public.whatsapp_groups
  for each row
  execute function public.set_whatsapp_groups_updated_at();

-- 2. Group Feedback table
create table if not exists public.group_feedback (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.whatsapp_groups(id) on delete cascade,
  feedback_type text not null check (feedback_type in ('joined', 'group_full')),
  created_at timestamptz not null default now()
);

create index if not exists idx_group_feedback_group_created
  on public.group_feedback (group_id, created_at desc);

-- 3. Strict Row Level Security (server Route Handlers use service_role)
alter table public.whatsapp_groups enable row level security;
alter table public.group_feedback enable row level security;

revoke all on public.whatsapp_groups from anon, authenticated;
revoke all on public.group_feedback from anon, authenticated;

-- 4. Atomic counters via RPC (callable only by service_role)
create or replace function public.increment_group_click(p_group_id uuid)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  v_clicks integer;
begin
  update public.whatsapp_groups
  set click_count = click_count + 1
  where id = p_group_id
    and is_active = true
  returning click_count into v_clicks;

  return v_clicks;
end;
$$;

create or replace function public.record_group_feedback(
  p_group_id uuid,
  p_feedback_type text
)
returns table (
  feedback_id uuid,
  new_full_reports_count integer
)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_feedback_id uuid;
  v_full_count integer;
begin
  if p_feedback_type not in ('joined', 'group_full') then
    raise exception 'Invalid feedback_type: %', p_feedback_type;
  end if;

  insert into public.group_feedback (group_id, feedback_type)
  values (p_group_id, p_feedback_type)
  returning id into v_feedback_id;

  if p_feedback_type = 'group_full' then
    update public.whatsapp_groups
    set full_reports_count = full_reports_count + 1
    where id = p_group_id
    returning full_reports_count into v_full_count;
  else
    select full_reports_count into v_full_count
    from public.whatsapp_groups
    where id = p_group_id;
  end if;

  return query select v_feedback_id, coalesce(v_full_count, 0);
end;
$$;

revoke all on function public.increment_group_click(uuid) from public, anon, authenticated;
grant execute on function public.increment_group_click(uuid) to service_role;

revoke all on function public.record_group_feedback(uuid, text) from public, anon, authenticated;
grant execute on function public.record_group_feedback(uuid, text) to service_role;

-- 5. Dummy Seed Data (replace invite URLs in /admin/group-links anytime)
insert into public.whatsapp_groups (group_name, invite_url, is_active)
values
  ('Group 1', 'https://chat.whatsapp.com/DummyInviteGroup001', true),
  ('Group 2', 'https://chat.whatsapp.com/DummyInviteGroup002', true),
  ('Group 3 (Standby)', 'https://chat.whatsapp.com/DummyInviteGroup003', false)
on conflict (invite_url) do nothing;

