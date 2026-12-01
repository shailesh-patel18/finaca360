# Finaca — Pre-Launch Waitlist Website

Privacy-first automatic spending tracker (iOS & Android, coming soon).

> **Tagline:** Your money, tracked. Your data, yours.

## Tech Stack

- **Framework:** Next.js 14 (App Router), TypeScript (`strict`), Tailwind CSS
- **UI & Motion:** Framer Motion, `@react-three/fiber`, `@react-three/drei`, `three`
- **Validation & Storage:** Zod, `@supabase/supabase-js` (with local JSON fallback in development)
- **Testing & Quality:** Playwright, `@axe-core/playwright`, ESLint, Prettier

## Local Setup

1. Install dependencies (Node 20 required):
   ```bash
   npm install
   ```
2. Copy environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Fill in `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `ADMIN_KEY` if connecting Supabase. Without Supabase credentials, local development falls back to local JSON storage.
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) (or `/design-system` for the token showcase).

## Scripts

- `npm run dev` — Start Next.js dev server
- `npm run build` — Production build
- `npm run start` — Serve production build
- `npm run lint` — ESLint (`--max-warnings 0`)
- `npm run typecheck` — TypeScript check (`tsc --noEmit`)
- `npm run format` — Format code with Prettier
- `npm run test:e2e` — Run Playwright end-to-end tests
