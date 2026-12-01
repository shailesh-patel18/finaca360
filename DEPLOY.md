# Finaca Waitlist — Step-by-Step Deployment Guide (GitHub + Vercel + Supabase)

Follow these click-by-click steps to deploy Finaca to production cleanly.

---

## 1. Confirm Environment Variables List

Required / optional environment variables (see `.env.example`):

| Variable | Required? | Where Used | Value |
| :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | **Yes** | Canonical URLs, OG cards, `sitemap.xml`, referral links | `https://yourdomain.com` (no trailing slash) |
| `SUPABASE_URL` | **Yes (Prod)** | Server waitlist storage (`SupabaseWaitlistStore`) | Your Supabase Project URL (`https://<ref>.supabase.co`) |
| `SUPABASE_SERVICE_ROLE_KEY` | **Yes (Prod)** | Server-only Supabase read/write (`service_role` secret) | Your Supabase `service_role` key (keep secret, never `NEXT_PUBLIC_`) |
| `ADMIN_KEY` | **Yes** | Protects `/admin/stats?key=` and `/api/admin/export?key=` | Long random hex string (`node -e "console.log(require('crypto').randomBytes(24).toString('hex'))"`) |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Optional | Cookie-free analytics script & custom conversion events | `yourdomain.com` (only the hostname, e.g. `finaca.app`) |

> Note: When `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are omitted locally, signups automatically fall back to `.data/waitlist.json` so local testing works zero-config. In serverless production (Vercel), always configure both Supabase variables.

---

## 2. Set Up Supabase Database (`supabase/schema.sql`)

1. Sign in to **Supabase** (`https://supabase.com/dashboard`) and click **New project**.
2. Name the project (e.g., `finaca-waitlist`), choose your primary region (e.g., US East `us-east-1`), and click **Create new project**.
3. Open **SQL Editor** → **New query**, paste the contents of `supabase/schema.sql`, and click **Run**.
4. Open **Project Settings** → **API** and copy **Project URL** (`SUPABASE_URL`) and **`service_role` secret** (`SUPABASE_SERVICE_ROLE_KEY`).

---

## 3. Push Repository to GitHub

1. Create a new repository on GitHub (e.g., `finaca-waitlist`) without a README/gitignore.
2. In your project root, run:
   ```bash
   git init
   git add .
   git commit -m "Launch-ready Finaca waitlist site"
   git branch -M main
   git remote add origin https://github.com/<your-org>/finaca-waitlist.git
   git push -u origin main
   ```
3. Verify the **Actions** tab on GitHub — the workflow `.github/workflows/ci.yml` will automatically run `lint`, `typecheck`, `build`, and the multi-device Playwright suite on every push.

---

## 4. Import Project to Vercel & Add Environment Variables

1. Log in to **Vercel** (`https://vercel.com`) and click **Add New…** → **Project**.
2. Click **Import** next to your `finaca-waitlist` GitHub repository.
3. Confirm Framework Preset is **Next.js** (Vercel detects `vercel.json` automatically).
4. Expand **Environment Variables** and add all five keys for **Production** (and Preview if desired):
   - `NEXT_PUBLIC_SITE_URL` → `https://finaca.app` (or your domain)
   - `SUPABASE_URL` → your Supabase Project URL
   - `SUPABASE_SERVICE_ROLE_KEY` → your Supabase `service_role` key
   - `ADMIN_KEY` → your generated 48-char secret
   - `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` → your domain (or leave unset until Plausible is connected)
5. Click **Deploy** and wait for the initial preview deployment to turn green.

---

## 5. Connect Custom Domain, Verify SSL & Set `NEXT_PUBLIC_SITE_URL`

1. In your Vercel project, go to **Settings** → **Domains**.
2. Type your domain (e.g., `finaca.app`) and click **Add**. Choose Vercel's recommended `www` → apex (or apex → `www`) redirect rule.
3. Copy the **A Record** (`76.76.21.21`) and **CNAME Record** (`cname.vercel-dns.com`) shown by Vercel into your DNS registrar (Cloudflare, Namecheap, GoDaddy, etc.).
4. Wait 2–10 minutes and refresh **Settings** → **Domains** until Vercel shows **Valid Configuration** and **SSL Certificate Issued** (green padlock).
5. Double-check **Settings** → **Environment Variables** → `NEXT_PUBLIC_SITE_URL` matches the exact canonical protocol + domain (`https://finaca.app`, no trailing slash). If you updated it, click **Deployments** → `•••` → **Redeploy** so metadata, `sitemap.xml`, OG cards, and referral URLs bake in the production domain.

---

## 6. Post-Deploy Smoke Check & Google Search Console Sitemap

1. Visit your live domain in an incognito browser:
   - Test submitting a real email in the hero waitlist modal → confirm **"You're on the list!"** modal opens and the record appears in Supabase **Table Editor** → `waitlist` and on `https://yourdomain.com/admin/stats?key=YOUR_ADMIN_KEY`.
   - Confirm `https://yourdomain.com/sitemap.xml`, `https://yourdomain.com/robots.txt`, and `https://yourdomain.com/opengraph-image` load cleanly (`200`).
2. Open **Google Search Console** (`https://search.google.com/search-console`):
   - Click **Add property** → **Domain** (verify via DNS TXT record) or **URL prefix** (`https://yourdomain.com`).
   - Open **Indexing** → **Sitemaps** in the left menu.
   - Enter `sitemap.xml` under **Add a new sitemap** and click **Submit**.
   - Use **URL Inspection** on `https://yourdomain.com/` → click **Request Indexing**.
