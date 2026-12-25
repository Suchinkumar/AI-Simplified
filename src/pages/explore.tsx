import { useState } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bot, Terminal, Sparkles, Image, Zap, Briefcase,
  Workflow, Brain, PenLine, DollarSign, Settings, Video,
  Search, ArrowUpRight, TrendingUp, Mail, ChevronRight, X, Youtube,
} from 'lucide-react';
import { explore } from 'virtual:content';
import { useJsonLdSiteUrl } from '@/lib/json-ld-site-url-context';
import { siteMeta, siteOgImageUrl } from '@/lib/site-meta';
import FloatingShapes3D from '@/components/three-d/FloatingShapes3D';
import TiltCard from '@/components/three-d/TiltCard';
import WaveGrid3D from '@/components/three-d/WaveGrid3D';
import Wireframe3D from '@/components/three-d/Wireframe3D';

type Topic = (typeof explore.topics)[number];

// Map icon string → Lucide component
const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  bot: Bot,
  terminal: Terminal,
  sparkles: Sparkles,
  image: Image,
  zap: Zap,
  briefcase: Briefcase,
  workflow: Workflow,
  brain: Brain,
  pen: PenLine,
  dollar: DollarSign,
  settings: Settings,
  video: Video,
};

const LEVEL_COLORS: Record<string, string> = {
  Beginner: 'text-[hsl(var(--success))] bg-[hsl(var(--success)/0.12)] border-[hsl(var(--success)/0.25)]',
  Intermediate: 'text-[hsl(var(--warning))] bg-[hsl(var(--warning)/0.12)] border-[hsl(var(--warning)/0.25)]',
  Advanced: 'text-[hsl(var(--neon-pink))] bg-[hsl(var(--neon-pink)/0.12)] border-[hsl(var(--neon-pink)/0.25)]',
};

const TAG_COLORS: Record<string, string> = {
  'Most Popular': 'text-[hsl(var(--neon-purple))] bg-[hsl(var(--neon-purple)/0.15)] border-[hsl(var(--neon-purple)/0.3)]',
  'Trending': 'text-[hsl(var(--neon-cyan))] bg-[hsl(var(--neon-cyan)/0.12)] border-[hsl(var(--neon-cyan)/0.25)]',
  'New': 'text-[hsl(var(--neon-pink))] bg-[hsl(var(--neon-pink)/0.12)] border-[hsl(var(--neon-pink)/0.25)]',
};

export default function ExplorePage() {
  const siteUrl = useJsonLdSiteUrl();
  const ogImage = siteOgImageUrl(siteUrl);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);

  const isVisible = (category: string, title: string, description: string) => {
    const matchCat = activeCategory === 'all' || category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchSearch = !q || title.toLowerCase().includes(q) || description.toLowerCase().includes(q);
    return matchCat && matchSearch;
  };

  const visibleCount = explore.topics.filter(
    (t) => isVisible(t.category, t.title, t.description)
  ).length;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${siteUrl}/explore#webpage`,
    name: 'Explore AI Topics — AI Simplified',
    url: `${siteUrl}/explore`,
    description: explore.hero.description,
    isPartOf: { '@id': `${siteUrl}/#website` },
    about: { '@id': `${siteUrl}/#organization` },
  };

  return (
    <>
      <Helmet>
        <title>Explore AI Topics — AI Simplified</title>
        <meta name="description" content={explore.hero.description} />
        <meta property="og:title" content="Explore AI Topics — AI Simplified" />
        <meta property="og:description" content={explore.hero.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/explore`} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content={String(siteMeta.ogImageWidth)} />
        <meta property="og:image:height" content={String(siteMeta.ogImageHeight)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Explore AI Topics — AI Simplified" />
        <meta name="twitter:description" content={explore.hero.description} />
        <meta name="twitter:image" content={ogImage} />
        <script type="application/ld+json">{JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
      </Helmet>

      <main className="min-h-screen overflow-x-hidden">

        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section className="relative pt-32 pb-16 px-6">
          {/* Ambient glows */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-[hsl(var(--neon-purple)/0.07)] rounded-full blur-3xl" />
            <div className="absolute top-20 right-1/4 w-[400px] h-[300px] bg-[hsl(var(--neon-cyan)/0.05)] rounded-full blur-3xl" />
            <FloatingShapes3D className="absolute inset-0 w-full h-full" />
          </div>

          <div className="relative max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[hsl(var(--neon-purple)/0.3)] bg-[hsl(var(--neon-purple)/0.08)] text-[hsl(var(--neon-purple))] text-sm font-medium mb-6">
                <Sparkles size={14} />
                {explore.hero.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              <span className="text-white">{explore.hero.heading1} </span>
              <span style={{ background: 'var(--hero-gradient-text)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                {explore.hero.heading2}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-lg text-white/60 max-w-2xl mx-auto mb-10"
            >
              {explore.hero.description}
            </motion.p>

            {/* Search bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative max-w-xl mx-auto"
            >
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none" />
              <input
                type="text"
                placeholder="Search topics, tools, concepts…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-[hsl(var(--surface-card-dark))] border border-[hsl(var(--border))] text-white placeholder-white/30 focus:outline-none focus:border-[hsl(var(--neon-purple)/0.6)] focus:ring-1 focus:ring-[hsl(var(--neon-purple)/0.3)] transition-all duration-200 text-sm"
              />
            </motion.div>
          </div>
        </section>

        {/* ── Trending ─────────────────────────────────────────────────────── */}
        <section className="px-6 pb-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-5">
              <TrendingUp size={16} className="text-[hsl(var(--neon-cyan))]" />
              <span className="text-sm font-semibold text-[hsl(var(--neon-cyan))] uppercase tracking-widest">
                {explore.trending.eyebrow}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {explore.trending.items.map((item, i) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  onClick={() => setSearchQuery(item.label)}
                  className="px-4 py-2 rounded-full text-sm text-white/70 bg-[hsl(var(--surface-card-dark))] border border-[hsl(var(--border))] hover:border-[hsl(var(--neon-cyan)/0.5)] hover:text-[hsl(var(--neon-cyan))] hover:bg-[hsl(var(--neon-cyan)/0.06)] transition-all duration-200 cursor-pointer"
                >
                  {item.label}
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        {/* ── Category Filter ───────────────────────────────────────────────── */}
        <section className="px-6 pb-10">
          <div className="max-w-7xl mx-auto">
            <div
              role="group"
              aria-label="Filter by category"
              className="flex flex-wrap gap-2"
            >
              {explore.categories.map((cat) => (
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

        {/* ── Topic Cards ───────────────────────────────────────────────────── */}
        <section className="relative px-6 pb-24">
          <div aria-hidden="true" className="absolute -z-10 pointer-events-none right-[-6rem] top-10 w-72 h-72 md:w-96 md:h-96 opacity-40">
            <Wireframe3D shape="icosahedron" color="168, 85, 247" accent="34, 211, 238" className="w-full h-full" />
          </div>
          <div aria-hidden="true" className="absolute -z-10 pointer-events-none left-[-5rem] bottom-20 w-64 h-64 md:w-80 md:h-80 opacity-35">
            <Wireframe3D shape="torus" color="34, 211, 238" accent="236, 72, 153" speed={0.8} className="w-full h-full" />
          </div>
          <div className="max-w-7xl mx-auto">
            {visibleCount === 0 && (
              <div className="text-center py-24">
                <p className="text-white/40 text-lg">No topics match your search.</p>
                <button
                  onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
                  className="mt-4 text-sm text-[hsl(var(--neon-purple))] hover:underline"
                >
                  Clear filters
                </button>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {explore.topics.map((topic, i) => {
                const visible = isVisible(topic.category, topic.title, topic.description);
                const IconComp = ICON_MAP[topic.icon] ?? Sparkles;
                return (
                  <TiltCard key={topic.id} className={`h-full ${visible ? '' : 'hidden'}`}>
                  <motion.button
                    type="button"
                    onClick={() => setSelectedTopic(topic)}
                    initial={{ opacity: 0, y: 40, rotateX: 20 }}
                    whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.08 }}
                    style={{ transformPerspective: 900 }}
                    className="group relative flex flex-col h-full w-full text-left p-6 rounded-2xl bg-[hsl(var(--surface-card-dark))] border border-[hsl(var(--border))] hover:border-[hsl(var(--neon-purple)/0.5)] hover:shadow-[0_0_40px_hsl(var(--neon-purple)/0.15)] transition-[border-color,box-shadow] duration-300 cursor-pointer overflow-hidden"
                  >
                    {/* Hover glow */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-gradient-to-br from-[hsl(var(--neon-purple)/0.05)] to-transparent rounded-2xl" />

                    {/* Top row: icon + tag */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 rounded-xl bg-[hsl(var(--neon-purple)/0.12)] border border-[hsl(var(--neon-purple)/0.2)] text-[hsl(var(--neon-purple))] group-hover:bg-[hsl(var(--neon-purple)/0.2)] group-hover:rotate-[-8deg] group-hover:scale-110 transition-all duration-300">
                        <IconComp size={20} />
                      </div>
                      {topic.tag ? (
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${TAG_COLORS[topic.tag] ?? ''}`}>
                          {topic.tag}
                        </span>
                      ) : null}
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[hsl(var(--neon-purple))] transition-colors duration-200" style={{ fontFamily: 'var(--font-heading)' }}>
                      {topic.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-white/55 leading-relaxed flex-1 mb-5">
                      {topic.description}
                    </p>

                    {/* Footer: level + arrow */}
                    <div className="flex items-center justify-between">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${LEVEL_COLORS[topic.level] ?? ''}`}>
                        {topic.level}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-white/40 group-hover:text-[hsl(var(--neon-cyan))] transition-colors duration-200">
                        Learn more
                        <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                      </span>
                    </div>
                  </motion.button>
                  </TiltCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Newsletter ────────────────────────────────────────────────────── */}
        <section className="relative px-6 pb-24">
          <div aria-hidden="true" className="absolute -z-10 pointer-events-none inset-x-0 bottom-0 h-[80%] opacity-55">
            <WaveGrid3D color="168, 85, 247" accent="34, 211, 238" className="w-full h-full" />
          </div>
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative rounded-3xl border border-[hsl(var(--neon-purple)/0.25)] bg-[hsl(var(--surface-card-dark))] p-10 text-center overflow-hidden"
            >
              {/* Background glow */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-40 bg-[hsl(var(--neon-purple)/0.08)] rounded-full blur-3xl" />
              </div>

              <div className="relative">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[hsl(var(--neon-cyan)/0.3)] bg-[hsl(var(--neon-cyan)/0.08)] text-[hsl(var(--neon-cyan))] text-xs font-semibold uppercase tracking-widest mb-5">
                  <Mail size={12} />
                  {explore.newsletter.eyebrow}
                </span>

                <h2 className="text-3xl md:text-4xl font-bold text-white mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                  {explore.newsletter.heading}
                </h2>
                <p className="text-white/55 mb-8 max-w-md mx-auto">
                  {explore.newsletter.description}
                </p>

                {subscribed ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center justify-center gap-2 text-[hsl(var(--success))] font-semibold"
                  >
                    <Sparkles size={18} />
                    You're on the list! We'll notify you when new topics drop.
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                    <input
                      type="email"
                      required
                      placeholder={explore.newsletter.placeholder}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex-1 px-4 py-3 rounded-xl bg-[hsl(var(--surface-midnight))] border border-[hsl(var(--border))] text-white placeholder-white/30 focus:outline-none focus:border-[hsl(var(--neon-purple)/0.6)] focus:ring-1 focus:ring-[hsl(var(--neon-purple)/0.3)] transition-all duration-200 text-sm"
                    />
                    <button
                      type="submit"
                      className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[hsl(var(--neon-purple))] text-white font-semibold text-sm hover:opacity-90 hover:shadow-[0_0_24px_hsl(var(--neon-purple)/0.5)] transition-all duration-200 whitespace-nowrap"
                    >
                      {explore.newsletter.cta}
                      <ChevronRight size={16} />
                    </button>
                  </form>
                )}

                <p className="text-xs text-white/30 mt-4">{explore.newsletter.disclaimer}</p>
              </div>
            </motion.div>
          </div>
        </section>

      </main>

      <AnimatePresence>
        {selectedTopic && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={(e) => { if (e.target === e.currentTarget) setSelectedTopic(null); }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 24, stiffness: 300 }}
              className="relative w-full max-w-lg rounded-2xl border border-[hsl(var(--neon-purple)/0.3)] bg-[hsl(var(--surface-card-dark))] p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedTopic(null)}
                aria-label="Close"
                className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>

              {(() => {
                const IconComp = ICON_MAP[selectedTopic.icon] ?? Sparkles;
                return (
                  <div className="p-3 w-14 h-14 rounded-xl bg-[hsl(var(--neon-purple)/0.12)] border border-[hsl(var(--neon-purple)/0.2)] text-[hsl(var(--neon-purple))] flex items-center justify-center mb-5">
                    <IconComp size={24} />
                  </div>
                );
              })()}

              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${LEVEL_COLORS[selectedTopic.level] ?? ''}`}>
                  {selectedTopic.level}
                </span>
                {selectedTopic.tag ? (
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${TAG_COLORS[selectedTopic.tag] ?? ''}`}>
                    {selectedTopic.tag}
                  </span>
                ) : null}
              </div>

              <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                {selectedTopic.title}
              </h3>
              <p className="text-white/60 leading-relaxed mb-7">
                {selectedTopic.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={selectedTopic.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[hsl(var(--neon-pink))] text-white font-semibold text-sm hover:opacity-90 transition-opacity"
                >
                  <Youtube size={17} />
                  Watch on YouTube
                </a>
                <button
                  onClick={() => setSelectedTopic(null)}
                  className="px-6 py-3 rounded-xl border border-[hsl(var(--border))] text-white/70 font-semibold text-sm hover:text-white hover:border-[hsl(var(--neon-purple)/0.4)] transition-all"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
