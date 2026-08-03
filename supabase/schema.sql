-- Shift Swap Board schema
-- Paste this into the Supabase SQL editor and run it.

create extension if not exists "pgcrypto";

create table if not exists public.shifts (
  id uuid primary key default gen_random_uuid(),
  name varchar not null,
  shift_time timestamp not null,
  shift_date date not null,
  claimed_by varchar,
  created_at timestamp not null default now()
);

create index if not exists shifts_created_at_idx on public.shifts (created_at desc);

alter table public.shifts enable row level security;

-- Allow anyone to read shifts (no auth in this app).
create policy "Public can read shifts"
  on public.shifts
  for select
  using (true);

-- Allow anyone to post a new shift.
create policy "Public can insert shifts"
  on public.shifts
  for insert
  with check (true);

-- Allow anyone to claim an open shift (update claimed_by).
create policy "Public can update shifts"
  on public.shifts
  for update
  using (true)
  with check (true);
