-- DirectDeal Referral WhatsApp Join Confirmation Status (Additive & Reversible)
-- Run inside Supabase Dashboard -> SQL Editor

alter table public.referral_registrations
  add column if not exists whatsapp_join_status text not null default 'pending'
    check (whatsapp_join_status in ('pending', 'user_confirmed')),
  add column if not exists whatsapp_confirmed_at timestamptz;

create index if not exists idx_referral_registrations_wa_status
  on public.referral_registrations (whatsapp_join_status, created_at desc);

