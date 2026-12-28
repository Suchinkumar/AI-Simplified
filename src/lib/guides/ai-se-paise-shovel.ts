import type { Link, Video } from './ai-se-paise';

export const shovelMeta = {
  series: 'AI se Paise',
  episode: 'Episode 5',
  title: 'Sona mat khodo. Shovel becho. — AI se Paise',
  description:
    'Gold rush mein sabse ameer woh bana jisne shovel becha. Aaj ka sona = views. Teen “shovel” — video clipping, thumbnails aur AI product ads — poora process, tools, rates, pitch DM templates aur 30-day plan.',
};

export type ShovelId = 's1' | 's2' | 's3';

export interface Tool extends Link {
  does: string;
}

export interface Shovel {
  id: ShovelId;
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
  dm: string;
  learn?: Link[];
}

export const shovels: Shovel[] = [
  {
    id: 's1',
    num: '01',
    emoji: '✂️',
    short: 'Clips',
    kicker: 'Shovel · Video clipping',
    title: 'Clips banao',
    lead:
      'Bade creators aur brands apni lambi videos (podcasts, streams, webinars) ki **short clips** banwate hain Reels, Shorts aur TikTok ke liye — aur aksar **views ke hisaab se** pay karte hain.',
    color: '--neon-cyan',
    steps: [
      'Ek niche chuno (finance, fitness, business podcasts) aur 1–2 creators pick karo.',
      'Unki ek lambi video uthao, AI clipping tool mein daalo — woh best moments auto-nikaal deta hai.',
      'Captions, hook aur crop theek karo. **5–10 sample clips** banao — yahi portfolio hai.',
      'Creators ko DM karo ya unke “clippers wanted” programs join karo.',
      'Per clip, monthly retainer, ya **revenue/views share** pe deal karo.',
    ],
    rate: {
      big: '~$1 / 1,000 views',
      text: 'Yaani ~₹8,000 per lakh views (deal pe depend karta hai). Sach: zyadatar clips nahi chalti — ye roz ka kaam hai, lottery nahi.',
    },
    tools: [
      { label: 'Opus Clip', url: 'https://www.opus.pro', does: 'Lambi video se viral moments auto-clip' },
      { label: 'Klap', url: 'https://klap.app', does: 'YouTube video → vertical shorts' },
      { label: 'Vizard', url: 'https://vizard.ai', does: 'Clips + auto captions + resize' },
      { label: '2short.ai', url: 'https://2short.ai', does: 'YouTube videos se short clips' },
      { label: 'Submagic', url: 'https://www.submagic.co', does: 'Trendy animated captions, emojis' },
      { label: 'CapCut', url: 'https://www.capcut.com', does: 'Final edit, crop, effects (phone pe bhi)' },
    ],
    clients: {
      text: 'Creators ke clipper programs (Whop), X/Twitter, aur direct DM.',
      links: [
        { label: 'Whop', url: 'https://whop.com' },
        { label: 'X / Twitter', url: 'https://x.com' },
        { label: 'Instagram', url: 'https://www.instagram.com' },
      ],
    },
    specs: [
      { k: 'Format', v: '9:16 vertical · 1080×1920' },
      { k: 'Length', v: '20–60 sec sweet spot' },
      { k: 'Hook', v: 'Pehle 2–3 sec mein' },
      { k: 'Captions', v: 'Hamesha — bina sound bhi samjhe' },
    ],
    dm:
      'Hi {Name} 👋 Aapka latest podcast/video dekha — maine usme se 3 short clips bana diye hain (captions + hook ke saath): {link}\n\nMain aapki long videos se regular Reels/Shorts bana sakta/sakti hoon. Pehle 3 clips free — pasand aaye to per clip ya views-share pe baat karein?',
  },
  {
    id: 's2',
    num: '02',
    emoji: '🖼️',
    short: 'Thumbnails',
    kicker: 'Shovel · Thumbnail design',
    title: 'Thumbnails banao',
    lead:
      'Thumbnail video ka **sabse bada** factor hai — isliye creators iske liye alag se pay karte hain. AI ke saath ek thumbnail ab **~15 minute** ka kaam hai.',
    color: '--neon-purple',
    steps: [
      '3–4 top channels ke thumbnails study karo — layout, color, expression, text.',
      'AI se background / concept banao, subject ka cutout nikaalo, text + contrast add karo.',
      'Ek niche ke **6 sample thumbnails** banao (before/after dikha sako to aur achha).',
      'Chhote–mid creators ko DM karo; ek free sample offer karna kaam karta hai.',
      'Per thumbnail ya monthly pack (4–8 thumbnails) pe charge karo.',
    ],
    rate: {
      big: '₹300 – ₹1,000+',
      text: 'Naya designer ~₹300, experienced ₹1,000+ per thumbnail. Consistency se monthly clients ban jaate hain.',
    },
    tools: [
      { label: 'Canva', url: 'https://www.canva.com', does: 'Templates, text, quick layouts' },
      { label: 'Photoshop', url: 'https://www.adobe.com/products/photoshop.html', does: 'Pro editing, generative fill' },
      { label: 'Ideogram', url: 'https://ideogram.ai', does: 'AI images jinme text sahi aata hai' },
      { label: 'Midjourney', url: 'https://www.midjourney.com', does: 'High-quality AI backgrounds, concepts' },
      { label: 'Photoroom', url: 'https://www.photoroom.com', does: 'Ek click mein background remove' },
      { label: 'Figma', url: 'https://www.figma.com', does: 'Layouts, reusable thumbnail systems' },
    ],
    clients: {
      text: 'YouTubers ke comments/DM, X/Twitter, Fiverr aur Upwork.',
      links: [
        { label: 'Fiverr', url: 'https://www.fiverr.com' },
        { label: 'Upwork', url: 'https://www.upwork.com' },
        { label: 'X / Twitter', url: 'https://x.com' },
        { label: 'Behance (portfolio)', url: 'https://www.behance.net' },
      ],
    },
    specs: [
      { k: 'Size', v: '1280×720 · 16:9' },
      { k: 'File', v: 'JPG / PNG · 2 MB se kam' },
      { k: 'Text', v: '3–4 words max, bada font' },
      { k: 'Test', v: 'Phone size pe check karo' },
    ],
    dm:
      "Hi {Name} 👋 Aapke channel ka bada fan hoon. Aapki video '{Title}' ke liye maine ek naya thumbnail try kiya hai: {link}\n\nPasand aaye to free use kar lijiye. Har mahine 4–8 thumbnails chahiye hon to main pack mein bana sakta/sakti hoon.",
    learn: [
      { label: 'YouTube: custom thumbnail guide', url: 'https://support.google.com/youtube/answer/72431' },
    ],
  },
  {
    id: 's3',
    num: '03',
    emoji: '📣',
    short: 'Product ads',
    kicker: 'Shovel · AI product ads',
    title: 'Product ads banao',
    lead:
      'Chhote brands ko roz **naye video ads** chahiye — kyunki ad thak jaate hain (fatigue). AI se UGC-style ads ab minutes mein bante hain, bina actor aur shoot ke.',
    color: '--neon-pink',
    steps: [
      'Ek product category chuno (skincare, gadgets, supplements).',
      'AI se hook + script likhwao, phir AI avatar/UGC tool se 15–30s ka ad banao.',
      'Captions, B-roll aur ek strong CTA add karo. **2–3 sample ads** banao.',
      'Instagram/Meesho/Amazon ke chhote brands ko DM karo — sample bhejo.',
      'Per video, ya monthly package (10–20 ads) pe charge karo.',
    ],
    rate: {
      big: '₹800 – ₹3,000',
      text: 'Per video, complexity pe. Brands ko volume chahiye — isliye monthly retainer sabse achha.',
    },
    tools: [
      { label: 'Arcads', url: 'https://www.arcads.ai', does: 'AI actors wale UGC-style ads' },
      { label: 'Creatify', url: 'https://www.creatify.ai', does: 'Product link → video ad' },
      { label: 'HeyGen', url: 'https://www.heygen.com', does: 'AI avatar jo script bolta hai' },
      { label: 'Runway', url: 'https://runwayml.com', does: 'AI B-roll aur video shots' },
      { label: 'ElevenLabs', url: 'https://elevenlabs.io', does: 'Natural AI voiceover' },
      { label: 'CapCut', url: 'https://www.capcut.com', does: 'Captions, cuts, final export' },
    ],
    clients: {
      text: 'D2C brands Instagram pe, Meesho/Amazon sellers, local businesses.',
      links: [
        { label: 'Instagram', url: 'https://www.instagram.com' },
        { label: 'Meta Ad Library', url: 'https://www.facebook.com/ads/library/' },
      ],
    },
    specs: [
      { k: 'Format', v: '9:16 vertical · 15–30 sec' },
      { k: 'Hook', v: 'Pehle 3 sec: problem ya result' },
      { k: 'End', v: 'Saaf CTA — “Abhi order karo”' },
      { k: 'Honest', v: 'Fake reviews / jhoothe claims nahi' },
    ],
    dm:
      'Hi {Brand} team 👋 Aapka {product} dekha — maine uska ek 20-sec AI video ad sample banaya hai: {link}\n\nMain har mahine 10–20 fresh ads bana sakta/sakti hoon taaki ad fatigue na ho. Ek aur free sample chahiye to batayein!',
    learn: [
      { label: 'Meta Ad Library — kaun ads chala raha hai', url: 'https://www.facebook.com/ads/library/' },
      { label: 'TikTok Creative Center — trending ads', url: 'https://ads.tiktok.com/business/creativecenter/' },
    ],
  },
];

export const ideaChain = [
  { emoji: '⛏️', n: '// khodne wale', title: 'Creators & brands', text: 'Jo viral hona chahte hain. Inke paas paisa hai, par time aur skill nahi.' },
  { emoji: '🪣', n: '// shovel', title: 'Tumhari service', text: 'Clips, thumbnails, ya ads — jo cheez inhe chahiye, woh AI se bana ke do.' },
  { emoji: '💰', n: '// kamai', title: 'Har kaam ke paise', text: 'Tumhe khud viral nahi hona. Tum bas shovel bechte ho — har baar.' },
];

export const shovelReality = [
  { big: 'A', title: 'Real kaam hai', text: 'AI tool kaam aasaan karta hai, karta tum ho. Skill aur consistency se hi client tikte hain.' },
  { big: 'B', title: 'Ek shovel chuno', text: 'Teeno ek saath mat karo. Ek pick karo, usme best bano, phir doosra add karo.' },
  { big: 'C', title: 'Portfolio pehle', text: 'Bina samples ke koi pay nahi karega. Pehle 5–6 pieces banao, phir pitch karo.' },
];

export const shovelWeeks = [
  { wk: 'Hafta 1', title: 'Shovel chuno', text: 'Ek service + ek niche. Tools ke free plans try karo, basics seekho.' },
  { wk: 'Hafta 2', title: 'Portfolio', text: '5–6 sample pieces banao. Behance ya Drive folder mein ek jagah rakho.' },
  { wk: 'Hafta 3', title: 'Pitch', text: 'Roz creators/brands ko DM karo — free sample ke saath. Template neeche hai.' },
  { wk: 'Hafta 4', title: 'Pehla client', text: 'Rate fix karo, feedback lo, aur monthly pack offer karo.' },
];

/** Earnings estimator inputs per shovel. */
export const calculators: Record<ShovelId, {
  qty: { label: string; min: number; max: number; step: number; initial: number; format: 'views' | 'count' };
  rate: { label: string; min: number; max: number; step: number; initial: number } | null;
  perUnit: (qty: number, rate: number) => number;
  note: string;
}> = {
  s1: {
    qty: { label: 'Mahine ke total views', min: 10_000, max: 5_000_000, step: 10_000, initial: 500_000, format: 'views' },
    rate: null,
    perUnit: (views) => (views / 1000) * 80,
    note: '~$1 per 1,000 views ≈ ₹80 maan ke. Deal alag ho sakti hai.',
  },
  s2: {
    qty: { label: 'Thumbnails per month', min: 1, max: 60, step: 1, initial: 12, format: 'count' },
    rate: { label: 'Rate per thumbnail', min: 300, max: 1500, step: 50, initial: 500 },
    perUnit: (qty, rate) => qty * rate,
    note: 'Naye designer ~₹300 se shuru karte hain.',
  },
  s3: {
    qty: { label: 'Ads per month', min: 1, max: 40, step: 1, initial: 10, format: 'count' },
    rate: { label: 'Rate per ad', min: 800, max: 3000, step: 100, initial: 1200 },
    perUnit: (qty, rate) => qty * rate,
    note: 'Monthly retainer (10–20 ads) sabse stable hota hai.',
  },
};

export const shovelFaq = [
  {
    q: 'Laptop zaroori hai?',
    a: 'Shuru phone se ho sakta hai — CapCut aur Canva ke mobile apps hain. Par regular clients aane ke baad laptop se kaam kaafi fast hota hai.',
  },
  {
    q: 'English achhi honi chahiye?',
    a: 'Hindi creators ke liye Hindi/Hinglish hi chalegi. Fiverr/Upwork jaise international clients ke liye simple English messages kaafi hain — AI se draft karwa sakte ho.',
  },
  {
    q: 'Payment kaise milega?',
    a: 'India ke clients: UPI ya bank transfer. International: PayPal, Wise, ya Fiverr/Upwork khud pay karte hain. Naye client se 50% advance lena safe rehta hai.',
  },
  {
    q: 'Free tools se ho jayega?',
    a: 'Samples ke liye haan — zyadatar tools ke free plan ya trial hain (limits ke saath). Paid plan tab lo jab pehla paying client aa jaye.',
  },
  {
    q: 'Pehla client kitne time mein milega?',
    a: 'Koi fixed time nahi. Achha portfolio + roz pitching — kisi ko hafton mein mil jaata hai, kisi ko mahine lagte hain. Isliye 30 din ka commitment.',
  },
  {
    q: 'Kisi ki video ke clips banana legal hai?',
    a: 'Sample bana ke sirf usi creator ko bhejo. Public pe post karna ho to permission lo, ya unke official clipping program ke rules follow karo.',
  },
];

export const linkDirectory: { title: string; emoji: string; links: (Link & { internal?: boolean })[] }[] = [
  {
    title: 'Clients dhoondo',
    emoji: '🎯',
    links: [
      { label: 'Whop (clipping programs)', url: 'https://whop.com' },
      { label: 'Fiverr', url: 'https://www.fiverr.com' },
      { label: 'Upwork', url: 'https://www.upwork.com' },
      { label: 'X / Twitter', url: 'https://x.com' },
    ],
  },
  {
    title: 'Research karo',
    emoji: '🔍',
    links: [
      { label: 'Meta Ad Library', url: 'https://www.facebook.com/ads/library/' },
      { label: 'TikTok Creative Center', url: 'https://ads.tiktok.com/business/creativecenter/' },
      { label: 'YouTube thumbnail guide', url: 'https://support.google.com/youtube/answer/72431' },
    ],
  },
  {
    title: 'Portfolio dikhao',
    emoji: '🗂️',
    links: [
      { label: 'Behance', url: 'https://www.behance.net' },
      { label: 'Google Drive folder', url: 'https://drive.google.com' },
      { label: 'Canva (portfolio template)', url: 'https://www.canva.com' },
    ],
  },
  {
    title: 'Seekho',
    emoji: '🎓',
    links: [
      { label: 'Claude se video editing (guide)', url: '/resources/claude-video-studio', internal: true },
      { label: 'AI Simplified — YouTube', url: 'https://www.youtube.com/@AI_Simplified67' },
      { label: 'Episode 2: AI se Paise', url: '/ai-se-paise', internal: true },
    ],
  },
];

export const shovelVideos: Video[] = [
  { id: 'WYRp8Os-z6E', title: 'Sona mat khodo. Shovel becho.', tag: 'Ye wala reel', short: true },
  { id: 'IK_1LlZ5gzs', title: 'AI se business — comment “DUKAAN”', tag: 'AI se Paise', short: true },
  { id: 'T6ENwla42D4', title: 'AI se paise kaise kamaye', tag: 'AI se Paise', short: true },
];
