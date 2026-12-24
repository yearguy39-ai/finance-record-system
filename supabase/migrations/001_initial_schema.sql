-- Finance Record System – Initial Schema
-- Run this in Supabase SQL Editor for project: zygaphnxewtzikmlorpy

-- Profiles (extends auth.users)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  full_name text,
  avatar_url text,
  created_at timestamptz default now() not null
);

-- Accounts
create table if not exists public.accounts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  name text not null,
  type text not null default 'checking'
    check (type in ('checking', 'savings', 'credit', 'cash', 'investment', 'other')),
  currency text not null default 'USD',
  balance numeric(14, 2) not null default 0,
  is_active boolean not null default true,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

create index if not exists accounts_user_id_idx on public.accounts (user_id);

-- Categories
create table if not exists public.categories (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  name text not null,
  type text not null check (type in ('income', 'expense')),
  color text,
  icon text,
  parent_id uuid references public.categories on delete set null,
  created_at timestamptz default now() not null
);

create index if not exists categories_user_id_idx on public.categories (user_id);

-- Transactions
create table if not exists public.transactions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  account_id uuid references public.accounts on delete cascade not null,
  category_id uuid references public.categories on delete set null,
  type text not null check (type in ('income', 'expense', 'transfer')),
  amount numeric(14, 2) not null check (amount >= 0),
  currency text not null default 'USD',
  description text,
  notes text,
  date date not null,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

create index if not exists transactions_user_id_idx on public.transactions (user_id);
create index if not exists transactions_date_idx on public.transactions (date desc);
create index if not exists transactions_account_id_idx on public.transactions (account_id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', new.email)
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Updated_at helper
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger accounts_updated_at
  before update on public.accounts
  for each row execute procedure public.set_updated_at();

create trigger transactions_updated_at
  before update on public.transactions
  for each row execute procedure public.set_updated_at();
