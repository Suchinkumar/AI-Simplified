# AI Simplified

Website for the **AI Simplified** YouTube channel — videos, explore topics, courses, resources, Google auth, and a contact form.

Built with Vite, React 19, TypeScript, Express (SSR/API), Better Auth, Drizzle ORM, and **Supabase Postgres**.

## Features

- Marketing pages (home, about, videos, explore, resources, courses, contact)
- Google + email/password auth via Better Auth
- YouTube channel/videos API (YouTube Data API v3)
- Contact form submissions stored in Supabase (`contact_submission`)
- SSR-ready Express server for production hosting

## Requirements

- Node.js **22+**
- A [Supabase](https://supabase.com) project (Postgres)
- Google Cloud OAuth client (for Sign in with Google)
- YouTube Data API key (for the videos page)

## Quick start

```bash
git clone https://github.com/Suchinkumar/AI-Simplified.git
cd AI-Simplified
npm install
cp env.example .env
# Edit .env — see below
npx drizzle-kit push
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Environment variables

Copy `env.example` → `.env` (never commit `.env`).

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Supabase Postgres URI (Session pooler recommended) |
| `BETTER_AUTH_SECRET` | Random secret (`openssl rand -base64 32`) |
| `BETTER_AUTH_URL` | App origin, e.g. `http://localhost:5173` or `https://your.domain` |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth web client |
| `YOUTUBE_API_KEY` | YouTube Data API v3 key |
| `CONTACT_FORM_MODE` | `local` = save contacts to Supabase table |

### Supabase `DATABASE_URL`

1. Supabase → **Project Settings → Database → Connection string → URI**
2. Prefer **Session pooler**
3. Username must look like `postgres.<project-ref>`
4. URL-encode special characters in the password (`@` → `%40`)

Example shape:

```bash
DATABASE_URL=postgresql://postgres.YOUR_REF:YOUR_PASSWORD@aws-0-REGION.pooler.supabase.com:5432/postgres
```

Then create tables:

```bash
npx drizzle-kit push
```

### Google OAuth

In Google Cloud Console → Credentials → OAuth **Web application**:

- **Authorized JavaScript origins:** `http://localhost:5173` (and your production origin)
- **Authorized redirect URIs:**  
  `http://localhost:5173/api/auth/callback/google`  
  (and `https://your.domain/api/auth/callback/google` in production)

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Local Vite + API |
| `npm run build` | Client + SSR server bundles |
| `npm start` | Run production server from `dist/` |
| `npx drizzle-kit push` | Sync Drizzle schema to Supabase |
| `npm run lint` / `npm test` | Lint / tests |

## Project structure

```
src/
  pages/           # Routes (home, videos, login, contact, …)
  layouts/         # Header, footer, website shell
  components/      # UI (shadcn) + shared components
  lib/auth/        # Better Auth server + client
  server/
    api/           # /api/auth, /api/youtube, /api/contact, …
    db/            # Drizzle schema + Supabase client
  content/         # Content schemas / virtual content
```

## Deploy / hosting

This is a **Node** app (not a static-only site). Use a host that runs Node 22+ (Railway, Render, Fly.io, VPS, etc.).

1. Connect this GitHub repo to your host
2. Set the same env vars as in `.env` (production values)
3. Build: `npm run build`
4. Start: `npm start` (serves from `dist/`)
5. Set `BETTER_AUTH_URL` and Google redirect URIs to your public HTTPS URL
6. Run `npx drizzle-kit push` once against production `DATABASE_URL`

**Do not** upload `.env` to GitHub. Configure secrets in the host dashboard.

## Security notes

- `.env` is gitignored — keep API keys and DB passwords out of git
- Prefer a **private** repo until secrets discipline is solid
- Run `npm audit` and upgrade `better-auth` before a public launch
- Contact form in `CONTACT_FORM_MODE=local` writes to your Supabase table only

## License

Private project for AI Simplified unless otherwise noted.
