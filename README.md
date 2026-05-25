# Dar Tarz

Dar Tarz is a production-ready Next.js boutique site for Moroccan handmade embroidery: Rabati rechma, tarz, caftan, takchita, jellaba, custom orders, WhatsApp ordering, moderated comments, and a private Supabase-backed admin dashboard.

## Stack

- Next.js 16.2.6 with App Router and TypeScript
- Tailwind CSS 4
- Framer Motion
- Supabase Auth, Postgres, Storage, and Row Level Security
- Arabic/French language switching with RTL/LTR layouts
- Dark/light mode

## Local Setup

Do not open this project with VS Code Live Server or another static server on port `5500`. This is a Next.js app, so it must be run with the Next dev server.

1. Install Node.js 20.9+ and a package manager.
2. Install dependencies:

```bash
npm install
```

If PowerShell says `npm` is not recognized, run npm with its full Windows path:

```powershell
& "C:\Program Files\nodejs\npm.cmd" install
& "C:\Program Files\nodejs\npm.cmd" run dev
```

3. Copy the environment file:

```bash
cp .env.example .env.local
```

4. Fill in:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_WHATSAPP_NUMBER=212600000000
NEXT_PUBLIC_ENABLE_COD=true
```

5. Apply the Supabase schema from `supabase/migrations/001_dar_tarz_schema.sql`, then run `supabase/seed.sql`.

6. Create an admin:

- In Supabase Auth, create a user with email/password.
- Copy the user id.
- Run:

```sql
insert into public.admins (id, full_name, role, active)
values ('AUTH_USER_ID_HERE', 'Dar Tarz Admin', 'admin', true);
```

7. Start the app:

```bash
npm run dev
```

Open `http://localhost:3000/fr`.

On this Windows machine, you can also double-click `start-dar-tarz.cmd`. It starts the app on `http://localhost:3001/fr`, which avoids conflict with any other Next app already using port `3000`.

## Main Routes

- `/fr` and `/ar`: storefront home
- `/fr/collections`: product grid and category filters
- `/fr/collections/[slug]`: product detail, order form, comments
- `/fr/custom-order`: custom order flow
- `/fr/contact`
- `/fr/about`
- `/fr/admin/login`
- `/fr/admin/dashboard`
- `/fr/admin/orders`
- `/fr/admin/products`
- `/fr/admin/comments`
- `/fr/admin/statistics`

## Production Notes

- Product image uploads go to the public `product-images` Supabase bucket.
- Payment proofs go to private `payment-proofs`; only admins can read them.
- Comments are inserted as `pending` and never appear publicly until approved.
- Admin routes are protected by middleware and an `admins` table check.
- If Supabase env vars are missing, the storefront uses curated fallback data so design QA can continue locally.

## Deploy

Deploy on Vercel or any Next.js host:

1. Add all `.env.local` values as production environment variables.
2. Apply the Supabase migration and seed.
3. Create the first admin user and insert the matching row into `public.admins`.
4. Deploy with:

```bash
npm run build
npm run start
```
