import { useState } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import {
  Sparkles, Clock, BookOpen, Lock, ChevronRight,
  GraduationCap, Users, Zap, ShoppingCart,
} from 'lucide-react';
import { courses } from 'virtual:content';
import RazorpayModal from '@/components/RazorpayModal';
import { useJsonLdSiteUrl } from '@/lib/json-ld-site-url-context';
import { siteMeta, siteOgImageUrl } from '@/lib/site-meta';
import FloatingShapes3D from '@/components/three-d/FloatingShapes3D';
import Helix3D from '@/components/three-d/Helix3D';
import SpinShape3D from '@/components/three-d/SpinShape3D';
import TiltCard from '@/components/three-d/TiltCard';
import WaveGrid3D from '@/components/three-d/WaveGrid3D';

// Price labels shown on cards (matches server-side COURSE_PRICES)
const COURSE_PRICE_LABELS: Record<string, string> = {
  c1: '₹1,999',
  c2: '₹2,499',
  c3: '₹1,499',
  c4: '₹1,499',
  c5: '₹1,999',
  c6: '₹2,999',
};

const LEVEL_STYLES: Record<string, string> = {
  Beginner:     'text-[hsl(var(--success))] bg-[hsl(var(--success)/0.1)] border-[hsl(var(--success)/0.2)]',
  Intermediate: 'text-[hsl(var(--warning))] bg-[hsl(var(--warning)/0.1)] border-[hsl(var(--warning)/0.2)]',
  Advanced:     'text-[hsl(var(--neon-pink))] bg-[hsl(var(--neon-pink)/0.1)] border-[hsl(var(--neon-pink)/0.2)]',
};

const BADGE_STYLES: Record<string, string> = {
  'Most Requested': 'text-[hsl(var(--neon-purple))] bg-[hsl(var(--neon-purple)/0.12)] border-[hsl(var(--neon-purple)/0.3)]',
  Trending:         'text-[hsl(var(--neon-cyan))] bg-[hsl(var(--neon-cyan)/0.1)] border-[hsl(var(--neon-cyan)/0.25)]',
  New:              'text-[hsl(var(--neon-pink))] bg-[hsl(var(--neon-pink)/0.1)] border-[hsl(var(--neon-pink)/0.25)]',
};

const STAT_ICONS = [GraduationCap, Users, Zap];

export default function CoursesPage() {
  const siteUrl = useJsonLdSiteUrl();
  const ogImage = siteOgImageUrl(siteUrl);
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);
  const [modalCourse, setModalCourse] = useState<{ id: string; title: string; subtitle: string } | null>(null);

  const handleWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setJoined(true);
  };

  const openPayment = (id: string, title: string, subtitle: string) => {
    setModalCourse({ id, title, subtitle });
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${siteUrl}/courses#webpage`,
    name: 'AI Courses — AI Simplified',
    url: `${siteUrl}/courses`,
    description: courses.hero.description,
    isPartOf: { '@id': `${siteUrl}/#website` },
    about: { '@id': `${siteUrl}/#organization` },
  };

  return (
    <>
      <Helmet>
        <title>AI Courses — AI Simplified</title>
        <meta name="description" content={courses.hero.description} />
        <meta property="og:title" content="AI Courses — AI Simplified" />
        <meta property="og:description" content={courses.hero.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/courses`} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content={String(siteMeta.ogImageWidth)} />
        <meta property="og:image:height" content={String(siteMeta.ogImageHeight)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Courses — AI Simplified" />
        <meta name="twitter:description" content={courses.hero.description} />
        <meta name="twitter:image" content={ogImage} />
        <script type="application/ld+json">{JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
      </Helmet>

      <main className="min-h-screen overflow-x-hidden">

        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section className="relative pt-32 pb-20 px-6">
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-[hsl(var(--neon-purple)/0.07)] rounded-full blur-3xl" />
            <div className="absolute top-20 right-1/4 w-[400px] h-[300px] bg-[hsl(var(--neon-cyan)/0.05)] rounded-full blur-3xl" />
            <FloatingShapes3D className="absolute inset-0 w-full h-full" />
          </div>

          <div className="relative max-w-4xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[hsl(var(--neon-purple)/0.3)] bg-[hsl(var(--neon-purple)/0.08)] text-[hsl(var(--neon-purple))] text-sm font-medium mb-6">
                <GraduationCap size={14} />
                {courses.hero.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              <span className="text-white">{courses.hero.heading1} </span>
              <span style={{ background: 'var(--hero-gradient-text)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                {courses.hero.heading2}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-lg text-white/60 max-w-2xl mx-auto mb-12"
            >
              {courses.hero.description}
            </motion.p>

            {/* Stats strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="flex flex-wrap justify-center gap-6"
            >
              {courses.stats.map((stat, i) => {
                const Icon = STAT_ICONS[i] ?? Sparkles;
                return (
                  <div key={stat.id} className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-[hsl(var(--surface-card-dark)/0.8)] backdrop-blur-sm border border-[hsl(var(--border))] hover:border-[hsl(var(--neon-purple)/0.45)] hover:-translate-y-1 hover:shadow-[0_10px_30px_-10px_hsl(var(--neon-purple)/0.5)] transition-all duration-300">
                    <Icon size={18} className="text-[hsl(var(--neon-purple))]" />
                    <div className="text-left">
                      <div className="text-lg font-bold text-white" style={{ fontFamily: 'var(--font-heading)' }}>{stat.value}</div>
                      <div className="text-xs text-white/45">{stat.label}</div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* ── Course Grid ───────────────────────────────────────────────────── */}
        <section className="relative px-6 pb-24">
          <div aria-hidden="true" className="absolute -z-10 pointer-events-none left-[-3rem] top-1/3 w-40 h-[28rem] opacity-40 hidden md:block">
            <Helix3D color="168, 85, 247" accent="34, 211, 238" className="w-full h-full" />
          </div>
          <div aria-hidden="true" className="absolute -z-10 pointer-events-none right-[-3rem] bottom-10 w-40 h-[24rem] opacity-30 hidden md:block">
            <Helix3D color="236, 72, 153" accent="96, 165, 250" className="w-full h-full" />
          </div>
          <div className="max-w-7xl mx-auto">

            {/* Featured course — full width */}
            {courses.courses.map((course, i) => {
              if (!course.featured) return null;
              return (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="relative mb-6 rounded-3xl border border-[hsl(var(--neon-purple)/0.35)] bg-[hsl(var(--surface-card-dark))] overflow-hidden p-8 md:p-10"
                >
                  {/* Glow */}
                  <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-[hsl(var(--neon-purple)/0.07)] via-transparent to-[hsl(var(--neon-cyan)/0.04)]" />

                  <div className="relative flex flex-col md:flex-row md:items-center gap-8">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${LEVEL_STYLES[course.level] ?? ''}`}>
                          {course.level}
                        </span>
                        {course.badge ? (
                          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${BADGE_STYLES[course.badge] ?? ''}`}>
                            {course.badge}
                          </span>
                        ) : null}
                        <span className="px-2.5 py-1 rounded-full text-xs font-medium text-white/40 bg-white/5 border border-white/10 flex items-center gap-1">
                          <Lock size={10} /> Coming Soon
                        </span>
                      </div>

                      <h2 className="text-2xl md:text-3xl font-bold text-white mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
                        {course.title}
                      </h2>
                      <p className="text-[hsl(var(--neon-purple))] font-medium mb-3">{course.subtitle}</p>
                      <p className="text-white/55 leading-relaxed mb-5 max-w-xl">{course.description}</p>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {course.topics.map((topic) => (
                          <span key={topic} className="px-3 py-1 rounded-lg text-xs text-white/60 bg-white/5 border border-white/10">
                            {topic}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-5 text-sm text-white/45">
                        <span className="flex items-center gap-1.5"><BookOpen size={14} />{course.lessons} lessons</span>
                        <span className="flex items-center gap-1.5"><Clock size={14} />{course.duration}</span>
                      </div>
                    </div>

                    <SpinShape3D shape="cube" color="168, 85, 247" accent="34, 211, 238" className="hidden lg:block w-56 h-56 flex-shrink-0" />

                    {/* CTA */}
                    <div className="flex-shrink-0 flex flex-col items-start gap-3">
                      <button
                        onClick={() => openPayment(course.id, course.title, course.subtitle)}
                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[hsl(var(--neon-purple))] text-white font-semibold text-sm hover:opacity-90 hover:shadow-[0_0_28px_hsl(var(--neon-purple)/0.5)] transition-all duration-200 whitespace-nowrap"
                      >
                        <ShoppingCart size={16} />
                        Enroll Now
                      </button>
                      <span className="text-2xl font-bold text-white pl-1" style={{ fontFamily: 'var(--font-heading)' }}>
                        {COURSE_PRICE_LABELS[course.id] ?? ''}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Remaining courses grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {courses.courses.map((course, i) => {
                if (course.featured) return null;
                return (
                  <TiltCard key={course.id} className="h-full">
                  <motion.div
                    initial={{ opacity: 0, y: 40, rotateX: 20 }}
                    whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.08 }}
                    style={{ transformPerspective: 900 }}
                    className="group relative flex flex-col h-full p-6 rounded-2xl bg-[hsl(var(--surface-card-dark))] border border-[hsl(var(--border))] hover:border-[hsl(var(--neon-purple)/0.4)] hover:shadow-[0_0_40px_hsl(var(--neon-purple)/0.15)] transition-[border-color,box-shadow] duration-300 overflow-hidden"
                  >
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-gradient-to-br from-[hsl(var(--neon-purple)/0.04)] to-transparent rounded-2xl" />

                    <div className="relative flex flex-col flex-1">
                      {/* Badges */}
                      <div className="flex flex-wrap items-center gap-2 mb-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${LEVEL_STYLES[course.level] ?? ''}`}>
                          {course.level}
                        </span>
                        {course.badge ? (
                          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${BADGE_STYLES[course.badge] ?? ''}`}>
                            {course.badge}
                          </span>
                        ) : null}
                      </div>

                      <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[hsl(var(--neon-purple))] transition-colors duration-200" style={{ fontFamily: 'var(--font-heading)' }}>
                        {course.title}
                      </h3>
                      <p className="text-sm text-[hsl(var(--neon-cyan)/0.8)] mb-3">{course.subtitle}</p>
                      <p className="text-sm text-white/50 leading-relaxed flex-1 mb-5">{course.description}</p>

                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {course.topics.map((topic) => (
                          <span key={topic} className="px-2.5 py-0.5 rounded-lg text-xs text-white/50 bg-white/5 border border-white/10">
                            {topic}
                          </span>
                        ))}
                      </div>

                      {/* Footer */}
                      <div className="flex flex-col gap-3 pt-4 border-t border-[hsl(var(--border))]">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-xs text-white/40">
                            <span className="flex items-center gap-1"><BookOpen size={12} />{course.lessons} lessons</span>
                            <span className="flex items-center gap-1"><Clock size={12} />{course.duration}</span>
                          </div>
                          <span className="text-base font-bold text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                            {COURSE_PRICE_LABELS[course.id] ?? ''}
                          </span>
                        </div>
                        <button
                          onClick={() => openPayment(course.id, course.title, course.subtitle)}
                          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[hsl(var(--neon-purple)/0.12)] border border-[hsl(var(--neon-purple)/0.3)] text-[hsl(var(--neon-purple))] font-semibold text-xs hover:bg-[hsl(var(--neon-purple)/0.2)] hover:border-[hsl(var(--neon-purple)/0.5)] transition-all duration-200"
                        >
                          <ShoppingCart size={13} />
                          Enroll Now
                        </button>
                      </div>
                    </div>
                  </motion.div>
                  </TiltCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Waitlist ──────────────────────────────────────────────────────── */}
        <section id="waitlist" className="relative px-6 pb-24">
          <div aria-hidden="true" className="absolute -z-10 pointer-events-none inset-x-0 bottom-0 h-[80%] opacity-55">
            <WaveGrid3D color="168, 85, 247" accent="236, 72, 153" className="w-full h-full" />
          </div>
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative rounded-3xl border border-[hsl(var(--neon-purple)/0.3)] bg-[hsl(var(--surface-card-dark))] p-10 text-center overflow-hidden"
            >
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-40 bg-[hsl(var(--neon-purple)/0.08)] rounded-full blur-3xl" />
              </div>

              <div className="relative">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[hsl(var(--neon-purple)/0.3)] bg-[hsl(var(--neon-purple)/0.08)] text-[hsl(var(--neon-purple))] text-xs font-semibold uppercase tracking-widest mb-5">
                  <Sparkles size={12} />
                  {courses.waitlist.eyebrow}
                </span>

                <h2 className="text-3xl md:text-4xl font-bold text-white mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                  {courses.waitlist.heading}
                </h2>
                <p className="text-white/55 mb-8 max-w-md mx-auto">
                  {courses.waitlist.description}
                </p>

                {joined ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center justify-center gap-2 text-[hsl(var(--success))] font-semibold"
                  >
                    <Sparkles size={18} />
                    You're on the list! We'll reach out when courses launch.
                  </motion.div>
                ) : (
                  <form onSubmit={handleWaitlist} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                    <input
                      type="email"
                      required
                      placeholder={courses.waitlist.placeholder}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex-1 px-4 py-3 rounded-xl bg-[hsl(var(--surface-midnight))] border border-[hsl(var(--border))] text-white placeholder-white/30 focus:outline-none focus:border-[hsl(var(--neon-purple)/0.6)] focus:ring-1 focus:ring-[hsl(var(--neon-purple)/0.3)] transition-all duration-200 text-sm"
                    />
                    <button
                      type="submit"
                      className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[hsl(var(--neon-purple))] text-white font-semibold text-sm hover:opacity-90 hover:shadow-[0_0_24px_hsl(var(--neon-purple)/0.5)] transition-all duration-200 whitespace-nowrap"
                    >
                      {courses.waitlist.cta}
                      <ChevronRight size={16} />
                    </button>
                  </form>
                )}

                <p className="text-xs text-white/30 mt-4">{courses.waitlist.disclaimer}</p>
              </div>
            </motion.div>
          </div>
        </section>

      </main>

      {/* Razorpay Payment Modal */}
      {modalCourse && (
        <RazorpayModal
          courseId={modalCourse.id}
          courseTitle={modalCourse.title}
          courseSubtitle={modalCourse.subtitle}
          priceLabel={COURSE_PRICE_LABELS[modalCourse.id] ?? ''}
          onClose={() => setModalCourse(null)}
        />
      )}
    </>
  );
}
