# Garage Shop Demo

Management web app for an independent auto repair shop: clients and vehicles, appointments with a public
booking page, quotes, multi-vehicle invoices with PDF output, payments, a cash drawer, service reminders and
team roles. This is a **demo copy** (fictional shop, fake data) of a product I built and sold to a real garage.
I used AI coding assistants for parts of the implementation; the product decisions, review and testing are mine.

- **Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Prisma 7 + PostgreSQL · NextAuth v5 (credentials) · Zod 4 + React Hook Form
- **Documents and messages:** `@react-pdf/renderer` for invoices/quotes, React Email + Resend for email, Twilio for SMS reminders
- **Money:** `decimal.js` with Quebec GST (5 %) + QST (9.975 %) rounding, covered by unit tests
- **Quality:** strict typecheck (no `ignoreBuildErrors`), ESLint, Vitest, GitHub Actions CI, `npm audit` gate

## What is worth a look

| Topic | Where |
|---|---|
| Data model: shops, users/roles, clients, vehicles, invoices with several vehicles, payments, quotes, appointments, working hours | `prisma/schema.prisma`, `prisma/migrations/` |
| Tax maths with `Decimal` (no floating-point money) | `src/lib/taxes.ts`, `tests/taxes.test.ts` |
| Input validation with Zod shared by forms and server actions | `src/lib/validations.ts`, `tests/validations.test.ts` |
| Server actions per domain (clients, invoices, quotes, appointments...) | `src/actions/` |
| Public booking flow with a token-based "manage my appointment" link | `src/app/book/`, `src/lib/appointment-token.ts` |
| Role checks (owner / mechanic / viewer / platform admin) | `src/lib/permissions.ts`, `src/proxy.ts` |
| Login throttling (5 failures per IP + email per 15 minutes) | `src/lib/login-throttle.ts`, `src/app/api/auth/login/route.ts` |

## Run it locally

Requirements: Node 22+, PostgreSQL 14+.

```bash
npm ci
cp .env.example .env        # set DATABASE_URL, DIRECT_URL, NEXTAUTH_SECRET (openssl rand -base64 32)
npx prisma migrate deploy
SEED_OWNER_PASSWORD='choose-a-long-password' npm run db:seed   # demo shop + sample clients; refuses to run in production
npm run dev                 # http://localhost:3000/admin/login  (owner@demo-garage.example)
```

```bash
npm run typecheck && npm run lint && npm test && npm run build
```

## Known limitations (on purpose, listed honestly)

- The login throttle is in memory, so it is per server instance; a shared store (Redis) would be needed for a hard limit.
- Four effects in the public booking form reset state synchronously; the lint rule for that is a warning until they are refactored to derived state.
- `next-auth` v5 is still a beta release.
- Test coverage focuses on pure logic (taxes, validation, naming, throttling); server actions and PDF output are not covered yet.
- Interface text is mostly Spanish with French/English invoices and booking pages, because that is what the original shop needed.
