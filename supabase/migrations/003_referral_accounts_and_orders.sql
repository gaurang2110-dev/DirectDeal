-- DirectDeal Referral Accounts & Referral-to-Order Tracking Migration (Additive & Reversible)
-- Run inside Supabase Dashboard -> SQL Editor

create extension if not exists pgcrypto;

-- 1. Enforce one referral account (referral_code) per unique mobile number at database level
create unique index if not exists uq_referral_codes_owner_mobile
  on public.referral_codes (owner_mobile)
  where owner_mobile is not null;

-- 2. Isolated Referral-to-Order Tracking table (does NOT alter existing WhatsApp/Google Form order workflow)
create table if not exists public.referral_orders (
  id uuid primary key default gen_random_uuid(),
  external_order_ref text not null unique check (char_length(trim(external_order_ref)) between 2 and 100),
  customer_mobile text not null check (customer_mobile ~ '^[6-9][0-9]{9}$'),
  registration_id uuid references public.referral_registrations(id) on delete set null,
  referrer_code_id uuid references public.referral_codes(id) on delete set null,
  order_amount numeric(10, 2) not null check (order_amount >= 0),
  is_eligible boolean not null default false,
  eligibility_status text not null default 'pending' check (
    eligibility_status in ('pending', 'eligible', 'ineligible', 'cancelled')
  ),
  commission_rate numeric(5, 2) not null default 0 check (commission_rate >= 0 and commission_rate <= 100),
  commission_amount numeric(10, 2) not null default 0 check (commission_amount >= 0),
  notes text,
  order_date timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  -- Database-level guard: commission MUST be 0 unless order is eligible and matched to a referrer
  constraint chk_commission_only_when_eligible check (
    (is_eligible = true and eligibility_status = 'eligible' and referrer_code_id is not null)
    or commission_amount = 0
  )
);

create index if not exists idx_referral_orders_referrer_created
  on public.referral_orders (referrer_code_id, order_date desc);

create index if not exists idx_referral_orders_mobile
  on public.referral_orders (customer_mobile);

create index if not exists idx_referral_orders_eligible_date
  on public.referral_orders (is_eligible, order_date desc);

create or replace function public.set_referral_orders_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_referral_orders_updated_at on public.referral_orders;
create trigger trg_referral_orders_updated_at
  before update on public.referral_orders
  for each row
  execute function public.set_referral_orders_updated_at();

-- Strict RLS on referral_orders
alter table public.referral_orders enable row level security;
revoke all on public.referral_orders from anon, authenticated;

-- 3. Atomic Create-or-Retrieve Referral Account RPC (plus optional referrer attribution)
create or replace function public.upsert_referral_account(
  p_mobile text,
  p_referral_code text,
  p_owner_name text default null,
  p_referred_by_code text default null,
  p_assigned_group_id uuid default null
)
returns table (
  account_status text,
  attribution_outcome text,
  referral_code_id uuid,
  referral_code text,
  owner_name text,
  owner_mobile text,
  referred_by_code text
)
language plpgsql
security definer
set search_path = public
as $$
#variable_conflict use_column
declare
  v_clean_mobile text := trim(coalesce(p_mobile, ''));
  v_clean_new_code text := upper(trim(coalesce(p_referral_code, '')));
  v_clean_ref_by text := upper(trim(coalesce(p_referred_by_code, '')));
  v_display_name text := coalesce(nullif(trim(p_owner_name), ''), 'DirectDeal Member (' || right(v_clean_mobile, 4) || ')');
  v_account public.referral_codes%rowtype;
  v_referrer public.referral_codes%rowtype;
  v_existing_reg public.referral_registrations%rowtype;
  v_account_status text := 'existing';
  v_attr_outcome text := 'none';
  v_final_ref_by text := null;
begin
  if v_clean_mobile !~ '^[6-9][0-9]{9}$' then
    raise exception 'Invalid Indian mobile number';
  end if;

  -- Check referrer first if a referral code was present in URL
  if v_clean_ref_by <> '' then
    select * into v_referrer
    from public.referral_codes rc
    where rc.referral_code = v_clean_ref_by
    limit 1;

    if not found or v_referrer.status <> 'active' then
      return query select
        'invalid_referrer'::text,
        'invalid_referrer'::text,
        null::uuid,
        null::text,
        null::text,
        null::text,
        null::text;
      return;
    elsif v_referrer.owner_mobile is not null and v_referrer.owner_mobile = v_clean_mobile then
      return query select
        'self_referral'::text,
        'self_referral'::text,
        v_referrer.id,
        v_referrer.referral_code,
        v_referrer.owner_name,
        v_referrer.owner_mobile,
        null::text;
      return;
    end if;
  end if;

  -- Check if referral account already exists for this mobile number
  select * into v_account
  from public.referral_codes rc
  where rc.owner_mobile = v_clean_mobile
  limit 1;

  if not found then
    -- Create unique referral account atomically; unique index prevents duplicates under race
    insert into public.referral_codes (referral_code, owner_name, owner_mobile, status)
    values (v_clean_new_code, v_display_name, v_clean_mobile, 'active')
    on conflict (owner_mobile) where owner_mobile is not null do nothing
    returning * into v_account;

    if v_account.id is not null then
      v_account_status := 'created';
    else
      select * into v_account
      from public.referral_codes rc
      where rc.owner_mobile = v_clean_mobile
      limit 1;
      v_account_status := 'existing';
    end if;
  end if;

  -- Double-check self-referral using the account's own code
  if v_clean_ref_by <> '' and v_account.referral_code = v_clean_ref_by then
    return query select
      'self_referral'::text,
      'self_referral'::text,
      v_account.id,
      v_account.referral_code,
      v_account.owner_name,
      v_account.owner_mobile,
      null::text;
    return;
  end if;

  -- Associate referred user with original referrer (first valid attribution permanently wins)
  if v_clean_ref_by <> '' and v_referrer.id is not null and v_referrer.status = 'active' then
    insert into public.referral_registrations (
      customer_mobile,
      referral_code_id,
      assigned_group_id,
      registration_source
    )
    values (
      v_clean_mobile,
      v_referrer.id,
      p_assigned_group_id,
      'referral_yes_flow'
    )
    on conflict (customer_mobile) do nothing
    returning * into v_existing_reg;

    if v_existing_reg.id is not null then
      v_attr_outcome := 'attributed';
      v_final_ref_by := v_referrer.referral_code;
    else
      select * into v_existing_reg
      from public.referral_registrations rr
      where rr.customer_mobile = v_clean_mobile
      limit 1;

      select rc.referral_code into v_final_ref_by
      from public.referral_codes rc
      where rc.id = v_existing_reg.referral_code_id;

      v_attr_outcome := 'already_attributed';
    end if;
  end if;

  return query select
    v_account_status,
    v_attr_outcome,
    v_account.id,
    v_account.referral_code,
    v_account.owner_name,
    v_account.owner_mobile,
    v_final_ref_by;
end;
$$;

revoke all on function public.upsert_referral_account(text, text, text, text, uuid) from public, anon, authenticated;
grant execute on function public.upsert_referral_account(text, text, text, text, uuid) to service_role;

-- 4. Isolated Order-to-Referral Matching & Eligible Commission Calculation RPC
create or replace function public.record_referral_order(
  p_external_order_ref text,
  p_customer_mobile text,
  p_order_amount numeric,
  p_is_eligible boolean default false,
  p_eligibility_status text default 'pending',
  p_commission_rate numeric default 0,
  p_commission_override numeric default null,
  p_notes text default null,
  p_order_date timestamptz default now()
)
returns public.referral_orders
language plpgsql
security definer
set search_path = public
as $$
#variable_conflict use_column
declare
  v_clean_ref text := trim(coalesce(p_external_order_ref, ''));
  v_clean_mobile text := trim(coalesce(p_customer_mobile, ''));
  v_reg public.referral_registrations%rowtype;
  v_matched_code_id uuid := null;
  v_matched_reg_id uuid := null;
  v_calc_commission numeric(10, 2) := 0;
  v_final_eligible boolean := coalesce(p_is_eligible, false) and (p_eligibility_status = 'eligible');
  v_order public.referral_orders%rowtype;
begin
  if v_clean_mobile !~ '^[6-9][0-9]{9}$' then
    raise exception 'Invalid Indian mobile number';
  end if;

  -- Match customer mobile with original referral registration
  select * into v_reg
  from public.referral_registrations rr
  where rr.customer_mobile = v_clean_mobile
  limit 1;

  if found then
    v_matched_reg_id := v_reg.id;
    v_matched_code_id := v_reg.referral_code_id;
  end if;

  -- Only calculate commission when matched to an original referrer AND order meets eligibility rules
  if v_final_eligible and v_matched_code_id is not null then
    if p_commission_override is not null and p_commission_override >= 0 then
      v_calc_commission := round(p_commission_override::numeric, 2);
    elsif p_commission_rate > 0 then
      v_calc_commission := round((p_order_amount * p_commission_rate / 100.0)::numeric, 2);
    else
      v_calc_commission := 0;
    end if;
  else
    v_calc_commission := 0;
  end if;

  insert into public.referral_orders (
    external_order_ref,
    customer_mobile,
    registration_id,
    referrer_code_id,
    order_amount,
    is_eligible,
    eligibility_status,
    commission_rate,
    commission_amount,
    notes,
    order_date
  )
  values (
    v_clean_ref,
    v_clean_mobile,
    v_matched_reg_id,
    v_matched_code_id,
    p_order_amount,
    v_final_eligible,
    p_eligibility_status,
    coalesce(p_commission_rate, 0),
    v_calc_commission,
    nullif(trim(coalesce(p_notes, '')), ''),
    coalesce(p_order_date, now())
  )
  on conflict (external_order_ref) do update set
    registration_id = coalesce(referral_orders.registration_id, excluded.registration_id),
    referrer_code_id = coalesce(referral_orders.referrer_code_id, excluded.referrer_code_id),
    order_amount = excluded.order_amount,
    is_eligible = excluded.is_eligible,
    eligibility_status = excluded.eligibility_status,
    commission_rate = excluded.commission_rate,
    commission_amount = excluded.commission_amount,
    notes = excluded.notes
  returning * into v_order;

  return v_order;
end;
$$;

revoke all on function public.record_referral_order(text, text, numeric, boolean, text, numeric, numeric, text, timestamptz) from public, anon, authenticated;
grant execute on function public.record_referral_order(text, text, numeric, boolean, text, numeric, numeric, text, timestamptz) to service_role;

