# Finaca Waitlist — Production & Database Setup Guide

Follow these steps to connect Supabase, deploy to Vercel, and access your waitlist analytics dashboard.

## 1. Create a Supabase Project & Run `schema.sql`

1. Sign in to [Supabase](https://supabase.com) and click **New project**.
2. Choose a project name (for example, `finaca-waitlist`), set a strong database password, and select a region close to your primary users (for example, Mumbai `ap-south-1`).
3. Once the project is ready, open **SQL Editor** in the left sidebar and click **New query**.
4. Copy the entire contents of `supabase/schema.sql`, paste it into the SQL Editor, and click **Run**.
   - This creates `public.waitlist` with unique constraints on `email` and `referral_code`, indexes on `created_at` and `referred_by`, and enables Row Level Security (RLS) with **zero public policies** so only the server-side `service_role` key can read or write rows.
5. Open **Project Settings → API** and copy:
   - **Project URL** → `SUPABASE_URL`
   - **service_role secret key** → `SUPABASE_SERVICE_ROLE_KEY` (never expose this to the client; keep it server-only).

## 2. Configure Local Environment Variables

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Set the variables in `.env.local`:
   ```env
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   SUPABASE_URL=https://your-project-ref.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ADMIN_KEY=replace-with-a-long-random-secret
   NEXT_PUBLIC_PLAUSIBLE_DOMAIN=
   ```
   - **Local zero-config fallback:** If `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are left blank in development, signups automatically save to `.data/waitlist.json` (gitignored).
   - Generate a strong `ADMIN_KEY` with:
     ```bash
     node -e "console.log(require('crypto').randomBytes(24).toString('hex'))"
     ```
3. Start the dev server:
   ```bash
   npm run dev
   ```

## 3. Deploy to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket and import it in [Vercel](https://vercel.com).
2. Under **Project Settings → Environment Variables**, add:
   - `NEXT_PUBLIC_SITE_URL` = `https://your-domain.com`
   - `SUPABASE_URL` = your Supabase Project URL
   - `SUPABASE_SERVICE_ROLE_KEY` = your Supabase `service_role` key
   - `ADMIN_KEY` = your secret admin key
   - `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` = `your-domain.com` (optional, cookie-free analytics)
3. Trigger a production deploy (`vercel --prod` or push to your main branch).

## 4. View Waitlist Stats & Export CSV

1. Open `/admin/stats?key=YOUR_ADMIN_KEY` on localhost or your production domain.
   - Without `?key=` or with an invalid key, the page returns **404**.
2. Click **Export CSV** (or fetch `/api/admin/export?key=YOUR_ADMIN_KEY`) to download `finaca-waitlist.csv` with every signup, referral code, UTM attribution, device split, and timestamp.

## 5. Legal Policies Review Note (Internal)

- `/privacy` and `/terms` contain pre-launch plain-language policies tailored to the waitlist and planned on-device mobile architecture.
- **Disclaimer:** Have a qualified lawyer review `/privacy` and `/terms` before public launch and regional app store submission (especially regarding DPDP / GDPR / App Store / Google Play disclosures), and update the `contactEmail` in `src/content/site.ts` to your monitored legal/support inbox.
