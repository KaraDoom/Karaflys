-- Run in Supabase: SQL Editor > New query > paste > Run.
-- The website writes with the service role key from the server only.
-- Row Level Security is on with no public policies, so the anon key
-- (if ever exposed) cannot read or write enquiries.

create table if not exists public.enquiries (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  submitted_at  timestamptz not null,
  full_name     text not null,
  phone         text not null,
  email         text not null,
  service       text not null check (service in ('cruise','flights','vacation-package','other')),
  destination   text not null,
  travel_dates  text not null,
  travelers     integer check (travelers between 1 and 99),
  notes         text,
  page_path     text,
  landing_page  text,
  referrer      text,
  utm_source    text,
  utm_medium    text,
  utm_campaign  text,
  utm_term      text,
  utm_content   text,
  gclid         text,
  gbraid        text,
  wbraid        text,
  fbclid        text,
  status        text not null default 'new' check (status in ('new','contacted','quoted','booked','lost'))
);

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists enquiries_gclid_idx on public.enquiries (gclid) where gclid is not null;

alter table public.enquiries enable row level security;
