# Project Board Mapping

Link this repository to your GitHub Project:
https://github.com/users/yearguy39-ai/projects/2

## Suggested columns / stages

1. **Backlog** – ideas & future features
2. **Ready** – specified & ready to build
3. **In Progress** – currently being worked on
4. **Review** – PR open / testing
5. **Done** – merged & verified

## Suggested issues to create

- [ ] Apply SQL migrations in Supabase
- [ ] Add NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local
- [ ] Wire dashboard to real account balances
- [ ] Implement transaction create form
- [ ] Add category management page
- [ ] Monthly report / export
- [ ] Multi-currency support
- [ ] Recurring transactions

## Architecture reminder

- Domain rules live in `packages/core`
- All database access lives in `packages/supabase`
- UI only talks to the two packages
