# Finance Record System

Modular finance record management system with separate libraries for easy maintenance.

**GitHub Project:** [Project #2](https://github.com/users/yearguy39-ai/projects/2)  
**Supabase Project:** `zygaphnxewtzikmlorpy`

## Architecture (separate libraries)

```
packages/
  core/          → Domain types, entities, pure business rules
  supabase/      → Supabase client, queries, typed helpers
apps/
  web/           → Next.js App Router frontend
supabase/
  migrations/    → SQL schema for your Supabase project
```

This structure keeps domain logic independent of the database and UI so you can change or test each layer easily.

## Quick Start

### 1. Clone & install

```bash
git clone https://github.com/yearguy39-ai/finance-record-system.git
cd finance-record-system
pnpm install   # or npm install / yarn
```

### 2. Connect to Supabase

1. Open your project: https://supabase.com/dashboard/project/zygaphnxewtzikmlorpy
2. Go to **Project Settings → API**
3. Copy **Project URL** and **anon public** key
4. Create `.env.local` in `apps/web/`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://zygaphnxewtzikmlorpy.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 3. Apply database schema

In the Supabase Dashboard → **SQL Editor**, run the migration files in order:

1. `supabase/migrations/001_initial_schema.sql`
2. `supabase/migrations/002_rls_policies.sql`

Or use the Supabase CLI:

```bash
npx supabase link --project-ref zygaphnxewtzikmlorpy
npx supabase db push
```

### 4. Run the app

```bash
pnpm dev
# open http://localhost:3000
```

## Features (full stage)

- User auth (email + magic link via Supabase Auth)
- Accounts (bank / cash / credit)
- Categories (income & expense)
- Transactions with amount, date, notes, tags
- Simple dashboard (balance, recent activity)
- Row Level Security so each user only sees their own data

## Packages

| Package | Purpose |
|---------|---------|
| `@finance/core` | Pure TypeScript types + domain helpers |
| `@finance/supabase` | Typed Supabase client + query functions |
| `apps/web` | Next.js UI that uses the two libraries |

## Development tips

- Keep business rules inside `packages/core`
- Keep all SQL / Supabase calls inside `packages/supabase`
- The web app should only import from the two packages

## License

MIT
