# Finance Record System

Complete modular finance management system connected to Supabase.

**Repo:** https://github.com/yearguy39-ai/finance-record-system  
**Supabase:** `zygaphnxewtzikmlorpy`

## Features

- Magic-link authentication
- Accounts (checking, savings, credit, cash, investment)
- Categories (income & expense)
- Transactions (create, list, delete)
- Dashboard with balance, monthly income/expense, recent activity
- Row Level Security – each user only sees their own data
- Modular packages for easy maintenance

## Architecture

```
packages/
  core/          → Domain types + pure helpers
  supabase/      → Typed client + query functions
apps/
  web/           → Next.js App Router UI
supabase/
  migrations/    → SQL schema + RLS
```

## Setup

### 1. Install

```bash
git clone https://github.com/yearguy39-ai/finance-record-system.git
cd finance-record-system
npm install   # or pnpm install
```

### 2. Environment

Create `apps/web/.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://zygaphnxewtzikmlorpy.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

Get the anon key from: Supabase Dashboard → Project Settings → API

### 3. Database

In Supabase SQL Editor, run the combined script from the earlier message (or the two files in `supabase/migrations/`).

Also enable **Email** provider under Authentication → Providers.

### 4. Run

```bash
npm run dev
# open http://localhost:3000
```

## Usage flow

1. Open `/login` → enter email → click magic link in email
2. Create an **Account**
3. Create some **Categories** (Food, Salary, Rent…)
4. Add **Transactions**
5. View everything on the **Dashboard**

## License

MIT
