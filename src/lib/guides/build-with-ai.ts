import type { FaqItem, LinkGroup, Video } from './ai-se-paise';

export const BUILD_GO_LIVE_PATH = '/build-with-ai/go-live';
/** Short link for replying to "build" comments; redirects to BUILD_GO_LIVE_PATH. */
export const BUILD_SHORT_PATH = '/build';

export const buildMeta = {
  series: 'Build with AI',
  reel: 'Reel 2',
  title: 'Bani 10 minute mein. Live karte hi 4 tooti. — Build with AI',
  description:
    'AI ne poori website 10 minute mein bana di — par live karne se pehle 4 cheezein tooti: Google login redirect_uri_mismatch, database connect, contact form, aur security. Poora go-live + security checklist, har bug ka fix, .env ke rules, copy-paste snippets aur AI security review prompt.',
};

export const buildIdea = [
  { emoji: '⚡', n: '// banana', title: '10 minute', text: 'AI se poori site ban jaati hai — design, pages, code, sab.' },
  { emoji: '💥', n: '// live karna', title: 'Yahan tootega', text: 'Local pe chalti hai, live pe login/DB/forms break hote hain.' },
  { emoji: '🔒', n: '// safe karna', title: 'Secrets seal', text: 'Keys leak hui toh game over. Security review zaroori hai.' },
];

export type BugId = 'b1' | 'b2' | 'b3' | 'b4';

export interface Bug {
  id: BugId;
  num: string;
  emoji: string;
  title: string;
  badge: 'TOOTA' | 'CATCH';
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
    badge: 'TOOTA',
    error: 'Error 400: redirect_uri_mismatch',
    why: '`redirect_uri_mismatch` — login pe error. **Kyun:** Google OAuth mein jo redirect URI registered hai woh tumhare live domain se match nahi karta (localhost tha, ya http/https/www/slash ka farak).',
    fixes: [
      'Google Cloud Console → Credentials → OAuth client → **Authorized redirect URIs** mein apna production URL add karo, jaise `https://yourdomain.com/api/auth/callback`.',
      'Bilkul **exact** match — http vs https, `www`, aur trailing slash sab same hone chahiye.',
    ],
    snippet: {
      label: 'Google Cloud Console → OAuth client',
      code: `Authorized JavaScript origins
  https://yourdomain.com

Authorized redirect URIs
  https://yourdomain.com/api/auth/callback
  http://localhost:3000/api/auth/callback   # sirf dev ke liye`,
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
    title: 'Database connect nahi hua',
    badge: 'TOOTA',
    error: 'ECONNREFUSED 127.0.0.1:5432',
    why: '**Kyun:** Local pe chal raha tha kyunki local DB thi. Live pe `DATABASE_URL` set nahi tha, ya localhost string use ho rahi thi, ya DB ne host ka connection allow nahi kiya.',
    fixes: [
      'Ek cloud DB lo (Supabase / Neon / PlanetScale) aur uska connection string host ke **environment variables** mein daalo.',
      'SSL / "allow connections" on karo, aur live pe **migrations run** karna mat bhoolo.',
    ],
    snippet: {
      label: 'Host → Settings → Environment Variables',
      code: `DATABASE_URL=postgresql://user:password@host:5432/db?sslmode=require

# deploy ke baad, live DB pe:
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
    badge: 'TOOTA',
    error: '“Message sent!” … par inbox khaali',
    why: '**Kyun:** Form submit to hota hai, par message kahin nahi aata — kyunki form ka koi **backend** nahi tha. Email bhejne ke liye ek service chahiye.',
    fixes: [
      'Form ko ek email/API service se jodo — **Resend**, **Formspree**, ya **EmailJS** — ya ek chhota serverless function banao.',
      'API key set karo, success/error handle karo, aur test mail ka spam folder bhi check karo.',
    ],
    snippet: {
      label: 'Server function (Resend) — key sirf server pe',
      code: `// api/contact.ts
import { Resend } from 'resend';
const resend = new Resend(process.env.RESEND_API_KEY);

await resend.emails.send({
  from: 'Website <hello@yourdomain.com>',
  to: 'you@gmail.com',
  subject: 'Naya contact message',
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
    title: 'Security review (asli cheez)',
    badge: 'CATCH',
    error: 'sk_live_… bundle.js mein public!',
    why: '**Kyun:** Push karne se theek pehle maine AI se poora code scan karwaya — exposed secrets, open routes, aur missing auth ke liye. Yahi sabse zaroori step tha.',
    fixes: [
      'Deploy se **pehle** hamesha AI se ek security review karwao: "is code mein koi secret, open endpoint, ya missing auth hai?"',
      'Neeche wale `.env` rules sabse important hain 👇',
    ],
    snippet: {
      label: 'AI security review prompt — copy karo',
      code: `Deploy se pehle is poore codebase ka security review karo:
1. Koi API key, password ya token code mein hardcoded hai?
2. .env gitignored hai? Git history mein koi secret gaya?
3. Koi private key client/browser code mein toh nahi?
4. Koi API route bina auth ke open hai?
5. User input validate ho raha hai (SQL injection, XSS)?
Har issue ke liye file, line aur exact fix batao.`,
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
  { label: 'Contact form', icon: '✉️', local: 'Message sent ✓', live: 'Sent… inbox khaali', bug: 'b3' },
  { label: 'API keys', icon: '🔐', local: '.env mein safe ✓', live: 'Key bundle.js mein!', bug: 'b4' },
];

export const uriGame = {
  registered: 'https://yourdomain.com/api/auth/callback',
  options: [
    { uri: 'http://yourdomain.com/api/auth/callback', ok: false, why: 'http ≠ https — ek letter ka farak bhi mismatch hai.' },
    { uri: 'https://www.yourdomain.com/api/auth/callback', ok: false, why: '“www” extra hai — Google ke liye ye alag domain hai.' },
    { uri: 'https://yourdomain.com/api/auth/callback', ok: true, why: 'Bilkul exact — protocol, domain, path, sab same. ✅' },
    { uri: 'https://yourdomain.com/api/auth/callback/', ok: false, why: 'Aakhir mein “/” — trailing slash bhi mismatch karta hai.' },
    { uri: 'http://localhost:3000/api/auth/callback', ok: false, why: 'Ye sirf local ke liye tha — live pe kaam nahi karega.' },
  ],
};

export const securityRules: { kind: 'no' | 'yes' | 'rotate'; title: string; text: string }[] = [
  { kind: 'no', title: '`.env` GitHub pe mat daalo', text: 'Apni `.env` file `.gitignore` mein add karo — warna keys public repo mein chali jaati hain aur bots seconds mein utha lete hain.' },
  { kind: 'yes', title: 'Secrets hosting ke env vars mein', text: 'API keys aur DB password host (Vercel / Netlify / Render) ke **environment variables** mein daalo — code ya client-side mein kabhi hardcode mat karo.' },
  { kind: 'yes', title: 'Public vs private keys', text: 'Client-side (browser) mein sirf **public** keys. Private keys — DB, payment secret, API tokens — hamesha **server** pe rahein.' },
  { kind: 'rotate', title: 'Leak ho gayi? Turant rotate', text: 'Agar koi key galti se expose ho gayi, usse **turant revoke karo aur nayi generate karo**. Purani ko repo se hatana kaafi nahi — woh history mein reh jaati hai.' },
];

/** Keys for the "browser or server?" sorting game. */
export const keySort: { name: string; side: 'browser' | 'server'; why: string }[] = [
  { name: 'OPENAI_API_KEY', side: 'server', why: 'Browser mein gayi toh koi bhi tumhare bill pe AI chalayega.' },
  { name: 'NEXT_PUBLIC_SUPABASE_ANON_KEY', side: 'browser', why: 'Anon key public hone ke liye bani hai — par Row Level Security on rakho.' },
  { name: 'DATABASE_URL', side: 'server', why: 'Isme DB ka password hai — sirf server.' },
  { name: 'VITE_RAZORPAY_KEY_ID', side: 'browser', why: 'Key ID checkout ke liye public hai. Secret wali nahi!' },
  { name: 'RAZORPAY_KEY_SECRET', side: 'server', why: 'Payment secret — leak hua toh payments fake ho sakte hain.' },
  { name: 'GOOGLE_CLIENT_SECRET', side: 'server', why: 'OAuth secret sirf server pe. Client ID public ho sakti hai.' },
  { name: 'NEXT_PUBLIC_GA_ID', side: 'browser', why: 'Analytics ID public hi hoti hai — koi khatra nahi.' },
  { name: 'STRIPE_SECRET_KEY', side: 'server', why: '“sk_” wali key kabhi browser mein nahi.' },
];

export const gitignoreSnippet = `# secrets — kabhi commit nahi
.env
.env.local
.env.*.local

# build output
node_modules/
dist/
.next/`;

export const envExampleSnippet = `# .env.example — ye commit kar sakte ho (values khaali)
DATABASE_URL=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
RESEND_API_KEY=
NEXT_PUBLIC_SITE_URL=https://yourdomain.com`;

export const leakSteps = [
  { title: 'Revoke + nayi key', text: 'Provider dashboard (Google, Stripe, OpenAI…) mein purani key turant revoke karo, nayi banao.' },
  { title: 'Host pe update', text: 'Nayi key host ke env vars mein daalo aur redeploy karo.' },
  { title: 'History saaf karo', text: 'Commit delete karna kaafi nahi — git-filter-repo ya BFG se history se hatao.' },
  { title: 'Usage check karo', text: 'Billing/usage logs dekho — koi ajeeb activity? Provider ko report karo.' },
  { title: 'Aage ke liye', text: 'GitHub secret scanning + push protection on karo — leak push hone se pehle ruk jaayega.' },
];

/** Stack picker: what you built → where to host it. */
export const stacks: { id: string; emoji: string; label: string; host: string; db: string; forms: string; note: string }[] = [
  { id: 'landing', emoji: '📄', label: 'Simple landing page', host: 'Netlify / Vercel', db: 'Zaroorat nahi', forms: 'Formspree', note: 'Static site — free tier kaafi hai. Form ke liye bas Formspree endpoint.' },
  { id: 'next', emoji: '▲', label: 'Next.js app + login', host: 'Vercel', db: 'Supabase / Neon', forms: 'Resend', note: 'Env vars Vercel → Settings mein. OAuth redirect mein Vercel domain bhi add karo.' },
  { id: 'react', emoji: '⚛️', label: 'React (Vite) + Supabase', host: 'Netlify / Vercel', db: 'Supabase', forms: 'EmailJS / Supabase function', note: 'VITE_ wali keys browser mein jaati hain — sirf public keys hi VITE_ se shuru karo.' },
  { id: 'node', emoji: '🟩', label: 'Node / Express backend', host: 'Render / Railway', db: 'Neon / Railway Postgres', forms: 'Resend', note: 'Server hamesha chalta hai — free tier pe “sleep” ho sakta hai, pehli request slow.' },
];

/** Go-live checklist; `backticks` render as code. */
export const goLiveChecklist = [
  '`.env` gitignored, secrets sirf host env vars mein',
  'OAuth redirect URIs mein production URL (exact) add',
  'Production `DATABASE_URL` set + migrations run + SSL on',
  'Forms ek backend / email service se wired',
  'Leaked keys rotate kiye (agar koi expose hui)',
  'Private keys server pe, client mein sirf public',
  'HTTPS + custom domain live',
  'Signup aur payment flow end-to-end test',
  'Deploy se pehle AI security review',
  'Error pages (404 / 500) aur loading states check',
];

export const buildFaq: FaqItem[] = [
  {
    q: 'Local pe chal rahi hai, live pe nahi — pehle kya check karun?',
    a: 'Teen cheezein: (1) host pe saare environment variables set hain? (2) koi URL ya DB string abhi bhi localhost toh nahi? (3) host ke deploy/function logs mein exact error kya hai. 90% issues inhi mein milte hain.',
  },
  {
    q: 'NEXT_PUBLIC_ / VITE_ prefix ka kya matlab hai?',
    a: 'In prefix wali env vars build ke time browser code mein chali jaati hain — yaani public. Isliye secret keys ko kabhi in prefix ke saath mat rakho.',
  },
  {
    q: 'Meri key GitHub pe chali gayi. Kya karun?',
    a: 'Sabse pehle key revoke karke nayi banao — yahi asli fix hai. Phir host pe update karke redeploy, aur git history se hatao. Sirf file delete karna kaafi nahi, purane commits mein key reh jaati hai.',
  },
  {
    q: 'Free mein host ho sakta hai?',
    a: 'Haan — Vercel, Netlify, Render aur Supabase/Neon sabke free tiers hain. Limits hoti hain (bandwidth, sleep, DB size), par pehli site ke liye kaafi hain.',
  },
  {
    q: 'Custom domain aur HTTPS kaise?',
    a: 'Domain kisi registrar (GoDaddy, Namecheap, Hostinger) se lo, phir host ke “Domains” section mein add karke DNS records set karo. Vercel/Netlify/Render HTTPS certificate khud laga dete hain.',
  },
  {
    q: 'AI security review kaafi hai?',
    a: 'Shuruaat ke liye bahut bada step hai — aam galtiyan pakad leta hai. Par payments ya user data wale apps mein dependencies update rakho, GitHub secret scanning on karo, aur zaroorat ho toh kisi developer se review karwao.',
  },
  {
    q: 'Coding nahi aati — phir bhi ye sab kar sakta hoon?',
    a: 'Haan. Har error ko AI ko paste karo aur poocho “ye kyun aaya aur exact fix kya hai?”. Ye checklist tumhe batati hai kya poochna hai — baaki AI kar deta hai.',
  },
];

export const buildLinks: LinkGroup[] = [
  {
    title: 'Hosting',
    emoji: '🚀',
    links: [
      { label: 'Vercel', url: 'https://vercel.com' },
      { label: 'Netlify', url: 'https://www.netlify.com' },
      { label: 'Render', url: 'https://render.com' },
      { label: 'Railway', url: 'https://railway.com' },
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
    title: 'Seekho',
    emoji: '🎓',
    links: [
      { label: 'Claude se video editing (guide)', url: '/resources/claude-video-studio', internal: true },
      { label: 'Website banao, dukaanon ko becho (Ep 3)', url: '/ai-se-paise/dukaan', internal: true },
      { label: 'AI Simplified — YouTube', url: 'https://www.youtube.com/@AI_Simplified67' },
    ],
  },
];

export const buildVideos: Video[] = [
  { id: 'UzbSC1pvFbk', title: 'Bani 10 minute mein. Live karte hi 4 tooti.', tag: 'Ye wala reel', short: true },
  { id: 'HbCzin_27bU', title: 'AI se website banao — no coding', tag: 'Reel 1', short: true },
  { id: 'oPRW6rs_92o', title: 'Claude se videos edit karo', tag: 'Build with AI', short: true },
];
