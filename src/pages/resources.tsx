import { useState } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { Sparkles, ExternalLink, Wrench, CheckCircle } from 'lucide-react';
import { resources } from 'virtual:content';
import { useJsonLdSiteUrl } from '@/lib/json-ld-site-url-context';
import { siteMeta, siteOgImageUrl } from '@/lib/site-meta';

const BADGE_STYLES: Record<string, string> = {
  Essential: 'text-[hsl(var(--neon-purple))] bg-[hsl(var(--neon-purple)/0.12)] border-[hsl(var(--neon-purple)/0.3)]',
  'Top Pick': 'text-[hsl(var(--neon-cyan))] bg-[hsl(var(--neon-cyan)/0.1)] border-[hsl(var(--neon-cyan)/0.25)]',
  New: 'text-[hsl(var(--neon-pink))] bg-[hsl(var(--neon-pink)/0.1)] border-[hsl(var(--neon-pink)/0.25)]',
};

export default function ResourcesPage() {
  const siteUrl = useJsonLdSiteUrl();
  const ogImage = siteOgImageUrl(siteUrl);
  const [activeCategory, setActiveCategory] = useState('all');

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

      <main className="min-h-screen bg-[hsl(var(--surface-midnight))] overflow-x-hidden">

        {/* Hero */}
        <section className="relative pt-32 pb-16 px-6">
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-0 left-1/3 w-[500px] h-[350px] bg-[hsl(var(--neon-purple)/0.07)] rounded-full blur-3xl" />
            <div className="absolute top-24 right-1/4 w-[350px] h-[250px] bg-[hsl(var(--neon-cyan)/0.05)] rounded-full blur-3xl" />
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
                  <motion.a
                    key={resource.id}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: (i % 3) * 0.06 }}
                    whileHover={{ y: -3 }}
                    className={`group relative flex flex-col p-5 rounded-2xl bg-[hsl(var(--surface-card-dark))] border border-[hsl(var(--border))] hover:border-[hsl(var(--neon-purple)/0.45)] transition-all duration-300 overflow-hidden ${visible ? '' : 'hidden'}`}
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
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 pb-24">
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

                <a
                  href={resources.cta.buttonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[hsl(var(--neon-cyan))] text-[hsl(var(--surface-midnight))] font-semibold text-sm hover:opacity-90 hover:shadow-[0_0_24px_hsl(var(--neon-cyan)/0.4)] transition-all duration-200"
                >
                  {resources.cta.buttonLabel}
                  <ExternalLink size={15} />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

      </main>
    </>
  );
}
