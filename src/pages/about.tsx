import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { Youtube, Twitter, Linkedin, Instagram, ArrowRight, Sparkles, BookOpen, Heart, Play } from 'lucide-react';
import { Link } from 'react-router';
import { about } from 'virtual:content';
import { useJsonLdSiteUrl } from '@/lib/json-ld-site-url-context';
import { siteMeta, siteOgImageUrl } from '@/lib/site-meta';
import { useYouTubeChannel, formatSubscribers } from '@/lib/use-youtube-channel';
import FadeUp from '@/components/FadeUp';
import FloatingShapes3D from '@/components/three-d/FloatingShapes3D';
import OrbitChips3D from '@/components/three-d/OrbitChips3D';
import SpinShape3D from '@/components/three-d/SpinShape3D';
import TiltCard from '@/components/three-d/TiltCard';
import WaveGrid3D from '@/components/three-d/WaveGrid3D';

const orbitItems = [
  { label: 'ChatGPT', color: '--neon-cyan' },
  { label: 'Claude', color: '--neon-purple' },
  { label: 'Prompting', color: '--neon-pink' },
  { label: 'Midjourney', color: '--neon-blue' },
  { label: 'Automation', color: '--neon-cyan' },
  { label: 'AI Video', color: '--neon-pink' },
];

const socialIcons: Record<string, React.ElementType> = {
  'YouTube': Youtube,
  'Twitter / X': Twitter,
  'LinkedIn': Linkedin,
  'Instagram': Instagram,
};

const socialColors: Record<string, string> = {
  'YouTube': 'var(--neon-pink)',
  'Twitter / X': 'var(--neon-cyan)',
  'LinkedIn': 'var(--neon-blue)',
  'Instagram': 'var(--neon-purple)',
};

const missionIcons = [Sparkles, BookOpen, Heart];

export default function AboutPage() {
  const { channel } = useYouTubeChannel();
  const siteUrl = useJsonLdSiteUrl();
  const ogImage = siteOgImageUrl(siteUrl);

  return (
    <>
      <Helmet>
        <title>About Succhu — AI Simplified</title>
        <meta name="description" content="Meet Succhu, the creator of AI Simplified. Learn about the mission to make artificial intelligence accessible to everyone — no jargon, just clarity." />
        <meta property="og:title" content="About Succhu — AI Simplified" />
        <meta property="og:description" content="Meet Succhu, the creator of AI Simplified. Making AI accessible to everyone." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content={String(siteMeta.ogImageWidth)} />
        <meta property="og:image:height" content={String(siteMeta.ogImageHeight)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={ogImage} />
      </Helmet>

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/3 w-[500px] h-[400px] bg-[hsl(var(--neon-purple)/0.07)] rounded-full blur-3xl" />
          <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-[hsl(var(--neon-cyan)/0.05)] rounded-full blur-3xl" />
          <FloatingShapes3D className="absolute inset-0 w-full h-full" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              >
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[hsl(var(--neon-purple)/0.3)] bg-[hsl(var(--neon-purple)/0.08)] text-xs font-medium text-[hsl(var(--neon-purple))] mb-6">
                  <Sparkles size={12} />
                  {about.hero.eyebrow}
                </span>
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
                  {about.hero.heading1}{' '}
                  <span style={{
                    background: 'linear-gradient(135deg, hsl(var(--neon-purple)), hsl(var(--neon-cyan)))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}>
                    {about.hero.heading2}
                  </span>
                </h1>
                <p className="text-xl text-white/60 leading-relaxed mb-10 max-w-lg">
                  {about.hero.tagline}
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href={about.hero.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-white text-sm transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_hsl(var(--neon-purple)/0.4)]"
                    style={{ background: 'linear-gradient(135deg, hsl(var(--neon-purple)), hsl(var(--neon-blue)))' }}
                  >
                    <Youtube size={16} />
                    {about.hero.ctaYoutube}
                  </a>
                  <Link
                    to="/videos"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm border border-white/10 text-white/70 hover:text-white hover:border-white/30 transition-all duration-200"
                  >
                    <Play size={14} />
                    {about.hero.ctaVideos}
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
              className="relative flex justify-center lg:justify-end py-10"
            >
              <OrbitChips3D items={orbitItems} className="w-72 md:w-80">
              <TiltCard max={12} className="rounded-3xl">
              <div className="relative w-72 md:w-80">
                <div
                  className="absolute -inset-4 rounded-3xl blur-2xl opacity-40 pointer-events-none"
                  style={{ background: 'linear-gradient(135deg, hsl(var(--neon-purple)/0.5), hsl(var(--neon-cyan)/0.3))' }}
                />
                {/* Channel banner as background */}
                {channel?.banner && (
                  <div className="relative rounded-3xl overflow-hidden border border-[hsl(var(--neon-purple)/0.3)] shadow-2xl mb-4">
                    <img
                      src={channel.banner}
                      alt="AI Simplified channel banner"
                      className="w-full h-28 object-cover"
                      width={320}
                      height={112}
                      loading="eager"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                  </div>
                )}
                <div className="relative rounded-3xl overflow-hidden border border-[hsl(var(--neon-purple)/0.3)] shadow-2xl aspect-[3/4]">
                  {channel?.avatar ? (
                    <img
                      src={channel.avatar}
                      alt="Succhu — Creator of AI Simplified"
                      className="w-full h-full object-cover"
                      width={320}
                      height={427}
                      loading="eager"
                      fetchPriority="high"
                    />
                  ) : (
                    <img
                      src="/airo-assets/images/pages/about/creator-portrait"
                      alt="Succhu — Creator of AI Simplified"
                      className="w-full h-full object-cover"
                      width={320}
                      height={427}
                      loading="eager"
                      fetchPriority="high"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--surface-midnight))] via-transparent to-transparent pointer-events-none" />
                </div>
                <div className="absolute -bottom-4 -left-4 px-4 py-2.5 rounded-2xl border border-[hsl(var(--neon-cyan)/0.3)] bg-[hsl(var(--surface-card-dark))] backdrop-blur-sm shadow-xl">
                  <div className="text-xs text-white/40 mb-0.5">
                    {channel ? (channel.hiddenSubscriberCount ? 'Subscribers' : 'Subscribers') : 'Learners worldwide'}
                  </div>
                  <div className="text-xl font-bold" style={{ color: 'hsl(var(--neon-cyan))' }}>
                    {channel ? formatSubscribers(channel.subscriberCount, channel.hiddenSubscriberCount) : '10,000+'}
                  </div>
                </div>
              </div>
              </TiltCard>
              </OrbitChips3D>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-y border-white/5 bg-[hsl(var(--surface-card-dark)/0.5)]">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {([
              [about.stats.s1Number, about.stats.s1Label, 'var(--neon-purple)'],
              [about.stats.s2Number, about.stats.s2Label, 'var(--neon-cyan)'],
              [about.stats.s3Number, about.stats.s3Label, 'var(--neon-pink)'],
              [about.stats.s4Number, about.stats.s4Label, 'var(--neon-blue)'],
            ] as [string, string, string][]).map(([num, label, color]) => (
              <FadeUp key={label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-1" style={{ color: `hsl(${color})` }}>{num}</div>
                <div className="text-sm text-white/40">{label}</div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <FadeUp>
              <span className="inline-block text-xs font-medium text-[hsl(var(--neon-cyan))] tracking-wide mb-3">{about.story.eyebrow}</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                {about.story.heading}
              </h2>
              <SpinShape3D shape="icosa" color="168, 85, 247" accent="34, 211, 238" className="hidden lg:block w-full h-80 mt-6" />
            </FadeUp>
            <div className="space-y-6">
              <FadeUp delay={0.1}><p className="text-white/60 leading-relaxed text-lg">{about.story.p1}</p></FadeUp>
              <FadeUp delay={0.2}><p className="text-white/60 leading-relaxed text-lg">{about.story.p2}</p></FadeUp>
              <FadeUp delay={0.3}><p className="text-white/60 leading-relaxed text-lg">{about.story.p3}</p></FadeUp>
            </div>
          </div>
        </div>
      </section>

      {/* Mission cards */}
      <section className="py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp className="text-center mb-12">
            <span className="inline-block text-xs font-medium text-[hsl(var(--neon-purple))] tracking-wide mb-3">{about.mission.eyebrow}</span>
            <h2 className="text-4xl font-bold text-white">{about.mission.heading}</h2>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {about.mission.cards.map((card, i) => {
              const Icon = missionIcons[i];
              const colors = ['var(--neon-purple)', 'var(--neon-cyan)', 'var(--neon-pink)'];
              const c = colors[i];
              return (
                <FadeUp key={card.id} delay={i * 0.1} className="h-full">
                  <TiltCard className="h-full">
                  <div
                    className="p-7 rounded-2xl border h-full"
                    style={{ background: `hsl(${c}/0.05)`, borderColor: `hsl(${c}/0.2)` }}
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                      style={{ background: `hsl(${c}/0.15)` }}
                    >
                      <Icon size={22} style={{ color: `hsl(${c})` }} />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-3">{card.title}</h3>
                    <p className="text-sm text-white/50 leading-relaxed">{card.desc}</p>
                  </div>
                  </TiltCard>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* Social links */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp className="text-center mb-12">
            <span className="inline-block text-xs font-medium text-[hsl(var(--neon-cyan))] tracking-wide mb-3">{about.social.eyebrow}</span>
            <h2 className="text-4xl font-bold text-white mb-4">{about.social.heading}</h2>
            <p className="text-white/50 max-w-md mx-auto">{about.social.description}</p>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {about.social.links.map((link, i) => {
              const Icon = socialIcons[link.platform] ?? Youtube;
              const c = socialColors[link.platform] ?? 'var(--neon-purple)';
              return (
                <FadeUp key={link.id} delay={i * 0.08} className="h-full">
                  <TiltCard className="h-full">
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col h-full p-6 rounded-2xl border transition-all duration-300"
                    style={{ background: `hsl(${c}/0.05)`, borderColor: `hsl(${c}/0.15)` }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = `hsl(${c}/0.5)`;
                      (e.currentTarget as HTMLAnchorElement).style.boxShadow = `0 8px 32px hsl(${c}/0.15)`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = `hsl(${c}/0.15)`;
                      (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'none';
                    }}
                  >
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                      style={{ background: `hsl(${c}/0.15)` }}
                    >
                      <Icon size={20} style={{ color: `hsl(${c})` }} />
                    </div>
                    <div className="text-sm font-semibold text-white mb-1">{link.platform}</div>
                    <div className="text-xs mb-3" style={{ color: `hsl(${c})` }}>{link.handle}</div>
                    <p className="text-xs text-white/40 leading-relaxed flex-1">{link.desc}</p>
                    <div
                      className="mt-4 flex items-center gap-1 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      style={{ color: `hsl(${c})` }}
                    >
                      Follow <ArrowRight size={11} />
                    </div>
                  </a>
                  </TiltCard>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 border-t border-white/5 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[70%] pointer-events-none opacity-60">
          <WaveGrid3D color="168, 85, 247" accent="34, 211, 238" className="w-full h-full" />
        </div>
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <FadeUp>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {about.cta.heading1}{' '}
              <span style={{
                background: 'linear-gradient(135deg, hsl(var(--neon-purple)), hsl(var(--neon-cyan)))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                {about.cta.heading2}
              </span>
            </h2>
            <p className="text-white/50 mb-10 text-lg">{about.cta.description}</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                to="/videos"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white text-sm transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_hsl(var(--neon-purple)/0.4)]"
                style={{ background: 'linear-gradient(135deg, hsl(var(--neon-purple)), hsl(var(--neon-blue)))' }}
              >
                <Play size={16} />
                {about.cta.ctaVideos}
              </Link>
              <Link
                to="/#explore"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm border border-white/10 text-white/70 hover:text-white hover:border-white/30 transition-all duration-200"
              >
                {about.cta.ctaExplore}
                <ArrowRight size={14} />
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
