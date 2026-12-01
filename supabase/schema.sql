-- Finaca pre-launch waitlist schema
-- Run in Supabase SQL Editor

create extension if not exists pgcrypto;

create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  referral_code text unique not null,
  referred_by text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  landing_path text,
  referrer text,
  device text,
  locale text,
  created_at timestamptz not null default now(),
  unsubscribed boolean not null default false
);

create index if not exists idx_waitlist_created_at on public.waitlist (created_at desc);
create index if not exists idx_waitlist_referred_by on public.waitlist (referred_by);

-- Strict privacy: enable RLS with NO public policies.
-- Only the server-side service_role key can read or write rows.
alter table public.waitlist enable row level security;
