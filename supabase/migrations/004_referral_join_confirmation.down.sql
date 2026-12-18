-- Rollback script for 004_referral_join_confirmation.sql
drop index if exists public.idx_referral_registrations_wa_status;

alter table public.referral_registrations
  drop column if exists whatsapp_confirmed_at,
  drop column if exists whatsapp_join_status;

