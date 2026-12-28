import type { Chapter, ChapterCalc, ChapterId, FaqItem, LinkGroup, Video } from './ai-se-paise';

export const dukaanMeta = {
  series: 'AI se Paise',
  episode: 'Episode 3',
  title: '500 meter mein paisa pada hai — AI se Paise · Dukaan',
  description:
    'Kirana, salon, clinic, coaching — sabko customers chahiye, AI kisi ko nahi aata. Teen cheezein jo tum local businesses ko bech sakte ho — AI product photos, website aur WhatsApp bot — poora process, tools, rates, pitch script aur 30-day plan.',
};

export const services: Chapter[] = [
  {
    id: 's1',
    num: '01',
    emoji: '📸',
    short: 'Photos',
    kicker: 'Service · AI product photos',
    title: 'Studio-jaisi photos',
    lead:
      'Dukaan-wala phone se dhundhli photo kheechta hai — peeche poora counter dikhta hai. Wahi photo AI mein daalo — **kuch second mein** saaf background ke saath studio jaisi.',
    color: '--neon-cyan',
    steps: [
      'Dukaan ki normal phone photo lo (ya unse maang lo).',
      'AI se background hatao / studio scene lagao — clean, white ya lifestyle.',
      'Light aur shadow natural rakho taaki product asli lage, nakli nahi.',
      'Ek photo **free mein** bana ke dukaan-wale ko dikhao — before/after.',
      'Batch mein charge karo (10–20 photos ka pack).',
    ],
    rate: {
      big: '₹50 / photo',
      text: 'Studio ek photo ke ₹150–₹500 leta hai. Tu ₹50 le — 20 photos = ₹1,000. Pehle sasta, phir client aane pe rate badha.',
    },
    tools: [
      { label: 'Photoroom', url: 'https://www.photoroom.com', does: 'Ek tap mein background hatao, studio scene' },
      { label: 'Pebblely', url: 'https://pebblely.com', does: 'Product ke peeche AI lifestyle scenes' },
      { label: 'Flair.ai', url: 'https://flair.ai', does: 'Branded product photoshoot, AI se' },
      { label: 'Canva', url: 'https://www.canva.com', does: 'Price tag, offer banner, Insta post' },
      { label: 'remove.bg', url: 'https://www.remove.bg', does: 'Free mein saaf cutout' },
      { label: 'Photoshop', url: 'https://www.adobe.com/products/photoshop.html', does: 'Generative fill, pro touch-up' },
    ],
    clients: {
      text: 'Kirana, bakery, boutique, jeweller, cloud kitchen — koi bhi jo product bechta hai. Jo Meesho/Instagram pe bechte hain unhe sabse zyada chahiye.',
      links: [
        { label: 'Google Maps', url: 'https://www.google.com/maps' },
        { label: 'Instagram', url: 'https://www.instagram.com' },
        { label: 'Meesho sellers', url: 'https://supplier.meesho.com' },
      ],
    },
    specs: [
      { k: 'Insta', v: '1080×1080 ya 1080×1350' },
      { k: 'Marketplace', v: 'Safed background, 1000px+' },
      { k: 'Light', v: 'Khidki ke paas, din ki roshni' },
      { k: 'Deliver', v: 'JPG + Google Drive link' },
    ],
    dm:
      'Namaste {Naam} ji 🙏 Main {area} mein hi rehta/rehti hoon. Aapke {product} ki ek photo maine AI se studio jaisi bana di hai — before/after dekhiye: {link}\n\nAise 20 photos ₹1,000 mein bana dunga/dungi — Instagram, WhatsApp catalog aur Meesho ke liye ready. Pehli photo free hai 😊',
    learn: [
      { label: 'WhatsApp Business catalog kaise banaye', url: 'https://faq.whatsapp.com' },
    ],
  },
  {
    id: 's2',
    num: '02',
    emoji: '🌐',
    short: 'Website',
    kicker: 'Service · AI website',
    title: 'Dukaan online le aao',
    lead:
      'Apni gali ki dukaanein Google pe dhoondho — zyadatar ki website hi nahi hai. AI se ek **ek shaam** mein ban jaati hai. Freelancers iske ₹5,000 se upar lete hain.',
    color: '--neon-purple',
    steps: [
      'Dukaan ki jaankari lo: naam, services, photos, timing, contact.',
      'AI website builder se ek saaf one-page site generate karo.',
      'WhatsApp button, call button aur Google Map location add karo.',
      '**Google Business Profile** bhi bana do — free hai, local search mein aata hai.',
      'Per site charge karo + optional monthly maintenance.',
    ],
    rate: {
      big: '₹3,000 – ₹8,000',
      text: 'Per site. Freelancers ₹5,000+ lete hain — tu competitive reh ke bhi profit mein hai, kyunki AI ek shaam mein kaam kar deta hai.',
    },
    tools: [
      { label: 'Durable', url: 'https://durable.co', does: '30 second mein AI business website' },
      { label: 'Framer', url: 'https://www.framer.com', does: 'Sundar, fast sites — AI se layout' },
      { label: 'Hostinger', url: 'https://www.hostinger.in/website-builder', does: 'AI builder + sasta domain/hosting' },
      { label: 'Carrd', url: 'https://carrd.co', does: 'Simple one-page site, bahut sasta' },
      { label: 'Wix', url: 'https://www.wix.com', does: 'Drag-drop + AI site generator' },
      { label: 'Google Business', url: 'https://www.google.com/business/', does: 'Free Maps listing — reviews, timing' },
    ],
    clients: {
      text: 'Salon, clinic, coaching, restaurant, gym — koi bhi service business. Google Maps pe “near me” search karo — jinke paas website ka button nahi, woh tumhare client hain.',
      links: [
        { label: 'Google Maps', url: 'https://www.google.com/maps' },
        { label: 'JustDial', url: 'https://www.justdial.com' },
        { label: 'Google Business', url: 'https://www.google.com/business/' },
      ],
    },
    specs: [
      { k: 'Pages', v: '1 page kaafi: services, photos, contact' },
      { k: 'Buttons', v: 'WhatsApp · Call · Map — upar hi' },
      { k: 'Domain', v: '.in ≈ ₹500–900 / saal' },
      { k: 'Time', v: 'Ek shaam (3–4 ghante)' },
    ],
    dm:
      'Namaste {Naam} ji 🙏 Google pe “{service} near me” search kiya — aapki dukaan dikhi par website nahi. Maine aapke liye ek sample website bana di hai: {link}\n\nIsme WhatsApp, call aur map button hai, aur Google pe bhi aayegi. ₹{rate} mein poori live kar dunga/dungi. Dekh ke batayein?',
    learn: [
      { label: 'Google Business Profile — help', url: 'https://support.google.com/business/' },
      { label: 'Google Search Console (free)', url: 'https://search.google.com/search-console' },
    ],
  },
  {
    id: 's3',
    num: '03',
    emoji: '💬',
    short: 'WhatsApp bot',
    kicker: 'Service · WhatsApp bot',
    title: 'WhatsApp pe auto-jawab',
    lead:
      'Clinic ka phone din bhar bajta hai — “doctor kab baithenge?”, “kitne ka hai?”, “timing kya hai?”. Ye repeat sawaal **AI auto-answer** kar sakta hai. Agencies iska setup ₹10,000–₹20,000 mein karti hain — upar se monthly fees.',
    color: '--neon-pink',
    steps: [
      'Business ke **top 10 repeat sawaal** likho (timing, pricing, location, booking).',
      'Ek auto-reply flow banao jo ye sab jawab de aur appointment le.',
      'Unke WhatsApp Business number se connect karo.',
      'Khud test karo — har sawaal ka sahi jawab aaye.',
      'Setup fee + har mahine ki maintenance fee lo.',
    ],
    rate: {
      big: '₹10k–₹20k setup',
      text: '+ monthly fees — jaise agencies leti hain. Recurring income isme sabse bada plus hai.',
    },
    tools: [
      { label: 'WhatsApp Business', url: 'https://business.whatsapp.com', does: 'Free app: greeting, away msg, quick replies' },
      { label: 'Wati', url: 'https://www.wati.io', does: 'No-code chatbot + team inbox' },
      { label: 'AiSensy', url: 'https://aisensy.com', does: 'Indian platform — bots, broadcasts' },
      { label: 'Interakt', url: 'https://www.interakt.shop', does: 'Catalog, orders aur auto-replies' },
      { label: 'Twilio', url: 'https://www.twilio.com/whatsapp', does: 'Developers ke liye WhatsApp API' },
    ],
    clients: {
      text: 'Clinic, coaching, salon (appointments), restaurant — jahan din bhar phone bajta hai.',
      links: [
        { label: 'Google Maps', url: 'https://www.google.com/maps' },
        { label: 'Practo (clinics)', url: 'https://www.practo.com' },
        { label: 'JustDial', url: 'https://www.justdial.com' },
      ],
    },
    specs: [
      { k: 'Start', v: 'Top 10 sawaal + jawab' },
      { k: 'Zaroori', v: '“Insaan se baat karo” option' },
      { k: 'Kharcha', v: 'Platform monthly + Meta msg charge' },
      { k: 'Rule', v: 'Sirf opt-in customers ko message' },
    ],
    dm:
      'Namaste Dr./{Naam} ji 🙏 Aapke {clinic/coaching} pe din bhar timing aur fees ke same sawaal aate honge. Maine ek WhatsApp auto-reply demo banaya hai — ye number pe “Hi” bhej ke try kijiye: {demo number}\n\nYe 24×7 jawab dega aur appointment bhi lega. Setup ₹{rate} + chhoti monthly fee. 10 minute mil sakte hain?',
    learn: [
      { label: 'WhatsApp Business Platform', url: 'https://business.whatsapp.com/products/business-platform' },
      { label: 'WhatsApp Help Center', url: 'https://faq.whatsapp.com' },
    ],
  },
];

export const dukaanIdea = [
  { emoji: '🏪', n: '// kaun kharidega', title: 'Aas-paas ke businesses', text: 'Kirana, salon, clinic, coaching, restaurant, gym — jinke paas customer kam hain.' },
  { emoji: '🧰', n: '// kya bechega', title: 'Teen cheezein', text: 'Studio-jaisi photos, ek website, aur WhatsApp pe auto-jawab dene wala bot.' },
  { emoji: '👀', n: '// kaise', title: 'Maang mat — dikha', text: 'Unki ek cheez free mein bana ke dikha. Trust khud ban jaata hai.' },
];

/** Shops on the "scan your street" radar; x/y are percentages inside the circle. */
export const streetShops: { emoji: string; name: string; need: ChapterId; why: string; value: number; x: number; y: number }[] = [
  { emoji: '🛒', name: 'Kirana', need: 's1', why: 'WhatsApp catalog ke liye 20 saaf product photos', value: 1000, x: 50, y: 14 },
  { emoji: '💇', name: 'Salon', need: 's2', why: 'Website + Google listing, taaki “salon near me” mein aaye', value: 5000, x: 80, y: 28 },
  { emoji: '🩺', name: 'Clinic', need: 's3', why: 'Timing/fees ke sawaalon ke liye WhatsApp bot', value: 15000, x: 86, y: 60 },
  { emoji: '🥐', name: 'Bakery', need: 's1', why: 'Cakes ki studio photos — Insta aur Zomato ke liye', value: 1000, x: 66, y: 84 },
  { emoji: '📚', name: 'Coaching', need: 's3', why: 'Admission enquiries ka auto-jawab bot', value: 12000, x: 34, y: 84 },
  { emoji: '🍽️', name: 'Restaurant', need: 's2', why: 'Menu + order button wali one-page site', value: 4000, x: 14, y: 60 },
  { emoji: '👗', name: 'Boutique', need: 's1', why: 'Naye collection ki 30 lifestyle photos', value: 1500, x: 20, y: 28 },
  { emoji: '🏋️', name: 'Gym', need: 's2', why: 'Plans, photos aur trial-booking wali website', value: 5000, x: 38, y: 42 },
  { emoji: '💍', name: 'Jeweller', need: 's1', why: 'Chamakti, saaf jewellery photos — 40 pieces', value: 2000, x: 62, y: 50 },
];

/** Canned questions and answers for the WhatsApp bot demo. */
export const botChat = [
  { q: 'Doctor kab baithenge?', a: 'Dr. Mehta Mon–Sat, subah 10–1 aur shaam 5–8 baithte hain. Sunday band 🙏' },
  { q: 'Fees kitni hai?', a: 'Consultation ₹400 hai. Follow-up 7 din ke andar free ✅' },
  { q: 'Address bhejo', a: '📍 Shop 4, Gandhi Market, MG Road. Map: maps.google.com/… (asli bot mein yahan location pin jaata hai)' },
  { q: 'Kal ka appointment chahiye', a: 'Zaroor! Kal ke slots: 10:30, 11:15, 6:00. Number reply karein — 1, 2 ya 3 📅' },
];

export const packages = [
  {
    name: 'Starter',
    emoji: '📸',
    price: '₹999',
    per: 'ek baar',
    items: ['20 AI product photos', 'WhatsApp catalog ke liye ready', '2 din delivery'],
  },
  {
    name: 'Dukaan Online',
    emoji: '🌐',
    price: '₹4,999',
    per: 'ek baar',
    popular: true,
    items: ['One-page website', 'Google Business Profile setup', '20 product photos free', 'WhatsApp + Call + Map buttons'],
  },
  {
    name: 'Full Auto',
    emoji: '🤖',
    price: '₹14,999',
    per: '+ ₹1,500 / mahina',
    items: ['WhatsApp auto-reply bot', 'Appointment / order flow', 'Website + Google listing', 'Har mahine updates'],
  },
];

export const walkInScript = [
  { who: 'tu', title: 'Pehchaan', text: 'Namaste bhaiya 🙏 Main paas mein hi rehta hoon. Ek minute — aapke liye ek cheez banayi hai.' },
  { who: 'tu', title: 'Dikha', text: '(Phone pe before/after dikhao) Ye aapki dukaan ki photo thi — aur ye AI se banayi. Aise photos se online zyada customer aate hain.' },
  { who: 'woh', title: 'Sawaal', text: '“Achha hai… kitne ka?”' },
  { who: 'tu', title: 'Offer', text: '20 photos ₹1,000 mein. Pasand na aaye to paise mat dena. Ye wali to free hai — rakh lijiye.' },
  { who: 'tu', title: 'Referral', text: 'Aur agar aapke jaan-pehchaan mein kisi ko chahiye to mera number de dijiye 😊' },
];

export const carryList = ['Phone mein 2–3 before/after samples', 'Simple price list (ek photo/PDF)', 'UPI QR code', 'Apna WhatsApp number / visiting card'];

export const dukaanReality = [
  { big: 'A', title: 'Dikhane se bikta hai', text: 'Pitch mat maaro. Ek free sample banao aur dikhao — result khud baat karega.' },
  { big: 'B', title: 'Ek service, ek ilaaka', text: 'Teeno ek saath mat. Ek service chuno, apne 1 km ke andar ke shops se shuru karo.' },
  { big: 'C', title: 'Relationship banao', text: 'Local kaam repeat aur referral se chalta hai. Ek khush dukaan-wala 5 aur deta hai.' },
];

export const dukaanWeeks = [
  { wk: 'Hafta 1', title: 'Service chuno', text: 'Photos, website ya bot — ek pick karo. Tools ke free plans pe 5 practice samples banao.' },
  { wk: 'Hafta 2', title: 'Gali scan', text: 'Apne 500m–1km ki 20 dukaanon ki list banao. Kiske paas photo/website/bot nahi — note karo.' },
  { wk: 'Hafta 3', title: 'Free sample', text: 'Roz 3 dukaanon ke liye ek free sample banao aur jaake dikhao. Script neeche hai.' },
  { wk: 'Hafta 4', title: 'Pehla paisa', text: 'Pehla client lo, review/referral maango, aur monthly package offer karo.' },
];

export const dukaanCalculators: Record<ChapterId, ChapterCalc> = {
  s1: {
    qty: { label: 'Photos per month', min: 10, max: 600, step: 10, initial: 100, format: 'count' },
    rate: { label: 'Rate per photo', min: 30, max: 200, step: 10, initial: 50 },
    perUnit: (qty, rate) => qty * rate,
    note: 'Shuru ₹50/photo se — 5 dukaanein × 20 photos = 100 photos.',
  },
  s2: {
    qty: { label: 'Websites per month', min: 1, max: 15, step: 1, initial: 3, format: 'count' },
    rate: { label: 'Rate per website', min: 3000, max: 8000, step: 500, initial: 5000 },
    perUnit: (qty, rate) => qty * rate,
    note: 'Monthly maintenance (₹500–1,000/site) alag se jud sakta hai.',
  },
  s3: {
    qty: { label: 'Naye bot clients per month', min: 1, max: 8, step: 1, initial: 1, format: 'count' },
    rate: { label: 'Setup fee per client', min: 10000, max: 20000, step: 1000, initial: 12000 },
    perUnit: (qty, rate) => qty * rate,
    note: 'Ye sirf setup hai — har client ki monthly fee upar se recurring.',
  },
};

export const dukaanFaq: FaqItem[] = [
  {
    q: 'Dukaan-wala mana kar de to?',
    a: 'Normal hai — 10 mein se 2–3 haan bolte hain. Free sample unke paas chhod do aur 1 hafte baad wapas jao. Mana karne wale bhi aksar kisi aur ko refer kar dete hain.',
  },
  {
    q: 'Laptop zaroori hai?',
    a: 'Photos ka kaam poora phone se ho jaata hai (Photoroom, Canva apps). Website aur bot ke liye laptop se kaafi aasaan hai, par shuru phone se bhi kar sakte ho.',
  },
  {
    q: 'WhatsApp bot ke liye kya chahiye?',
    a: 'Basic auto-reply (greeting, away message, quick replies) free WhatsApp Business app mein hi hai. Full bot ke liye Wati/AiSensy/Interakt jaisa platform lagta hai — unka monthly plan aur Meta ka per-conversation charge client deta hai.',
  },
  {
    q: 'Domain aur hosting ka paisa kaun dega?',
    a: 'Client. Domain/hosting unke naam pe kharido taaki site unki rahe — tum apni setup fee alag lo. Ye shuru mein hi saaf bata do.',
  },
  {
    q: 'Payment kaise lu?',
    a: 'UPI sabse aasaan hai. Website/bot jaise bade kaam mein 50% advance lo, baaki live hone pe. Photos mein delivery pe poora le sakte ho.',
  },
  {
    q: 'Customer ka data / privacy?',
    a: 'Kisi business ki photo ya naam use karne se pehle permission lo. Bot se sirf unhi customers ko message karo jinhone khud message kiya ya opt-in kiya — spam se number block ho jaata hai.',
  },
  {
    q: 'Pehla client kitne time mein?',
    a: 'Local kaam mein sabse fast — kai log pehle hafte mein hi pehla client le aate hain, kyunki tum saamne jaake dikhate ho. Par fixed nahi hai, isliye 30 din ka plan.',
  },
];

export const dukaanLinks: LinkGroup[] = [
  {
    title: 'Clients dhoondo',
    emoji: '🎯',
    links: [
      { label: 'Google Maps (“near me”)', url: 'https://www.google.com/maps' },
      { label: 'JustDial', url: 'https://www.justdial.com' },
      { label: 'Practo (clinics)', url: 'https://www.practo.com' },
      { label: 'Meesho sellers', url: 'https://supplier.meesho.com' },
    ],
  },
  {
    title: 'Free shuruaat',
    emoji: '🧰',
    links: [
      { label: 'Google Business Profile', url: 'https://www.google.com/business/' },
      { label: 'WhatsApp Business app', url: 'https://business.whatsapp.com' },
      { label: 'Canva', url: 'https://www.canva.com' },
      { label: 'remove.bg', url: 'https://www.remove.bg' },
    ],
  },
  {
    title: 'Payment lo',
    emoji: '💳',
    links: [
      { label: 'Google Pay for Business', url: 'https://pay.google.com/intl/en_in/about/business/' },
      { label: 'PhonePe Business', url: 'https://www.phonepe.com/business-solutions/' },
      { label: 'Razorpay Payment Links', url: 'https://razorpay.com/payment-links/' },
    ],
  },
  {
    title: 'Seekho',
    emoji: '🎓',
    links: [
      { label: 'Episode 5: Shovel becho', url: '/ai-se-paise/shovel', internal: true },
      { label: 'Episode 2: AI se Paise', url: '/ai-se-paise', internal: true },
      { label: 'Claude se video editing (guide)', url: '/resources/claude-video-studio', internal: true },
      { label: 'AI Simplified — YouTube', url: 'https://www.youtube.com/@AI_Simplified67' },
    ],
  },
];

export const dukaanVideos: Video[] = [
  { id: 'IK_1LlZ5gzs', title: '500 meter mein paisa — comment “DUKAAN”', tag: 'Ye wala reel', short: true },
  { id: 'WYRp8Os-z6E', title: 'Sona mat khodo. Shovel becho.', tag: 'Episode 5', short: true },
  { id: 'T6ENwla42D4', title: 'AI se paise kaise kamaye', tag: 'AI se Paise', short: true },
];
