-- FutureCV AI — Supabase schema
-- Run in Supabase SQL Editor after creating a project

-- Resumes table
create table if not exists public.resumes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  title text default 'My Resume',
  data jsonb not null default '{}',
  score integer default 0,
  is_public boolean default false,
  share_slug text unique,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.resumes enable row level security;

create policy "Users manage own resumes"
  on public.resumes for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Public read by slug"
  on public.resumes for select
  using (is_public = true);

-- Storage bucket for uploads (create "uploads" bucket in dashboard, public read)
-- insert storage policies for authenticated users on path: {user_id}/*
