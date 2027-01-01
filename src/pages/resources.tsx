import { useState, type FormEvent } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ExternalLink, Wrench, CheckCircle, Send, X, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { resources } from 'virtual:content';
import FeaturedGuideCard from '@/components/guides/FeaturedGuideCard';
import AiSePaiseCard from '@/components/guides/AiSePaiseCard';
import BuildWithAiCard from '@/components/guides/BuildWithAiCard';
import { episodes } from '@/lib/guides/ai-se-paise';
import { fireBurst } from '@/components/three-d/ClickBurst3D';
import FloatingShapes3D from '@/components/three-d/FloatingShapes3D';
import TiltCard from '@/components/three-d/TiltCard';
import WaveGrid3D from '@/components/three-d/WaveGrid3D';
import { useJsonLdSiteUrl } from '@/lib/json-ld-site-url-context';
import { siteMeta, siteOgImageUrl } from '@/lib/site-meta';

type SuggestStatus = 'idle' | 'sending' | 'success' | 'error';

function SuggestResourceModal({ onClose }: { onClose: () => void }) {
  const [status, setStatus] = useState<SuggestStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  // Category options from content (skip the "all" filter entry).
  const categories = resources.categories.filter((c) => c.value !== 'all');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('_gotcha')) return;

    const toolName = String(data.get('toolName') ?? '').trim();
    const url = String(data.get('url') ?? '').trim();
    const category = String(data.get('category') ?? '');
    const note = String(data.get('note') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();

    if (!toolName) {
      setStatus('error');
      setErrorMsg('Please enter the tool or resource name.');
      return;
    }
    if (url && !/^https?:\/\/.+/i.test(url)) {
      setStatus('error');
      setErrorMsg('Link must start with http:// or https://');
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setStatus('sending');
    setErrorMsg('');
    try {
      const res = await fetch('/api/resources/suggest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ toolName, url, category, note, email }),
      });
      const json = (await res.json()) as { success: boolean; error?: string };
      if (json.success) {
        const r = form.getBoundingClientRect();
        fireBurst({ x: r.left + r.width / 2, y: Math.max(80, r.top + r.height / 3), big: true });
        setStatus('success');
        form.reset();
      } else {
        throw new Error(json.error || 'Could not send your suggestion.');
      }
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong.');
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 24, stiffness: 300 }}
          className="relative w-full max-w-lg rounded-2xl border border-[hsl(var(--neon-cyan)/0.25)] bg-[hsl(var(--surface-card-dark))] p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        >
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>

          {status === 'success' ? (
            <div className="text-center py-8">
              <div className="mx-auto w-16 h-16 rounded-full bg-[hsl(var(--success)/0.12)] border border-[hsl(var(--success)/0.3)] flex items-center justify-center mb-5">
                <CheckCircle2 size={30} className="text-[hsl(var(--success))]" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                Thanks for the suggestion!
              </h3>
              <p className="text-white/55 text-sm mb-6">
                I review every submission and add the best ones to the toolkit.
              </p>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-[hsl(var(--neon-cyan))] text-[hsl(var(--surface-midnight))] font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                Done
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles size={16} className="text-[hsl(var(--neon-cyan))]" />
                <span className="text-xs font-semibold uppercase tracking-widest text-[hsl(var(--neon-cyan))]">
                  Suggest a Resource
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-5" style={{ fontFamily: 'var(--font-heading)' }}>
                Know a tool that belongs here?
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Honeypot */}
                <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                <div>
                  <label className="block text-sm text-white/70 mb-1.5" htmlFor="sr-name">
                    Tool / resource name <span className="text-[hsl(var(--neon-pink))]">*</span>
                  </label>
                  <input
                    id="sr-name"
                    name="toolName"
                    required
                    maxLength={255}
                    placeholder="e.g. Claude, Midjourney…"
                    className="w-full px-4 py-3 rounded-xl bg-[hsl(var(--surface-midnight))] border border-[hsl(var(--border))] text-white placeholder-white/30 focus:outline-none focus:border-[hsl(var(--neon-cyan)/0.6)] focus:ring-1 focus:ring-[hsl(var(--neon-cyan)/0.3)] transition-all text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm text-white/70 mb-1.5" htmlFor="sr-url">Link</label>
                  <input
                    id="sr-url"
                    name="url"
                    type="url"
                    placeholder="https://…"
                    className="w-full px-4 py-3 rounded-xl bg-[hsl(var(--surface-midnight))] border border-[hsl(var(--border))] text-white placeholder-white/30 focus:outline-none focus:border-[hsl(var(--neon-cyan)/0.6)] focus:ring-1 focus:ring-[hsl(var(--neon-cyan)/0.3)] transition-all text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm text-white/70 mb-1.5" htmlFor="sr-category">Category</label>
                  <select
                    id="sr-category"
                    name="category"
                    defaultValue=""
                    className="w-full px-4 py-3 rounded-xl bg-[hsl(var(--surface-midnight))] border border-[hsl(var(--border))] text-white focus:outline-none focus:border-[hsl(var(--neon-cyan)/0.6)] focus:ring-1 focus:ring-[hsl(var(--neon-cyan)/0.3)] transition-all text-sm"
                  >
                    <option value="">Not sure / other</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.value}>{c.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-white/70 mb-1.5" htmlFor="sr-note">Why is it great?</label>
                  <textarea
                    id="sr-note"
                    name="note"
                    rows={3}
                    maxLength={2000}
                    placeholder="A sentence on what it does and why you love it…"
                    className="w-full px-4 py-3 rounded-xl bg-[hsl(var(--surface-midnight))] border border-[hsl(var(--border))] text-white placeholder-white/30 focus:outline-none focus:border-[hsl(var(--neon-cyan)/0.6)] focus:ring-1 focus:ring-[hsl(var(--neon-cyan)/0.3)] transition-all text-sm resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm text-white/70 mb-1.5" htmlFor="sr-email">Your email (optional)</label>
                  <input
                    id="sr-email"
                    name="email"
                    type="email"
                    placeholder="so I can say thanks"
                    className="w-full px-4 py-3 rounded-xl bg-[hsl(var(--surface-midnight))] border border-[hsl(var(--border))] text-white placeholder-white/30 focus:outline-none focus:border-[hsl(var(--neon-cyan)/0.6)] focus:ring-1 focus:ring-[hsl(var(--neon-cyan)/0.3)] transition-all text-sm"
                  />
                </div>

                {status === 'error' && (
                  <div className="flex items-start gap-2 text-sm text-[hsl(var(--neon-pink))] bg-[hsl(var(--neon-pink)/0.08)] border border-[hsl(var(--neon-pink)/0.2)] rounded-lg px-3 py-2.5">
                    <AlertCircle size={16} className="mt-0.5 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[hsl(var(--neon-cyan))] text-[hsl(var(--surface-midnight))] font-semibold text-sm hover:opacity-90 hover:shadow-[0_0_24px_hsl(var(--neon-cyan)/0.4)] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'sending' ? (
                    <><Loader2 size={16} className="animate-spin" /> Sending…</>
                  ) : (
                    <>Send Suggestion <Send size={15} /></>
                  )}
                </button>
              </form>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

const BADGE_STYLES: Record<string, string> = {
  Essential: 'text-[hsl(var(--neon-purple))] bg-[hsl(var(--neon-purple)/0.12)] border-[hsl(var(--neon-purple)/0.3)]',
  'Top Pick': 'text-[hsl(var(--neon-cyan))] bg-[hsl(var(--neon-cyan)/0.1)] border-[hsl(var(--neon-cyan)/0.25)]',
  New: 'text-[hsl(var(--neon-pink))] bg-[hsl(var(--neon-pink)/0.1)] border-[hsl(var(--neon-pink)/0.25)]',
};

export default function ResourcesPage() {
  const siteUrl = useJsonLdSiteUrl();
  const ogImage = siteOgImageUrl(siteUrl);
  const [activeCategory, setActiveCategory] = useState('all');
  const [suggestOpen, setSuggestOpen] = useState(false);

  const isVisible = (category: string) =>
    activeCategory === 'all' || category === activeCategory;

  const visibleCount = resources.resources.filter((r) => isVisible(r.category)).length;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${siteUrl}/resources#webpage`,
    name: 'AI Resources & Tools — AI Simplified',
    url: `${siteUrl}/resources`,
    description: resources.hero.description,
    isPartOf: { '@id': `${siteUrl}/#website` },
    about: { '@id': `${siteUrl}/#organization` },
  };

  return (
    <>
      <Helmet>
        <title>AI Resources & Tools — AI Simplified</title>
        <meta name="description" content={resources.hero.description} />
        <meta property="og:title" content="AI Resources & Tools — AI Simplified" />
        <meta property="og:description" content={resources.hero.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/resources`} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content={String(siteMeta.ogImageWidth)} />
        <meta property="og:image:height" content={String(siteMeta.ogImageHeight)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Resources & Tools — AI Simplified" />
        <meta name="twitter:description" content={resources.hero.description} />
        <meta name="twitter:image" content={ogImage} />
        <script type="application/ld+json">{JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
      </Helmet>

      <main className="min-h-screen overflow-x-hidden">

        {/* Hero */}
        <section className="relative pt-32 pb-16 px-6">
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-0 left-1/3 w-[500px] h-[350px] bg-[hsl(var(--neon-purple)/0.07)] rounded-full blur-3xl" />
            <div className="absolute top-24 right-1/4 w-[350px] h-[250px] bg-[hsl(var(--neon-cyan)/0.05)] rounded-full blur-3xl" />
            <FloatingShapes3D className="absolute inset-0 w-full h-full" />
          </div>

          <div className="relative max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[hsl(var(--neon-purple)/0.3)] bg-[hsl(var(--neon-purple)/0.08)] text-[hsl(var(--neon-purple))] text-sm font-medium mb-6">
                <Wrench size={14} />
                {resources.hero.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              <span className="text-white">{resources.hero.heading1} </span>
              <span style={{ background: 'var(--hero-gradient-text)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                {resources.hero.heading2}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-lg text-white/60 max-w-2xl mx-auto"
            >
              {resources.hero.description}
            </motion.p>
          </div>
        </section>

        {/* Guides */}
        <section aria-labelledby="guides-heading" className="px-6 pb-16">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-5">
              <h2 id="guides-heading" className="text-sm font-semibold uppercase tracking-[0.2em] text-white/45">Guides</h2>
            </div>
            <FeaturedGuideCard />
            <BuildWithAiCard className="mt-5" />
            {episodes.map((e) => (
              <AiSePaiseCard key={e.path} episode={e} className="mt-5" />
            ))}
          </div>
        </section>

        <section className="px-6 pb-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/45">Tools</h2>
          </div>
        </section>

        {/* Category Filter */}
        <section className="px-6 pb-10">
          <div className="max-w-7xl mx-auto">
            <div
              role="group"
              aria-label="Filter by category"
              className="flex flex-wrap gap-2"
            >
              {resources.categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.value)}
                  className={
                    `px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border ` +
                    (activeCategory === cat.value
                      ? 'bg-[hsl(var(--neon-purple))] text-white border-[hsl(var(--neon-purple))] shadow-[0_0_20px_hsl(var(--neon-purple)/0.35)]'
                      : 'bg-[hsl(var(--surface-card-dark))] text-white/60 border-[hsl(var(--border))] hover:border-[hsl(var(--neon-purple)/0.4)] hover:text-white')
                  }
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Resource Cards */}
        <section className="px-6 pb-24">
          <div className="max-w-7xl mx-auto">
            {visibleCount === 0 && (
              <div className="text-center py-24">
                <p className="text-white/40 text-lg">No resources in this category yet.</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {resources.resources.map((resource, i) => {
                const visible = isVisible(resource.category);
                return (
                  <TiltCard key={resource.id} className={`h-full ${visible ? '' : 'hidden'}`}>
                  <motion.a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 40, rotateX: 20 }}
                    whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.08 }}
                    style={{ transformPerspective: 900 }}
                    className="group relative flex flex-col h-full p-5 rounded-2xl bg-[hsl(var(--surface-card-dark))] border border-[hsl(var(--border))] hover:border-[hsl(var(--neon-purple)/0.45)] hover:shadow-[0_0_40px_hsl(var(--neon-purple)/0.15)] transition-[border-color,box-shadow] duration-300 overflow-hidden"
                  >
                    {/* Hover glow */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-gradient-to-br from-[hsl(var(--neon-purple)/0.04)] to-transparent rounded-2xl" />

                    {/* Top row */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        {resource.free && (
                          <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium text-[hsl(var(--success))] bg-[hsl(var(--success)/0.1)] border border-[hsl(var(--success)/0.2)]">
                            <CheckCircle size={10} />
                            Free
                          </span>
                        )}
                        {!resource.free && (
                          <span className="px-2 py-0.5 rounded-full text-xs font-medium text-white/40 bg-white/5 border border-white/10">
                            Paid
                          </span>
                        )}
                      </div>
                      {resource.badge ? (
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${BADGE_STYLES[resource.badge] ?? ''}`}>
                          {resource.badge}
                        </span>
                      ) : null}
                    </div>

                    {/* Name */}
                    <h3
                      className="text-base font-bold text-white mb-2 group-hover:text-[hsl(var(--neon-purple))] transition-colors duration-200"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {resource.name}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-white/50 leading-relaxed flex-1 mb-4">
                      {resource.description}
                    </p>

                    {/* Footer */}
                    <div className="flex items-center gap-1.5 text-xs text-white/35 group-hover:text-[hsl(var(--neon-cyan))] transition-colors duration-200">
                      <ExternalLink size={12} />
                      <span>{new URL(resource.url).hostname.replace('www.', '')}</span>
                    </div>
                  </motion.a>
                  </TiltCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative px-6 pb-24">
          <div aria-hidden="true" className="absolute -z-10 pointer-events-none inset-x-0 bottom-0 h-[85%] opacity-55">
            <WaveGrid3D color="34, 211, 238" accent="168, 85, 247" className="w-full h-full" />
          </div>
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative rounded-3xl border border-[hsl(var(--neon-cyan)/0.2)] bg-[hsl(var(--surface-card-dark))] p-10 text-center overflow-hidden"
            >
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-36 bg-[hsl(var(--neon-cyan)/0.06)] rounded-full blur-3xl" />
              </div>

              <div className="relative">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[hsl(var(--neon-cyan)/0.3)] bg-[hsl(var(--neon-cyan)/0.08)] text-[hsl(var(--neon-cyan))] text-xs font-semibold uppercase tracking-widest mb-5">
                  <Sparkles size={12} />
                  {resources.cta.eyebrow}
                </span>

                <h2
                  className="text-3xl font-bold text-white mb-3"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {resources.cta.heading}
                </h2>
                <p className="text-white/55 mb-8 max-w-md mx-auto">
                  {resources.cta.description}
                </p>

                <button
                  type="button"
                  onClick={() => setSuggestOpen(true)}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[hsl(var(--neon-cyan))] text-[hsl(var(--surface-midnight))] font-semibold text-sm hover:opacity-90 hover:shadow-[0_0_24px_hsl(var(--neon-cyan)/0.4)] transition-all duration-200"
                >
                  {resources.cta.buttonLabel}
                  <Send size={15} />
                </button>
              </div>
            </motion.div>
          </div>
        </section>

      </main>

      {suggestOpen && <SuggestResourceModal onClose={() => setSuggestOpen(false)} />}
    </>
  );
}
