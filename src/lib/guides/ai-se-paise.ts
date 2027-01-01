export const AI_SE_PAISE_PATH = '/ai-se-paise';
/** Short link for replying to "money" comments; redirects to AI_SE_PAISE_PATH. */
export const AI_SE_PAISE_SHORT_PATH = '/money';

export const YOUTUBE_URL = 'https://www.youtube.com/@AI_Simplified67';
export const INSTAGRAM_URL = 'https://instagram.com/aisimplifiedworld';

export const AI_SE_PAISE_SHOVEL_PATH = '/ai-se-paise/shovel';
export const AI_SE_PAISE_SHOVEL_SHORT_PATH = '/shovel';

export const AI_SE_PAISE_DUKAAN_PATH = '/ai-se-paise/dukaan';
/** Short link for replying to "DUKAAN" comments; redirects to AI_SE_PAISE_DUKAAN_PATH. */
export const AI_SE_PAISE_DUKAAN_SHORT_PATH = '/dukaan';

export interface Episode {
  path: string;
  episode: string;
  emoji: string;
  title: string;
  /** Card headline: plain lead followed by a gold accent. */
  headline: { lead: string; accent: string };
  blurb: string;
  items: { emoji: string; num: string; short: string }[];
  /** Shows the "Naya" badge on the Resources card. */
  isNew?: boolean;
  /** English title and blurb for English-language pages. */
  en?: { title: string; blurb: string };
}

/** Every AI se Paise episode page, newest first. Add new episodes to the top. */
export const episodes: Episode[] = [
  {
    path: AI_SE_PAISE_SHOVEL_PATH,
    episode: 'Episode 5',
    emoji: '⛏️',
    title: 'Sona mat khodo. Shovel becho.',
    headline: { lead: 'Sona mat khodo.', accent: 'Shovel becho.' },
    blurb: 'Clips, thumbnails aur AI product ads — creators ko unka “shovel” becho.',
    items: [
      { emoji: '✂️', num: '01', short: 'Clips' },
      { emoji: '🖼️', num: '02', short: 'Thumbnails' },
      { emoji: '📣', num: '03', short: 'Product ads' },
    ],
    en: { title: 'Don’t dig for gold. Sell shovels.', blurb: 'Clips, thumbnails and AI product ads — sell creators their “shovels”.' },
  },
  {
    path: AI_SE_PAISE_DUKAAN_PATH,
    episode: 'Episode 3',
    emoji: '🏪',
    title: '500 meter mein paisa pada hai.',
    headline: { lead: '500 meter mein', accent: 'paisa pada hai.' },
    blurb: 'AI product photos, website aur WhatsApp bot — apne aas-paas ki dukaanon ko becho.',
    items: [
      { emoji: '📸', num: '01', short: 'Product photos' },
      { emoji: '🌐', num: '02', short: 'Website' },
      { emoji: '💬', num: '03', short: 'WhatsApp bot' },
    ],
    en: { title: 'There’s money within 500 metres.', blurb: 'AI product photos, websites and WhatsApp bots — sell them to the shops around you.' },
    isNew: true,
  },
  {
    path: AI_SE_PAISE_PATH,
    episode: 'Episode 2',
    emoji: '💸',
    title: 'Na audience. Na paise. Na coding.',
    headline: { lead: 'Na audience. Na paise. Na coding.', accent: 'Phir bhi kamai.' },
    blurb: 'AI ko train karo, AI dubbing aur AI affiliate — teen real tarike.',
    items: [
      { emoji: '🧠', num: '01', short: 'AI ko train karo' },
      { emoji: '🎙️', num: '02', short: 'AI dubbing' },
      { emoji: '🔗', num: '03', short: 'AI affiliate' },
    ],
    en: { title: 'No audience. No money. No coding.', blurb: 'Train AI, AI dubbing and AI affiliate — three real ways to earn.' },
  },
];

export const aiSePaiseMeta = {
  series: 'AI se Paise',
  episode: 'Episode 2',
  title: 'AI se Paise — 3 real tarike, pura process',
  description:
    'Na audience, na paise, na coding — phir bhi kamai. AI ko train karna, AI dubbing aur AI affiliate marketing: step-by-step process, real platforms, honest earnings aur ek 30-day plan.',
};

export type MethodId = 'm1' | 'm2' | 'm3';

export interface Link {
  label: string;
  url: string;
}

export interface Method {
  id: MethodId;
  num: string;
  short: string;
  kicker: string;
  title: string;
  /** Lead paragraph; text wrapped in **double stars** is highlighted. */
  lead: string;
  emoji: string;
  color: string;
  steps: string[];
  linksLabel: string;
  links: Link[];
  facts: { label: string; text: string; tone?: 'money' | 'warn' }[];
}

export const methods: Method[] = [
  {
    id: 'm1',
    num: '01',
    short: 'AI ko train karo',
    kicker: 'Kaam · AI ko sikhana',
    title: 'AI ko train karo',
    lead:
      'AI models ko bhi **insaan ke feedback** ki zaroorat hoti hai. Tumhara kaam — AI ke jawaab padhna, galti pakadna, aur behtar wala choose karna. Bas writing, language, ya kisi subject ki samajh kaafi hai.',
    emoji: '🧠',
    color: '--neon-purple',
    steps: [
      'Platform pe sign up karo aur profile sach-sach bharo — education, skills, languages.',
      'Ek qualification test do (zyadatar writing sample ya logic questions).',
      'Pass hue to tumhe projects assign hone lagte hain.',
      'Har task mein: prompt padho → AI ke do jawaab compare karo → facts, grammar, safety check karo → behtar wala choose karo aur kyun likho.',
      'Kabhi khud ka “ideal” jawaab bhi likhna hota hai — yahi sabse zyada paying kaam hai.',
    ],
    linksLabel: 'Platforms',
    links: [
      { label: 'Outlier', url: 'https://outlier.ai' },
      { label: 'DataAnnotation', url: 'https://www.dataannotation.tech' },
      { label: 'Remotasks', url: 'https://www.remotasks.com' },
      { label: 'Mercor', url: 'https://www.mercor.com' },
      { label: 'Appen', url: 'https://www.appen.com' },
    ],
    facts: [
      { label: 'Kiske liye', text: 'Achhi English writing, dhyan se padhna. Coding / maths / science aata hai to zyada paying projects milte hain.' },
      { label: 'Kitna milega — sach', tone: 'money', text: 'Platform, country aur skill pe depend karta hai — aksar hourly (USD) ya per-task. Specialist kaam sabse upar. Par kaam har waqt available nahi hota.' },
    ],
  },
  {
    id: 'm2',
    num: '02',
    short: 'AI dubbing',
    kicker: 'Service · Videos ko dub karo',
    title: 'AI dubbing',
    lead:
      'Kisi creator ki English video hit hai, par **Hindi version** banane ka time nahi. Tum AI se woh Hindi version bana ke do — aur per video ya monthly package charge karo.',
    emoji: '🎙️',
    color: '--neon-cyan',
    steps: [
      'Ek niche chuno — finance, cooking, tech, education. (Niche focus = jaldi clients.)',
      'Tool seekho: ek English video uthao aur Hindi mein dub karke dekho.',
      '2–3 sample dubs banao — yahi tumhara portfolio hai.',
      'Aise creators ko DM / email karo jinke paas Hindi version nahi hai.',
      'Deliver karte waqt review karo — naam, technical terms aur pronunciation theek karo.',
      'Per video ya monthly retainer pe charge karo.',
    ],
    linksLabel: 'Tools',
    links: [
      { label: 'ElevenLabs', url: 'https://elevenlabs.io/dubbing' },
      { label: 'HeyGen', url: 'https://www.heygen.com' },
      { label: 'Rask AI', url: 'https://www.rask.ai' },
      { label: 'CapCut', url: 'https://www.capcut.com' },
    ],
    facts: [
      { label: 'Kiske liye', text: 'Target language ka achha pakad, thodi video editing, aur tool ki samajh.' },
      { label: 'Kitna milega — sach', tone: 'money', text: 'Rate tum set karte ho — video ki length pe. Shuru mein kam rakho portfolio ke liye, phir testimonials ke saath badhao.' },
      { label: 'Dhyan rakho', tone: 'warn', text: 'AI dubbing ab achhi hai par human review zaroori — idioms aur naam. Aur creator ki permission hamesha lo.' },
    ],
  },
  {
    id: 'm3',
    num: '03',
    short: 'AI affiliate',
    kicker: 'Content · “comment LINK” wali reels',
    title: 'AI + affiliate marketing',
    lead:
      'Woh reels dekhi hain jahan bolte hain **“comment LINK”**? Wahi. Ek kaam ka product lo, AI se hook aur script likho, reel ya pin banao. Koi tumhare link se khareede — tumhe **commission** milta hai.',
    emoji: '🔗',
    color: '--neon-pink',
    steps: [
      'Ek niche + ek aisa product chuno jo log sach mein khareedte hain.',
      'Affiliate program join karo aur apna link lo.',
      'AI se ek scroll-stopping hook + chhoti script likhwao.',
      'Reel (CapCut / Canva) ya Pinterest pin banao.',
      'Link bio ya comment mein daalo — aur post ko affiliate (#ad) disclose karo.',
      'Koi khareede → commission. Pinterest pins evergreen traffic dete rehte hain.',
    ],
    linksLabel: 'Platforms',
    links: [
      { label: 'Meesho', url: 'https://www.meesho.com' },
      { label: 'Pinterest', url: 'https://in.pinterest.com' },
      { label: 'Amazon Associates', url: 'https://affiliate-program.amazon.in' },
      { label: 'Flipkart Affiliate', url: 'https://affiliate.flipkart.com' },
      { label: 'EarnKaro', url: 'https://earnkaro.com' },
      { label: 'Cuelinks', url: 'https://www.cuelinks.com' },
    ],
    facts: [
      { label: 'AI tools', text: 'ChatGPT / Claude — hook & script. Canva / CapCut — reel. Image tools — pins aur descriptions.' },
      { label: 'Kitna milega — sach', tone: 'money', text: 'Per sale commission chhota hota hai — ye volume aur consistency ka game hai. Raaton-raat nahi hota.' },
    ],
  },
];

/** The Meesho → Pinterest affiliate loop shown inside method 03. */
export const affiliateFlow: { emoji: string; title: string; text: string; link?: Link }[] = [
  { emoji: '🛍️', title: 'Product', text: 'Meesho / Amazon pe trending product chuno', link: { label: 'Meesho', url: 'https://www.meesho.com' } },
  { emoji: '✍️', title: 'AI hook', text: 'ChatGPT / Claude se hook + caption likhwao' },
  { emoji: '📌', title: 'Pin / Reel', text: 'Pinterest pin ya reel banao, link lagao', link: { label: 'Pinterest', url: 'https://in.pinterest.com' } },
  { emoji: '💸', title: 'Commission', text: 'Har sale pe tumhara hissa' },
];

export const rules = [
  { n: '01', title: 'Real kaam hai', text: 'Ye koi “5 minute mein ameer” scheme nahi. Asli skill, asli time.' },
  { n: '02', title: 'Ek hi chuno', text: 'Teeno ek saath karoge to teeno adhoore reh jayenge. Focus ek pe.' },
  { n: '03', title: 'Fee maangne wale se door', text: 'Legit platform tumse joining fee ya OTP kabhi nahi maangta.' },
];

export const realityChecks = [
  { big: 'A', title: 'Koi magic nahi', text: 'Teeno real kaam hain. Real time aur thodi mehnat maangte hain. Jo “bina kuch kiye paisa” bole — woh scam hai.' },
  { big: 'B', title: 'Ek pe focus', text: 'Teeno ek saath mat karo. Ek chuno, usme achhe bano. Jack of all = paise of none.' },
  { big: 'C', title: 'Paise tum kamaoge', text: 'Legit platform tumse joining fee, registration charge ya OTP kabhi nahi maangta. Maange — to bhaago.' },
];

export const weeks = [
  { wk: 'Hafta 1', title: 'Setup', text: 'Tarika chuno. Sign up karo / tool seekho. Basics samajho.' },
  { wk: 'Hafta 2', title: 'Pehla kaam', text: 'Pehla task, pehla sample dub, ya pehli reel banao. Perfect nahi — bas banao.' },
  { wk: 'Hafta 3', title: 'Logon tak', text: 'Clients ko pitch karo ya content post karo. Feedback maango.' },
  { wk: 'Hafta 4', title: 'Sudharo', text: 'Jo chala usey dobara karo, jo nahi chala usey theek. Repeat.' },
];

/** "Which one is for me?" picker: each answer points at a method. */
export const pickerOptions: { emoji: string; label: string; method: MethodId }[] = [
  { emoji: '📝', label: 'Padhna, likhna, sochna', method: 'm1' },
  { emoji: '🎬', label: 'Videos aur languages', method: 'm2' },
  { emoji: '📱', label: 'Reels aur pins banana', method: 'm3' },
];

/** A service chapter (01/02/03) on an episode page. */
export type ChapterId = 's1' | 's2' | 's3';

export interface Tool extends Link {
  does: string;
}

export interface Chapter {
  id: ChapterId;
  num: string;
  emoji: string;
  short: string;
  kicker: string;
  title: string;
  /** Text wrapped in **double stars** is highlighted. */
  lead: string;
  color: string;
  steps: string[];
  rate: { big: string; text: string };
  tools: Tool[];
  clients: { text: string; links: Link[] };
  specs: { k: string; v: string }[];
  /** Pitch message template; {brackets} are filled in by the reader. */
  dm: string;
  learn?: Link[];
}

export interface ChapterCalc {
  qty: { label: string; min: number; max: number; step: number; initial: number; format: 'views' | 'count' };
  rate: { label: string; min: number; max: number; step: number; initial: number } | null;
  perUnit: (qty: number, rate: number) => number;
  note: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface LinkGroup {
  title: string;
  emoji: string;
  links: (Link & { internal?: boolean })[];
}

export interface Video {
  id: string;
  title: string;
  tag: string;
  short: boolean;
}

/** Videos from @AI_Simplified67 on this topic. Shorts render 9:16, long-form 16:9. */
export const videos: Video[] = [
  { id: 'T6ENwla42D4', title: 'AI se paise kaise kamaye', tag: 'AI se Paise', short: true },
  { id: 'rZmVGII1GWU', title: 'AI se paise kaise kamaye', tag: 'AI se Paise', short: true },
  { id: 'VvQ64XDu-Qw', title: 'Earn money with AI in 2027', tag: 'Reel', short: true },
];

export const fullVideo: Video = {
  id: '_EAdIOErhvA',
  title: 'Earn Money With AI in 2027 | How to become Rich with AI',
  tag: 'Full video',
  short: false,
};
