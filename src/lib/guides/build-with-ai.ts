import type { FaqItem, LinkGroup, Video } from './ai-se-paise';

export const BUILD_GO_LIVE_PATH = '/build-with-ai/go-live';
/** Short link for replying to "build" comments; redirects to BUILD_GO_LIVE_PATH. */
export const BUILD_SHORT_PATH = '/build';
/** Short link for replying to "website" comments (Reel 1); lands on the build steps. */
export const BUILD_WEBSITE_SHORT_PATH = '/website';

export const buildMeta = {
  series: 'Build with AI',
  reel: 'Reels 1 + 2',
  title: 'Build a Website with AI — Then Launch It Safely',
  description:
    'I built a website that takes real payments with AI — without writing code. Airo for the design, Cursor for the app, Google login, Supabase, Railway, a GoDaddy domain and Razorpay. Then 4 things broke at launch: here is every fix, the .env rules, copy-paste snippets and a go-live checklist.',
};

/** Reel 1: the idea-to-live-business pipeline, one tool per step. */
export const buildSteps: {
  n: string;
  emoji: string;
  tool: string;
  title: string;
  text: string;
  tip: string;
  link: { label: string; url: string };
  internal?: { label: string; url: string };
  jump?: string;
}[] = [
  {
    n: '01',
    emoji: '💡',
    tool: 'Your idea',
    title: 'Write down the idea',
    text: 'Not a single line of code. Just describe the website in plain words — who it is for, what it sells and which pages it needs.',
    tip: 'Be specific: “A course website with Google login, a contact form and a ₹1,999 paid course.”',
    link: { label: 'Claude (to sharpen the idea)', url: 'https://claude.ai' },
  },
  {
    n: '02',
    emoji: '🎨',
    tool: 'Airo',
    title: 'AI designs it',
    text: 'Airo turned the idea into a complete design in minutes — layout, colours and every section.',
    tip: 'Generate two or three versions and keep the one that feels right before you build.',
    link: { label: 'GoDaddy Airo', url: 'https://www.godaddy.com/airo' },
  },
  {
    n: '03',
    emoji: '🧑‍💻',
    tool: 'Cursor',
    title: 'The design becomes a real app',
    text: 'Cursor turned that design into a working app — real pages and real code, written by AI.',
    tip: 'Give it the design plus one clear prompt per feature, instead of everything at once.',
    link: { label: 'Cursor', url: 'https://cursor.com' },
  },
  {
    n: '04',
    emoji: '🔑',
    tool: 'Google login',
    title: '“Continue with Google”',
    text: 'One-click sign-in with Google OAuth — no passwords for you to store or manage.',
    tip: 'Add your live domain to the redirect URIs, or login breaks at launch — that is bug 01 below.',
    link: { label: 'Google Cloud credentials', url: 'https://console.cloud.google.com/apis/credentials' },
    jump: 'b1',
  },
  {
    n: '05',
    emoji: '🗄️',
    tool: 'Supabase',
    title: 'A database for users and messages',
    text: 'Supabase stores the users and the contact messages — a hosted Postgres database with a free tier.',
    tip: 'Keep the service-role key on the server only. Only the anon key may reach the browser.',
    link: { label: 'Supabase', url: 'https://supabase.com' },
    jump: 'b2',
  },
  {
    n: '06',
    emoji: '🚀',
    tool: 'Railway',
    title: 'One-click deploy',
    text: 'Railway deployed it in one click. The website was live — for the whole world.',
    tip: 'Set every environment variable in Railway before the first deploy.',
    link: { label: 'Railway', url: 'https://railway.com' },
    jump: 'security',
  },
  {
    n: '07',
    emoji: '🌐',
    tool: 'GoDaddy',
    title: 'Your own domain',
    text: 'Bought a custom domain on GoDaddy — aisimplified.ai — and pointed it at Railway.',
    tip: 'Add the DNS records Railway shows you. HTTPS is set up automatically.',
    link: { label: 'GoDaddy domains', url: 'https://www.godaddy.com/domains' },
  },
  {
    n: '08',
    emoji: '💳',
    tool: 'Razorpay',
    title: 'Real payments',
    text: 'Razorpay took real money — a ₹1,999 course actually sold.',
    tip: 'Only the Key ID goes to the browser. The key secret and payment verification stay on the server.',
    link: { label: 'Razorpay', url: 'https://razorpay.com' },
    internal: { label: 'See the course', url: '/courses' },
  },
];

export const buildIdea = [
  { emoji: '⚡', n: '// build', title: '10 minutes', text: 'AI builds the whole site — design, pages, code, everything.' },
  { emoji: '💥', n: '// go live', title: 'This is where it breaks', text: 'It works on localhost. On live, login, the database and forms break.' },
  { emoji: '🔒', n: '// stay safe', title: 'Seal the secrets', text: 'One leaked key and it is game over. A security review is a must.' },
];

export type BugId = 'b1' | 'b2' | 'b3' | 'b4';

export interface Bug {
  id: BugId;
  num: string;
  emoji: string;
  title: string;
  badge: 'BROKE' | 'CATCH';
  /** What the user sees when it breaks. */
  error: string;
  /** Text wrapped in **double stars** is highlighted; `backticks` render as code. */
  why: string;
  fixes: string[];
  snippet: { label: string; code: string };
  links: { label: string; url: string }[];
}

export const bugs: Bug[] = [
  {
    id: 'b1',
    num: '01',
    emoji: '🔑',
    title: 'Google login',
    badge: 'BROKE',
    error: 'Error 400: redirect_uri_mismatch',
    why: '`redirect_uri_mismatch` — an error on login. **Why:** the redirect URI registered in Google OAuth does not match your live domain (it was still localhost, or http/https, www or a trailing slash differs).',
    fixes: [
      'Google Cloud Console → Credentials → OAuth client → add your production URL to **Authorized redirect URIs**, e.g. `https://yourdomain.com/api/auth/callback`.',
      'It has to be an **exact** match — http vs https, `www` and the trailing slash must all be the same.',
    ],
    snippet: {
      label: 'Google Cloud Console → OAuth client',
      code: `Authorized JavaScript origins
  https://yourdomain.com

Authorized redirect URIs
  https://yourdomain.com/api/auth/callback
  http://localhost:3000/api/auth/callback   # dev only`,
    },
    links: [
      { label: 'Google Cloud Console → Credentials', url: 'https://console.cloud.google.com/apis/credentials' },
      { label: 'Google OAuth 2.0 (web server) docs', url: 'https://developers.google.com/identity/protocols/oauth2/web-server' },
    ],
  },
  {
    id: 'b2',
    num: '02',
    emoji: '🗄️',
    title: 'The database would not connect',
    badge: 'BROKE',
    error: 'ECONNREFUSED 127.0.0.1:5432',
    why: '**Why:** it worked locally because the database was local. On live, `DATABASE_URL` was not set, a localhost connection string was still in use, or the database did not allow connections from the host.',
    fixes: [
      'Use a cloud database (Supabase / Neon / PlanetScale) and put its connection string in your host’s **environment variables**.',
      'Turn on SSL / “allow connections”, and don’t forget to **run migrations** on live.',
    ],
    snippet: {
      label: 'Host → Settings → Environment Variables',
      code: `DATABASE_URL=postgresql://user:password@host:5432/db?sslmode=require

# after deploying, against the live database:
npx prisma migrate deploy`,
    },
    links: [
      { label: 'Supabase', url: 'https://supabase.com' },
      { label: 'Neon (serverless Postgres)', url: 'https://neon.tech' },
      { label: 'PlanetScale', url: 'https://planetscale.com' },
    ],
  },
  {
    id: 'b3',
    num: '03',
    emoji: '✉️',
    title: 'Contact form',
    badge: 'BROKE',
    error: '“Message sent!” … but the inbox is empty',
    why: '**Why:** the form submitted, but the message went nowhere — because the form had no **backend**. Sending email needs a service.',
    fixes: [
      'Connect the form to an email/API service — **Resend**, **Formspree** or **EmailJS** — or write a small serverless function.',
      'Set the API key, handle success and error states, and check the spam folder for your test email.',
    ],
    snippet: {
      label: 'Server function (Resend) — the key stays on the server',
      code: `// api/contact.ts
import { Resend } from 'resend';
const resend = new Resend(process.env.RESEND_API_KEY);

await resend.emails.send({
  from: 'Website <hello@yourdomain.com>',
  to: 'you@gmail.com',
  subject: 'New contact message',
  text: \`\${name} (\${email}): \${message}\`,
});`,
    },
    links: [
      { label: 'Resend', url: 'https://resend.com' },
      { label: 'Formspree', url: 'https://formspree.io' },
      { label: 'EmailJS', url: 'https://www.emailjs.com' },
    ],
  },
  {
    id: 'b4',
    num: '04',
    emoji: '🛡️',
    title: 'Security review (the real one)',
    badge: 'CATCH',
    error: 'sk_live_… public inside bundle.js!',
    why: '**Why:** right before pushing, I had AI scan the whole codebase — for exposed secrets, open routes and missing auth. This was the most important step of all.',
    fixes: [
      'Always run an AI security review **before** you deploy: “Does this code have any secret, open endpoint or missing auth?”',
      'The `.env` rules below matter most 👇',
    ],
    snippet: {
      label: 'AI security review prompt — copy it',
      code: `Before I deploy, do a security review of this entire codebase:
1. Is any API key, password or token hardcoded in the code?
2. Is .env gitignored? Was a secret ever committed to git history?
3. Is any private key used in client/browser code?
4. Is any API route open without auth?
5. Is user input validated (SQL injection, XSS)?
For every issue, give the file, the line and the exact fix.`,
    },
    links: [
      { label: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/' },
      { label: 'GitHub secret scanning', url: 'https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning' },
    ],
  },
];

/** "Local vs Live" simulator rows; each breaks on live and links to its bug. */
export const liveParts: { label: string; icon: string; local: string; live: string; bug: BugId }[] = [
  { label: 'Google login', icon: '🔑', local: 'Logged in ✓', live: 'redirect_uri_mismatch', bug: 'b1' },
  { label: 'Database', icon: '🗄️', local: '12 users loaded ✓', live: 'ECONNREFUSED 127.0.0.1', bug: 'b2' },
  { label: 'Contact form', icon: '✉️', local: 'Message sent ✓', live: '“Sent”… inbox empty', bug: 'b3' },
  { label: 'API keys', icon: '🔐', local: 'Safe in .env ✓', live: 'Key inside bundle.js!', bug: 'b4' },
];

export const uriGame = {
  registered: 'https://yourdomain.com/api/auth/callback',
  options: [
    { uri: 'http://yourdomain.com/api/auth/callback', ok: false, why: 'http ≠ https — even one letter is a mismatch.' },
    { uri: 'https://www.yourdomain.com/api/auth/callback', ok: false, why: 'The “www” is extra — to Google that is a different domain.' },
    { uri: 'https://yourdomain.com/api/auth/callback', ok: true, why: 'Exact match — protocol, domain and path are all identical. ✅' },
    { uri: 'https://yourdomain.com/api/auth/callback/', ok: false, why: 'A “/” at the end — a trailing slash is a mismatch too.' },
    { uri: 'http://localhost:3000/api/auth/callback', ok: false, why: 'That one was for local development only — it will not work on live.' },
  ],
};

export const securityRules: { kind: 'no' | 'yes' | 'rotate'; title: string; text: string }[] = [
  { kind: 'no', title: 'Never put `.env` on GitHub', text: 'Add your `.env` file to `.gitignore` — otherwise your keys end up in a public repo and bots grab them within seconds.' },
  { kind: 'yes', title: 'Secrets live in your host’s env vars', text: 'Put API keys and the database password in your host’s (Vercel / Netlify / Render / Railway) **environment variables** — never hardcode them in code or the client.' },
  { kind: 'yes', title: 'Public vs private keys', text: 'Only **public** keys in the client (browser). Private keys — database, payment secret, API tokens — always stay on the **server**.' },
  { kind: 'rotate', title: 'Leaked? Rotate it immediately', text: 'If a key is ever exposed, **revoke it and generate a new one right away**. Deleting it from the repo is not enough — it stays in the git history.' },
];

/** Keys for the "browser or server?" sorting game. */
export const keySort: { name: string; side: 'browser' | 'server'; why: string }[] = [
  { name: 'OPENAI_API_KEY', side: 'server', why: 'In the browser, anyone could run AI on your bill.' },
  { name: 'NEXT_PUBLIC_SUPABASE_ANON_KEY', side: 'browser', why: 'The anon key is designed to be public — but keep Row Level Security switched on.' },
  { name: 'DATABASE_URL', side: 'server', why: 'It contains the database password — server only.' },
  { name: 'VITE_RAZORPAY_KEY_ID', side: 'browser', why: 'The Key ID is public so checkout can open. The secret is not!' },
  { name: 'RAZORPAY_KEY_SECRET', side: 'server', why: 'The payment secret — if it leaks, payments can be faked.' },
  { name: 'GOOGLE_CLIENT_SECRET', side: 'server', why: 'The OAuth secret stays on the server. The client ID can be public.' },
  { name: 'NEXT_PUBLIC_GA_ID', side: 'browser', why: 'An analytics ID is public anyway — no risk.' },
  { name: 'STRIPE_SECRET_KEY', side: 'server', why: 'A key that starts with “sk_” never goes in the browser.' },
];

export const gitignoreSnippet = `# secrets — never commit these
.env
.env.local
.env.*.local

# build output
node_modules/
dist/
.next/`;

export const envExampleSnippet = `# .env.example — safe to commit (values left empty)
DATABASE_URL=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
RESEND_API_KEY=
NEXT_PUBLIC_SITE_URL=https://yourdomain.com`;

export const leakSteps = [
  { title: 'Revoke + new key', text: 'Revoke the old key in the provider dashboard (Google, Stripe, OpenAI…) right away and create a new one.' },
  { title: 'Update your host', text: 'Put the new key in your host’s environment variables and redeploy.' },
  { title: 'Clean the history', text: 'Deleting the commit is not enough — remove it from history with git-filter-repo or BFG.' },
  { title: 'Check usage', text: 'Look through billing and usage logs for anything odd, and report it to the provider.' },
  { title: 'Prevent it next time', text: 'Turn on GitHub secret scanning + push protection, so leaks are blocked before they are pushed.' },
];

/** Stack picker: what you built → where to host it. */
export const stacks: { id: string; emoji: string; label: string; host: string; db: string; forms: string; note: string }[] = [
  { id: 'reel1', emoji: '🎬', label: 'The Reel 1 stack', host: 'Railway', db: 'Supabase', forms: 'Server API + email', note: 'Designed in Airo, built in Cursor, Google login, Razorpay payments and a domain from GoDaddy.' },
  { id: 'landing', emoji: '📄', label: 'Simple landing page', host: 'Netlify / Vercel', db: 'Not needed', forms: 'Formspree', note: 'A static site — the free tier is plenty. For the form, just use a Formspree endpoint.' },
  { id: 'next', emoji: '▲', label: 'Next.js app + login', host: 'Vercel', db: 'Supabase / Neon', forms: 'Resend', note: 'Env vars go in Vercel → Settings. Add your Vercel domain to the OAuth redirect URIs too.' },
  { id: 'react', emoji: '⚛️', label: 'React (Vite) + Supabase', host: 'Netlify / Vercel', db: 'Supabase', forms: 'EmailJS / Supabase function', note: '`VITE_` variables ship to the browser — only public keys should ever start with `VITE_`.' },
  { id: 'node', emoji: '🟩', label: 'Node / Express backend', host: 'Render / Railway', db: 'Neon / Railway Postgres', forms: 'Resend', note: 'The server runs all the time — on free tiers it can “sleep”, so the first request is slow.' },
];

/** Go-live checklist; `backticks` render as code. */
export const goLiveChecklist = [
  '`.env` is gitignored; secrets live only in host env vars',
  'Production URL added (exactly) to the OAuth redirect URIs',
  'Production `DATABASE_URL` set + migrations run + SSL on',
  'Forms wired to a backend / email service',
  'Leaked keys rotated (if any were exposed)',
  'Private keys on the server; only public keys in the client',
  'HTTPS + custom domain live',
  'Signup and payment flows tested end to end',
  'AI security review done before deploying',
  'Error pages (404 / 500) and loading states checked',
];

export const buildFaq: FaqItem[] = [
  {
    q: 'Do I really need zero coding knowledge?',
    a: 'To build it, yes — the AI writes the code. What helps is knowing what to ask for and what to check. This page gives you both: the build steps and the launch checklist.',
  },
  {
    q: 'What is Airo, and do I need it?',
    a: 'Airo is GoDaddy’s AI website builder — it turned the idea into a design in minutes. You can use any AI design tool, or go straight to Cursor with a clear description of the site.',
  },
  {
    q: 'How do Razorpay payments work safely?',
    a: 'The browser opens Razorpay checkout with the public Key ID. The server creates the order and verifies the payment signature with the secret key. Never trust a payment that was only confirmed in the browser.',
  },
  {
    q: 'It works locally but not live — what should I check first?',
    a: 'Three things: (1) are all environment variables set on the host? (2) is any URL or database string still pointing at localhost? (3) what exact error do the host’s deploy or function logs show? Most issues are one of these.',
  },
  {
    q: 'What do the NEXT_PUBLIC_ / VITE_ prefixes mean?',
    a: 'Variables with these prefixes are bundled into the browser code at build time — so they are public. Never give a secret key one of these prefixes.',
  },
  {
    q: 'My key ended up on GitHub. What do I do?',
    a: 'First revoke the key and create a new one — that is the real fix. Then update it on your host, redeploy and remove it from git history. Deleting the file is not enough; the key stays in old commits.',
  },
  {
    q: 'Can I host for free?',
    a: 'Yes — Vercel, Netlify, Render and Supabase/Neon all have free tiers, and Railway gives you trial credit. There are limits (bandwidth, sleeping servers, database size), but they are enough for a first site.',
  },
  {
    q: 'How do I get a custom domain and HTTPS?',
    a: 'Buy a domain from a registrar (GoDaddy, Namecheap, Hostinger), add it in your host’s “Domains” section and set the DNS records it shows. Railway, Vercel, Netlify and Render issue the HTTPS certificate automatically.',
  },
  {
    q: 'Is an AI security review enough?',
    a: 'It is a big first step and catches the common mistakes. For apps with payments or user data, also keep dependencies updated, turn on GitHub secret scanning and get a developer to review it when you can.',
  },
];

export const buildLinks: LinkGroup[] = [
  {
    title: 'Build (Reel 1)',
    emoji: '🛠️',
    links: [
      { label: 'GoDaddy Airo', url: 'https://www.godaddy.com/airo' },
      { label: 'Cursor', url: 'https://cursor.com' },
      { label: 'GoDaddy domains', url: 'https://www.godaddy.com/domains' },
      { label: 'Razorpay', url: 'https://razorpay.com' },
    ],
  },
  {
    title: 'Hosting',
    emoji: '🚀',
    links: [
      { label: 'Railway', url: 'https://railway.com' },
      { label: 'Vercel', url: 'https://vercel.com' },
      { label: 'Netlify', url: 'https://www.netlify.com' },
      { label: 'Render', url: 'https://render.com' },
    ],
  },
  {
    title: 'Database',
    emoji: '🗄️',
    links: [
      { label: 'Supabase', url: 'https://supabase.com' },
      { label: 'Neon', url: 'https://neon.tech' },
      { label: 'PlanetScale', url: 'https://planetscale.com' },
    ],
  },
  {
    title: 'Forms & email',
    emoji: '✉️',
    links: [
      { label: 'Resend', url: 'https://resend.com' },
      { label: 'Formspree', url: 'https://formspree.io' },
      { label: 'EmailJS', url: 'https://www.emailjs.com' },
    ],
  },
  {
    title: 'Security',
    emoji: '🛡️',
    links: [
      { label: 'Google Cloud credentials', url: 'https://console.cloud.google.com/apis/credentials' },
      { label: 'GitHub secret scanning', url: 'https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning' },
      { label: '.gitignore templates', url: 'https://github.com/github/gitignore' },
      { label: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/' },
    ],
  },
  {
    title: 'Learn',
    emoji: '🎓',
    links: [
      { label: 'Edit videos with Claude (guide)', url: '/resources/claude-video-studio', internal: true },
      { label: 'Build websites for local shops (Ep 3)', url: '/ai-se-paise/dukaan', internal: true },
      { label: 'AI Simplified on YouTube', url: 'https://www.youtube.com/@AI_Simplified67' },
    ],
  },
];

export const buildVideos: Video[] = [
  { id: 'HbCzin_27bU', title: 'I built a website with AI that takes real payments', tag: 'Reel 1', short: true },
  { id: 'UzbSC1pvFbk', title: 'Built in 10 minutes. 4 things broke at launch.', tag: 'Reel 2', short: true },
  { id: 'oPRW6rs_92o', title: 'Edit videos with Claude', tag: 'Build with AI', short: true },
];
