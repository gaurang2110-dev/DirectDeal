-- Rollback script for 003_referral_accounts_and_orders.sql
drop function if exists public.record_referral_order(text, text, numeric, boolean, text, numeric, numeric, text, timestamptz);
drop function if exists public.upsert_referral_account(text, text, text, text, uuid);
drop trigger if exists trg_referral_orders_updated_at on public.referral_orders;
drop function if exists public.set_referral_orders_updated_at();
drop table if exists public.referral_orders;
drop index if exists public.uq_referral_codes_owner_mobile;

