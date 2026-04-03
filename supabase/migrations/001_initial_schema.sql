-- JobReach AI — Database Schema
-- Run this in your Supabase SQL Editor

-- Profiles (extends Supabase Auth users)
create table profiles (
  id uuid references auth.users primary key,
  full_name text,
  current_role text,
  skills text[],
  elevator_pitch text,
  target_roles text[],
  country text default 'US',
  preferred_language text default 'en',
  timezone text,
  plan text default 'free',
  plan_period text default 'monthly',
  emails_sent_this_month int default 0,
  searches_this_month int default 0,
  resumes_this_month int default 0,
  plan_reset_date timestamptz default (now() + interval '30 days'),
  sender_name text,
  email_signature text,
  custom_anthropic_key text,
  custom_resend_key text,
  created_at timestamptz default now()
);

-- Saved companies (user's pipeline)
create table saved_companies (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  company_name text not null,
  website text,
  industry text,
  company_size text,
  location text,
  description text,
  inferred_email text,
  status text default 'saved',
  created_at timestamptz default now()
);

-- Generated/sent emails
create table emails (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  company_id uuid references saved_companies(id) on delete set null,
  company_name text not null,
  to_email text not null,
  subject text not null,
  body text not null,
  tone text,
  language text default 'en',
  status text default 'draft',
  scheduled_at timestamptz,
  sent_at timestamptz,
  created_at timestamptz default now()
);

-- Resumes
create table resumes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  title text default 'My Resume',
  language text default 'en',
  content jsonb,
  pdf_url text,
  is_primary boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Enable RLS
alter table profiles enable row level security;
alter table saved_companies enable row level security;
alter table emails enable row level security;
alter table resumes enable row level security;

-- RLS Policies (users access only their own data)
create policy "Own profile select" on profiles for select using (auth.uid() = id);
create policy "Own profile update" on profiles for update using (auth.uid() = id);
create policy "Own profile insert" on profiles for insert with check (auth.uid() = id);

create policy "Own companies select" on saved_companies for select using (auth.uid() = user_id);
create policy "Own companies insert" on saved_companies for insert with check (auth.uid() = user_id);
create policy "Own companies update" on saved_companies for update using (auth.uid() = user_id);
create policy "Own companies delete" on saved_companies for delete using (auth.uid() = user_id);

create policy "Own emails select" on emails for select using (auth.uid() = user_id);
create policy "Own emails insert" on emails for insert with check (auth.uid() = user_id);
create policy "Own emails update" on emails for update using (auth.uid() = user_id);
create policy "Own emails delete" on emails for delete using (auth.uid() = user_id);

create policy "Own resumes select" on resumes for select using (auth.uid() = user_id);
create policy "Own resumes insert" on resumes for insert with check (auth.uid() = user_id);
create policy "Own resumes update" on resumes for update using (auth.uid() = user_id);
create policy "Own resumes delete" on resumes for delete using (auth.uid() = user_id);

-- Auto-create profile on signup (Supabase trigger)
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
