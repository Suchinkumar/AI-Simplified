import { useState, type FormEvent } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion } from 'motion/react';
import { MessageSquare, Youtube, Instagram, Send, CheckCircle, Sparkles } from 'lucide-react';
import { contact } from 'virtual:content';
import { useJsonLdSiteUrl } from '@/lib/json-ld-site-url-context';
import { siteMeta, siteOgImageUrl } from '@/lib/site-meta';
import { fireBurst } from '@/components/three-d/ClickBurst3D';
import FloatingShapes3D from '@/components/three-d/FloatingShapes3D';
import SpinShape3D from '@/components/three-d/SpinShape3D';
import TiltCard from '@/components/three-d/TiltCard';
import Wireframe3D from '@/components/three-d/Wireframe3D';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

const PLATFORM_ICONS: Record<string, React.ReactNode> = {
  YouTube: <Youtube size={18} />,
  Instagram: <Instagram size={18} />,
};

export default function ContactPage() {
  const siteUrl = useJsonLdSiteUrl();
  const ogImage = siteOgImageUrl(siteUrl);
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  function isValidEmail(value: string): boolean {
    // Practical check: local@domain.tld (no spaces)
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    if (formData.get('_gotcha')) return;

    const name    = String(formData.get('name')    ?? '').trim();
    const email   = String(formData.get('email')   ?? '').trim();
    const topic   = String(formData.get('topic')   ?? '');
    const message = String(formData.get('message') ?? '').trim();

    if (!name) {
      setStatus('error');
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!email) {
      setStatus('error');
      setErrorMsg('Please enter your email address.');
      return;
    }
    if (!isValidEmail(email)) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!message) {
      setStatus('error');
      setErrorMsg('Please enter a message.');
      return;
    }

    setStatus('sending');
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversation: {
            messages_attributes: [{ body: message }],
            data: {
              __gd_contact_form_title: 'Contact — AI Simplified',
              'Topic': topic,
            },
          },
          user: { email, name },
        }),
      });

      const json = await res.json() as { success: boolean; error?: string };
      if (json.success) {
        const r = form.getBoundingClientRect();
        fireBurst({ x: r.left + r.width / 2, y: Math.min(window.innerHeight * 0.6, Math.max(80, r.top + r.height / 2)), big: true });
        setStatus('success');
        form.reset();
      } else {
        throw new Error(json.error || contact.form.errorFallback);
      }
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : contact.form.errorFallback);
    }
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${siteUrl}/contact#webpage`,
    name: 'Contact — AI Simplified',
    url: `${siteUrl}/contact`,
    description: contact.hero.description,
    isPartOf: { '@id': `${siteUrl}/#website` },
    about: { '@id': `${siteUrl}/#organization` },
  };

  return (
    <>
      <Helmet>
        <title>Contact — AI Simplified</title>
        <meta name="description" content={contact.hero.description} />
        <meta property="og:title" content="Contact — AI Simplified" />
        <meta property="og:description" content={contact.hero.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/contact`} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content={String(siteMeta.ogImageWidth)} />
        <meta property="og:image:height" content={String(siteMeta.ogImageHeight)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact — AI Simplified" />
        <meta name="twitter:description" content={contact.hero.description} />
        <meta name="twitter:image" content={ogImage} />
        <script type="application/ld+json">{JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
      </Helmet>

      <main className="min-h-screen overflow-x-hidden">

        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section className="relative pt-32 pb-16 px-6">
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-0 left-1/3 w-[500px] h-[350px] bg-[hsl(var(--neon-purple)/0.07)] rounded-full blur-3xl" />
            <div className="absolute top-20 right-1/4 w-[350px] h-[250px] bg-[hsl(var(--neon-cyan)/0.05)] rounded-full blur-3xl" />
            <FloatingShapes3D className="absolute inset-0 w-full h-full" />
          </div>

          <div className="relative max-w-4xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[hsl(var(--neon-purple)/0.3)] bg-[hsl(var(--neon-purple)/0.08)] text-[hsl(var(--neon-purple))] text-sm font-medium mb-6">
                <MessageSquare size={14} />
                {contact.hero.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              <span className="text-white">{contact.hero.heading1} </span>
              <span style={{ background: 'var(--hero-gradient-text)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                {contact.hero.heading2}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-lg text-white/60 max-w-2xl mx-auto"
            >
              {contact.hero.description}
            </motion.p>
          </div>
        </section>

        {/* ── Reason cards ─────────────────────────────────────────────────── */}
        <section className="px-6 pb-16">
          <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {contact.reasons.map((reason, i) => (
              <TiltCard key={reason.id} className="h-full">
              <motion.div
                initial={{ opacity: 0, y: 30, rotateY: -25 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
                style={{ transformPerspective: 900 }}
                className="h-full p-5 rounded-2xl bg-[hsl(var(--surface-card-dark))] border border-[hsl(var(--border))] hover:border-[hsl(var(--neon-purple)/0.35)] hover:shadow-[0_0_30px_hsl(var(--neon-purple)/0.15)] transition-[border-color,box-shadow] duration-200"
              >
                <h3 className="text-sm font-semibold text-white mb-1.5" style={{ fontFamily: 'var(--font-heading)' }}>
                  {reason.title}
                </h3>
                <p className="text-xs text-white/45 leading-relaxed">{reason.description}</p>
              </motion.div>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* ── Main content: form + sidebar ─────────────────────────────────── */}
        <section className="relative px-6 pb-24">
          <div aria-hidden="true" className="absolute -z-10 pointer-events-none left-[-6rem] top-1/4 w-72 h-72 md:w-96 md:h-96 opacity-35">
            <Wireframe3D shape="knot" color="168, 85, 247" accent="236, 72, 153" speed={0.8} className="w-full h-full" />
          </div>
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8">

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-3 relative rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-card-dark))] p-8 overflow-hidden"
            >
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-[hsl(var(--neon-purple)/0.04)] to-transparent" />

              <div className="relative">
                <h2 className="text-xl font-bold text-white mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
                  {contact.form.heading}
                </h2>
                <p className="text-sm text-white/45 mb-7">{contact.form.description}</p>

                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center gap-4 py-16 text-center"
                    role="status"
                  >
                    <div className="w-14 h-14 rounded-full bg-[hsl(var(--success)/0.15)] border border-[hsl(var(--success)/0.3)] flex items-center justify-center">
                      <CheckCircle size={28} className="text-[hsl(var(--success))]" />
                    </div>
                    <h3 className="text-lg font-bold text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                      {contact.form.successHeading}
                    </h3>
                    <p className="text-sm text-white/50 max-w-xs">{contact.form.successBody}</p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="mt-2 text-xs text-[hsl(var(--neon-purple))] hover:underline"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    {/* Honeypot */}
                    <input
                      type="text"
                      name="_gotcha"
                      tabIndex={-1}
                      autoComplete="off"
                      style={{ position: 'absolute', left: '-9999px' }}
                      aria-hidden="true"
                    />

                    {/* Name + Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="contact-name" className="text-xs font-medium text-white/60">Name</label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          placeholder={contact.form.namePlaceholder}
                          className="px-4 py-3 rounded-xl bg-[hsl(var(--surface-midnight))] border border-[hsl(var(--border))] text-white placeholder-white/25 text-sm focus:outline-none focus:border-[hsl(var(--neon-purple)/0.6)] focus:ring-1 focus:ring-[hsl(var(--neon-purple)/0.25)] transition-all duration-200"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="contact-email" className="text-xs font-medium text-white/60">Email</label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          placeholder={contact.form.emailPlaceholder}
                          className="px-4 py-3 rounded-xl bg-[hsl(var(--surface-midnight))] border border-[hsl(var(--border))] text-white placeholder-white/25 text-sm focus:outline-none focus:border-[hsl(var(--neon-purple)/0.6)] focus:ring-1 focus:ring-[hsl(var(--neon-purple)/0.25)] transition-all duration-200"
                        />
                      </div>
                    </div>

                    {/* Topic */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-topic" className="text-xs font-medium text-white/60">{contact.form.topicLabel}</label>
                      <select
                        id="contact-topic"
                        name="topic"
                        className="px-4 py-3 rounded-xl bg-[hsl(var(--surface-midnight))] border border-[hsl(var(--border))] text-white text-sm focus:outline-none focus:border-[hsl(var(--neon-purple)/0.6)] focus:ring-1 focus:ring-[hsl(var(--neon-purple)/0.25)] transition-all duration-200 appearance-none"
                      >
                        {contact.form.topics.map((t) => (
                          <option key={t.id} value={t.value}>{t.label}</option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-message" className="text-xs font-medium text-white/60">Message</label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        required
                        placeholder={contact.form.messagePlaceholder}
                        className="px-4 py-3 rounded-xl bg-[hsl(var(--surface-midnight))] border border-[hsl(var(--border))] text-white placeholder-white/25 text-sm focus:outline-none focus:border-[hsl(var(--neon-purple)/0.6)] focus:ring-1 focus:ring-[hsl(var(--neon-purple)/0.25)] transition-all duration-200 resize-none"
                      />
                    </div>

                    {status === 'error' && (
                      <p role="alert" className="text-sm text-[hsl(var(--destructive))] bg-[hsl(var(--destructive)/0.1)] border border-[hsl(var(--destructive)/0.2)] rounded-xl px-4 py-3">
                        {errorMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[hsl(var(--neon-purple))] text-white font-semibold text-sm hover:opacity-90 hover:shadow-[0_0_28px_hsl(var(--neon-purple)/0.5)] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                    >
                      {status === 'sending' ? (
                        <>{contact.form.sending}</>
                      ) : (
                        <><Send size={15} />{contact.form.cta}</>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Sidebar */}
            <div className="lg:col-span-2 flex flex-col gap-6">

              {/* Social links */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-card-dark))] p-6"
              >
                <h3 className="text-sm font-semibold text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
                  {contact.social.heading}
                </h3>
                <div className="flex flex-col gap-3">
                  {contact.social.links.map((link) => (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[hsl(var(--surface-midnight))] border border-[hsl(var(--border))] hover:border-[hsl(var(--neon-purple)/0.4)] hover:text-[hsl(var(--neon-purple))] text-white/60 transition-all duration-200 group"
                    >
                      <span className="text-[hsl(var(--neon-purple))]">{PLATFORM_ICONS[link.platform]}</span>
                      <div>
                        <div className="text-xs font-semibold text-white group-hover:text-[hsl(var(--neon-purple))] transition-colors">{link.platform}</div>
                        <div className="text-xs text-white/40">{link.handle}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </motion.div>

              {/* Playground */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.14 }}
                className="rounded-2xl border border-[hsl(var(--neon-purple)/0.25)] bg-[hsl(var(--surface-card-dark))] overflow-hidden"
              >
                <div className="px-6 pt-5">
                  <h3 className="text-sm font-semibold text-white" style={{ fontFamily: 'var(--font-heading)' }}>Play while you wait</h3>
                </div>
                <SpinShape3D shape="octa" color="236, 72, 153" accent="34, 211, 238" className="w-full h-56" />
              </motion.div>

              {/* Response time card */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.18 }}
                className="rounded-2xl border border-[hsl(var(--neon-cyan)/0.2)] bg-[hsl(var(--surface-card-dark))] p-6 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[hsl(var(--neon-cyan)/0.05)] rounded-full blur-2xl pointer-events-none" />
                <div className="relative">
                  <Sparkles size={20} className="text-[hsl(var(--neon-cyan))] mb-3" />
                  <h3 className="text-sm font-semibold text-white mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
                    Quick to respond
                  </h3>
                  <p className="text-xs text-white/45 leading-relaxed">
                    I personally read every message and aim to reply within 48 hours. For urgent brand enquiries, mention it in your message.
                  </p>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

      </main>
    </>
  );
}
