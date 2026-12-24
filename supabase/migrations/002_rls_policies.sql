-- ============================================================
-- Row Level Security (RLS) for Finance Record System
-- Project: zygaphnxewtzikmlorpy
-- ============================================================
-- Rules:
--   • Every user can only read / write their own rows
--   • auth.uid() is the currently authenticated user id
--   • Profiles are created automatically by the trigger in 001
-- ============================================================

-- 1. Enable RLS on all tables
alter table public.profiles     enable row level security;
alter table public.accounts     enable row level security;
alter table public.categories   enable row level security;
alter table public.transactions enable row level security;

-- ------------------------------------------------------------
-- PROFILES
-- ------------------------------------------------------------
-- Users can read and update only their own profile.
-- Insert is handled by the security-definer trigger (handle_new_user).

drop policy if exists "Users can view own profile"   on public.profiles;
drop policy if exists "Users can update own profile" on public.profiles;

create policy "Users can view own profile"
  on public.profiles
  for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles
  for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- ------------------------------------------------------------
-- ACCOUNTS
-- ------------------------------------------------------------

drop policy if exists "Users can view own accounts"   on public.accounts;
drop policy if exists "Users can insert own accounts" on public.accounts;
drop policy if exists "Users can update own accounts" on public.accounts;
drop policy if exists "Users can delete own accounts" on public.accounts;

create policy "Users can view own accounts"
  on public.accounts
  for select
  using (auth.uid() = user_id);

create policy "Users can insert own accounts"
  on public.accounts
  for insert
  with check (auth.uid() = user_id);

create policy "Users can update own accounts"
  on public.accounts
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete own accounts"
  on public.accounts
  for delete
  using (auth.uid() = user_id);

-- ------------------------------------------------------------
-- CATEGORIES
-- ------------------------------------------------------------

drop policy if exists "Users can view own categories"   on public.categories;
drop policy if exists "Users can insert own categories" on public.categories;
drop policy if exists "Users can update own categories" on public.categories;
drop policy if exists "Users can delete own categories" on public.categories;

create policy "Users can view own categories"
  on public.categories
  for select
  using (auth.uid() = user_id);

create policy "Users can insert own categories"
  on public.categories
  for insert
  with check (auth.uid() = user_id);

create policy "Users can update own categories"
  on public.categories
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete own categories"
  on public.categories
  for delete
  using (auth.uid() = user_id);

-- ------------------------------------------------------------
-- TRANSACTIONS
-- ------------------------------------------------------------

drop policy if exists "Users can view own transactions"   on public.transactions;
drop policy if exists "Users can insert own transactions" on public.transactions;
drop policy if exists "Users can update own transactions" on public.transactions;
drop policy if exists "Users can delete own transactions" on public.transactions;

create policy "Users can view own transactions"
  on public.transactions
  for select
  using (auth.uid() = user_id);

create policy "Users can insert own transactions"
  on public.transactions
  for insert
  with check (auth.uid() = user_id);

create policy "Users can update own transactions"
  on public.transactions
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete own transactions"
  on public.transactions
  for delete
  using (auth.uid() = user_id);

-- ============================================================
-- Done. After running this file:
--   • Open Table Editor → any table → "RLS enabled" should be on
--   • Test with two different users: each must see only their data
-- ============================================================
