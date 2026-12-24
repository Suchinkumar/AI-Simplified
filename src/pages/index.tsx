import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { Helmet } from '@dr.pogodin/react-helmet';
import {
  Cpu, Zap, Brain, Sparkles, Layers, TrendingUp, GraduationCap,
  Copy, Check, Play, ChevronDown, Youtube, ArrowRight, BookOpen,
  MessageSquare, Wand2, BarChart3, Users, Lock
} from 'lucide-react';
import { home } from 'virtual:content';
import NeuralGlobe from '@/components/NeuralGlobe';
import ParticleField3D from '@/components/ParticleField3D';
import CursorSpotlight from '@/components/three-d/CursorSpotlight';
import Helix3D from '@/components/three-d/Helix3D';
import WaveGrid3D from '@/components/three-d/WaveGrid3D';
import Wireframe3D from '@/components/three-d/Wireframe3D';
import { useJsonLdSiteUrl } from '@/lib/json-ld-site-url-context';
import { siteMeta, siteOgImageUrl } from '@/lib/site-meta';
import { useYouTubeChannel, formatSubscribers } from '@/lib/use-youtube-channel';

function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 500, damping: 30 });
  const springY = useSpring(cursorY, { stiffness: 500, damping: 30 });
  const trailX = useSpring(cursorX, { stiffness: 100, damping: 20 });
  const trailY = useSpring(cursorY, { stiffness: 100, damping: 20 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [cursorX, cursorY]);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 rounded-full bg-[hsl(var(--neon-purple))] pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
        style={{ x: springX, y: springY }}
      />
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-[hsl(var(--neon-purple)/0.4)] pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2"
        style={{ x: trailX, y: trailY }}
      />
    </>
  );
}

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const nodesRef = useRef<Node[]>([]);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const count = 40;
    nodesRef.current = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
    }));

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    canvas.addEventListener('mousemove', onMouseMove);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const nodes = nodesRef.current;
      const mouse = mouseRef.current;

      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
        const dx = n.x - mouse.x;
        const dy = n.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          n.x += (dx / dist) * 0.8;
          n.y += (dy / dist) * 0.8;
        }
      });

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            const alpha = (1 - dist / 150) * 0.25;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `hsla(271, 91%, 65%, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      nodes.forEach((n) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = 'hsla(189, 100%, 50%, 0.6)';
        ctx.fill();
      });

      rafRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.6 }}
    />
  );
}

function TiltCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, gx: 50, gy: 50, active: false });

  const onPointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({ x: (py - 0.5) * 14, y: -(px - 0.5) * 14, gx: px * 100, gy: py * 100, active: true });
  }, []);

  const onPointerLeave = useCallback(() => setTilt({ x: 0, y: 0, gx: 50, gy: 50, active: false }), []);

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={{
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${tilt.active ? 1.025 : 1})`,
        transition: tilt.active ? 'transform 0.1s ease-out' : 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
        transformStyle: 'preserve-3d',
      }}
      className={`relative ${className}`}
    >
      {children}
      {/* Light glare that follows the cursor across the card surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.12), transparent 55%)`,
        }}
      />
    </div>
  );
}

function AIOrb() {
  return (
    <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-[26rem] md:h-[26rem] flex items-center justify-center">
      {/* Decorative orbit rings (CSS, cheap on all devices) */}
      {[1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-[hsl(var(--neon-purple)/0.15)]"
          style={{ width: `${55 + i * 22}%`, height: `${55 + i * 22}%` }}
          animate={{ rotate: 360 }}
          transition={{ duration: 18 + i * 6, repeat: Infinity, ease: 'linear' }}
        />
      ))}
      {/* Real 3D projected neural globe */}
      <NeuralGlobe className="absolute inset-0 w-full h-full" />
    </div>
  );
}

function FadeUp({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  // 3D flip-in: content swings up from a tilted plane as it enters the viewport.
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 22, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
      style={{ transformPerspective: 1000, transformOrigin: '50% 100%' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const samplePrompts = [
  { label: 'Write a blog post about...', response: "Sure! Here's a compelling blog post introduction:\n\n\"In a world where technology evolves faster than ever, understanding AI is no longer optional — it's essential. Whether you're a student, professional, or curious mind, AI tools can transform how you work, create, and think...\"\n\nWant me to continue with the full post? I can tailor it to any topic you choose." },
  { label: 'Summarize this article...', response: "Here's a concise summary:\n\n📌 Key Points:\n• The article explores how large language models process natural language\n• It highlights practical applications in business and education\n• The author argues that AI literacy is the most important skill of the decade\n\nMain takeaway: AI is a tool that amplifies human capability, not replaces it." },
  { label: 'Create a marketing email...', response: "Subject: 🚀 Your AI Journey Starts Here\n\nHi [Name],\n\nImagine having a brilliant assistant available 24/7 — one that writes, analyzes, and creates alongside you.\n\nThat's exactly what AI Simplified teaches you to do.\n\n✅ No tech background needed\n✅ Practical, real-world skills\n✅ Start learning in minutes\n\n[Start Learning Free →]\n\nBest,\nSucchu" },
  { label: 'Explain this concept simply...', response: "Great question! Let me break it down:\n\n🧠 Think of a neural network like your brain's learning process:\n\n1. You see something new (input)\n2. Your brain makes connections (hidden layers)\n3. You form an understanding (output)\n\nNeural networks do the same thing with data — they learn patterns by adjusting millions of tiny connections until they get really good at a task.\n\nSimple, right? That's the AI Simplified way! 🎯" },
];

function AIPlayground() {
  const [active, setActive] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(false);

  const selectPrompt = useCallback((idx: number) => {
    setActive(idx);
    setDisplayed('');
    setTyping(true);
    const text = samplePrompts[idx].response;
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        setTyping(false);
      }
    }, 12);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    selectPrompt(0);
  }, [selectPrompt]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 rounded-2xl overflow-hidden border border-[hsl(var(--neon-cyan)/0.2)] bg-[hsl(var(--surface-card-dark))]">
      <div className="lg:col-span-2 border-b lg:border-b-0 lg:border-r border-[hsl(var(--neon-cyan)/0.15)] p-4">
        <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/5">
          <div className="w-2 h-2 rounded-full bg-red-500" />
          <div className="w-2 h-2 rounded-full bg-yellow-500" />
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span className="ml-2 text-xs text-white/30 font-mono">prompts.ai</span>
        </div>
        <p className="text-xs text-[hsl(var(--neon-cyan)/0.7)] font-mono mb-3">// Select a prompt</p>
        {samplePrompts.map((p, i) => (
          <button
            key={i}
            onClick={() => selectPrompt(i)}
            className={`w-full text-left px-3 py-3 rounded-lg text-sm font-mono mb-1 transition-all duration-200 ${
              active === i
                ? 'bg-[hsl(var(--neon-cyan)/0.1)] text-[hsl(var(--neon-cyan))] border border-[hsl(var(--neon-cyan)/0.3)]'
                : 'text-white/50 hover:text-white/80 hover:bg-white/5'
            }`}
          >
            <span className="text-[hsl(var(--neon-purple)/0.7)]">&gt; </span>
            {p.label}
          </button>
        ))}
      </div>
      <div className="lg:col-span-3 p-4 min-h-64">
        <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/5">
          <div className="w-2 h-2 rounded-full bg-[hsl(var(--neon-cyan))] animate-pulse" />
          <span className="text-xs text-white/30 font-mono">ai-response.stream</span>
        </div>
        <pre className="text-sm text-white/80 font-mono whitespace-pre-wrap leading-relaxed">
          {displayed}
          {typing && <span className="inline-block w-2 h-4 bg-[hsl(var(--neon-cyan))] animate-pulse ml-0.5 align-middle" />}
        </pre>
      </div>
    </div>
  );
}

export default function HomePage() {
  const { channel } = useYouTubeChannel();
  const siteUrl = useJsonLdSiteUrl();
  const ogImage = siteOgImageUrl(siteUrl);
  const { scrollY } = useScroll();
  const heroOrbRotate = useTransform(scrollY, [0, 700], [0, 28]);
  const heroOrbScale = useTransform(scrollY, [0, 700], [1, 0.82]);
  const heroOrbY = useTransform(scrollY, [0, 700], [0, 120]);
  const heroTextY = useTransform(scrollY, [0, 700], [0, -80]);
  const heroTextOpacity = useTransform(scrollY, [0, 500], [1, 0.25]);
  const [featuredVideos, setFeaturedVideos] = useState<Array<{
    id: string;
    title: string;
    thumbnail: string;
    viewCount: string;
    duration: string;
  }>>([]);

  useEffect(() => {
    fetch('/api/youtube?type=videos')
      .then((r) => r.json() as Promise<{ videos: Array<{ id: string; title: string; thumbnail: string; viewCount: string; duration: string }> }>)
      .then((data) => {
        if (data.videos?.length) setFeaturedVideos(data.videos.slice(0, 3));
      })
      .catch(() => {/* silently fall back to static */});
  }, []);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = 'You are an expert AI educator. Explain [TOPIC] in simple terms that a complete beginner can understand. Use an analogy, give 3 key points, and end with one practical action they can take today.';
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for environments where Clipboard API is blocked (e.g. iframes)
      const el = document.createElement('textarea');
      el.value = text;
      el.style.position = 'fixed';
      el.style.left = '-9999px';
      el.style.top = '-9999px';
      document.body.appendChild(el);
      el.focus();
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const topicIcons = [Cpu, MessageSquare, Sparkles, Zap, TrendingUp, Brain];
  const topicColors = ['var(--neon-purple)', 'var(--neon-cyan)', 'var(--neon-pink)', 'var(--neon-blue)', 'var(--neon-purple)', 'var(--neon-cyan)'];

  const knowledgeIcons = [Layers, Wand2, BookOpen, Users];

  const staticVideos = [
    { slot: '/airo-assets/images/pages/home/video-thumb-1', title: home.videos.video1Title, views: home.videos.video1Views, id: '' },
    { slot: '/airo-assets/images/pages/home/video-thumb-2', title: home.videos.video2Title, views: home.videos.video2Views, id: '' },
    { slot: '/airo-assets/images/pages/home/video-thumb-3', title: home.videos.video3Title, views: home.videos.video3Views, id: '' },
  ];
  const videos = featuredVideos.length
    ? featuredVideos.map((v) => ({
        slot: v.thumbnail,
        title: v.title,
        views: parseInt(v.viewCount, 10).toLocaleString() + ' views',
        id: v.id,
      }))
    : staticVideos;

  return (
    <>
      <Helmet>
        <title>AI Simplified — {home.hero.headline1} {home.hero.headline2} {home.hero.headline3}</title>
        <meta name="description" content="AI Simplified by Succhu makes artificial intelligence simple, practical, and accessible for everyone. Learn AI tools, prompt engineering, and more." />
        <meta property="og:title" content="AI Simplified — Understand AI. Unlock Your Potential." />
        <meta property="og:description" content="Making AI Simple. Making Possibilities Infinite. Your complete AI learning experience." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content={String(siteMeta.ogImageWidth)} />
        <meta property="og:image:height" content={String(siteMeta.ogImageHeight)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={ogImage} />
      </Helmet>

      <div className="hidden md:block">
        <CustomCursor />
      </div>

      {/* Site-wide interactive 3D particle field (reacts to pointer + scroll) */}
      <ParticleField3D className="fixed inset-0 z-0 opacity-70" />
      <CursorSpotlight />

      {/* HERO */}
      <section id="home" className="relative z-10 min-h-screen flex items-center overflow-hidden">
        <NeuralBackground />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[hsl(var(--neon-purple)/0.12)] rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-[hsl(var(--neon-cyan)/0.08)] rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div className="space-y-8" style={{ y: heroTextY, opacity: heroTextOpacity }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[hsl(var(--neon-purple)/0.3)] bg-[hsl(var(--neon-purple)/0.08)] text-xs font-medium text-[hsl(var(--neon-purple))] mb-6">
                <Sparkles size={12} />
                {home.hero.badge}
              </span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
                <span
                  className="block"
                  style={{
                    background: 'var(--hero-gradient-text)',
                    backgroundSize: '200% auto',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    animation: 'gradientShift 4s ease infinite',
                  }}
                >
                  Understand AI.
                </span>
                <span className="block text-white">Unlock Your</span>
                <span
                  className="block"
                  style={{
                    background: 'linear-gradient(135deg, hsl(var(--neon-cyan)), hsl(var(--neon-purple)))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Potential.
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
              className="text-lg text-white/60 leading-relaxed max-w-lg"
            >
              {home.hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <button
                onClick={() => document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' })}
                className="group relative px-8 py-4 rounded-full font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_hsl(var(--neon-purple)/0.5)]"
                style={{ background: 'linear-gradient(135deg, hsl(var(--neon-purple)), hsl(var(--neon-blue)))' }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  {home.hero.ctaPrimary}
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              <a
                href="https://www.youtube.com/@AI_Simplified67"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white border border-[hsl(var(--neon-cyan)/0.4)] hover:border-[hsl(var(--neon-cyan))] hover:bg-[hsl(var(--neon-cyan)/0.08)] transition-all duration-300"
              >
                <Youtube size={18} className="text-red-400" />
                {home.hero.ctaSecondary}
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex gap-8 pt-4"
            >
              {([
                [home.hero.stat1Number, home.hero.stat1Label],
                [home.hero.stat2Number, home.hero.stat2Label],
                [home.hero.stat3Number, home.hero.stat3Label],
              ] as [string, string][]).map(([num, label]) => (
                <div key={label}>
                  <div className="text-2xl font-bold text-white">{num}</div>
                  <div className="text-xs text-white/40">{label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="flex justify-center lg:justify-end"
          >
            {/* Scroll-driven 3D: the globe tilts back and recedes as you scroll away */}
            <motion.div style={{ rotateX: heroOrbRotate, scale: heroOrbScale, y: heroOrbY, transformPerspective: 900 }}>
              <AIOrb />
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown size={16} />
        </motion.div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative z-10 py-32 overflow-hidden">
        <div aria-hidden="true" className="absolute -z-10 pointer-events-none right-[-7rem] top-8 w-[20rem] h-[20rem] md:w-[30rem] md:h-[30rem] opacity-60">
          <Wireframe3D shape="icosahedron" className="w-full h-full" />
        </div>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 right-0 w-96 h-96 bg-[hsl(var(--neon-cyan)/0.05)] rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeUp>
              <div className="grid grid-cols-1 gap-4">
                {[
                  { num: channel ? formatSubscribers(channel.subscriberCount, channel.hiddenSubscriberCount) : home.about.stat1Number, label: home.about.stat1Label, color: 'var(--neon-purple)', icon: Users },
                  { num: home.about.stat2Number, label: home.about.stat2Label, color: 'var(--neon-cyan)', icon: Brain },
                  { num: home.about.stat3Number, label: home.about.stat3Label, color: 'var(--neon-pink)', icon: Sparkles },
                  { num: home.about.stat4Number, label: home.about.stat4Label, color: 'var(--neon-blue)', icon: Zap },
                ].map((stat) => (
                  <TiltCard key={stat.label}>
                    <div
                      className="flex items-center gap-5 p-5 rounded-2xl border transition-all duration-300 hover:shadow-lg"
                      style={{
                        background: `hsl(${stat.color}/0.06)`,
                        borderColor: `hsl(${stat.color}/0.2)`,
                      }}
                    >
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: `hsl(${stat.color}/0.15)` }}
                      >
                        <stat.icon size={22} style={{ color: `hsl(${stat.color})` }} />
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-white">{stat.num}</div>
                        <div className="text-sm text-white/50">{stat.label}</div>
                      </div>
                    </div>
                  </TiltCard>
                ))}
              </div>
            </FadeUp>

            <FadeUp delay={0.15}>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  {channel?.avatar && (
                    <div className="relative flex-shrink-0">
                      <img
                        src={channel.avatar}
                        alt="Succhu"
                        className="w-16 h-16 rounded-full object-cover border-2 border-[hsl(var(--neon-purple)/0.5)] shadow-[0_0_20px_hsl(var(--neon-purple)/0.3)]"
                        width={64}
                        height={64}
                        loading="lazy"
                      />
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-red-500 flex items-center justify-center">
                        <Youtube size={10} className="text-white" />
                      </div>
                    </div>
                  )}
                  <div>
                    <span className="text-xs font-medium text-[hsl(var(--neon-cyan))] uppercase tracking-widest">{home.about.eyebrow}</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mt-2">
                      Hey, I'm{' '}
                      <span style={{ color: 'hsl(var(--neon-purple))' }}>Succhu</span> 👋
                    </h2>
                  </div>
                </div>
                <div className="p-6 rounded-2xl border border-[hsl(var(--neon-cyan)/0.2)] bg-[hsl(var(--neon-cyan)/0.04)]">
                  <p className="text-white/70 leading-relaxed mb-4">
                    {home.about.bio1}
                  </p>
                  <p className="text-white/70 leading-relaxed mb-4">
                    {home.about.bio2}
                  </p>
                  <p className="text-white/70 leading-relaxed">
                    {home.about.bio3}
                  </p>
                </div>
                <div className="flex gap-4">
                  <a
                    href="https://www.youtube.com/@AI_Simplified67"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-all duration-200 text-sm font-medium"
                  >
                    <Youtube size={16} />
                    {home.about.ctaYoutube}
                  </a>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* EXPLORE AI TOPICS */}
      <section id="explore" className="relative z-10 py-32 overflow-hidden">
        <div aria-hidden="true" className="absolute -z-10 pointer-events-none left-[-8rem] top-4 w-[18rem] h-[18rem] md:w-[28rem] md:h-[28rem] opacity-50">
          <Wireframe3D shape="torus" color="34, 211, 238" accent="168, 85, 247" className="w-full h-full" />
        </div>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/3 w-96 h-64 bg-[hsl(var(--neon-purple)/0.06)] rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp className="text-center mb-16">
            <span className="text-xs font-medium text-[hsl(var(--neon-purple))] uppercase tracking-widest">{home.explore.eyebrow}</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
              Explore{' '}
              <span style={{
                background: 'linear-gradient(135deg, hsl(var(--neon-purple)), hsl(var(--neon-cyan)))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                AI Topics
              </span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">
              From beginner fundamentals to advanced techniques — everything you need to thrive in the age of AI.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {home.explore.topics.map((topic, i) => (
              <FadeUp key={topic.id} delay={i * 0.08}>
                <TiltCard>
                  <div
                    className="group relative p-6 rounded-2xl border cursor-pointer overflow-hidden transition-all duration-300 hover:shadow-xl h-full"
                    style={{
                      background: `hsl(${topicColors[i]}/0.08)`,
                      borderColor: `hsl(${topicColors[i]}/0.2)`,
                    }}
                  >
                    <div
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                      style={{ boxShadow: `inset 0 0 0 1px hsl(${topicColors[i]}/0.5)` }}
                    />
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                      style={{ background: `hsl(${topicColors[i]}/0.15)` }}
                    >
                      {(() => { const Icon = topicIcons[i]; return <Icon size={22} style={{ color: `hsl(${topicColors[i]})` }} />; })()}
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">{topic.title}</h3>
                    <p className="text-sm text-white/50 leading-relaxed">{topic.desc}</p>
                    <div
                      className="mt-4 flex items-center gap-1 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      style={{ color: `hsl(${topicColors[i]})` }}
                    >
                      Explore <ArrowRight size={12} />
                    </div>
                  </div>
                </TiltCard>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* AI PLAYGROUND */}
      <section className="relative z-10 py-32 overflow-hidden">
        <div aria-hidden="true" className="absolute -z-10 pointer-events-none right-[-6rem] bottom-0 w-72 h-72 md:w-[26rem] md:h-[26rem] opacity-55">
          <Wireframe3D shape="knot" color="34, 211, 238" accent="236, 72, 153" className="w-full h-full" />
        </div>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 right-1/4 w-96 h-64 bg-[hsl(var(--neon-cyan)/0.05)] rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp className="text-center mb-12">
            <span className="text-xs font-medium text-[hsl(var(--neon-cyan))] uppercase tracking-widest">{home.playground.eyebrow}</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
              See AI{' '}
              <span style={{
                background: 'linear-gradient(135deg, hsl(var(--neon-cyan)), hsl(var(--neon-blue)))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                in Action
              </span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">
              Click a prompt to see how AI responds. This is just a taste of what you'll learn to do.
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <AIPlayground />
          </FadeUp>
        </div>
      </section>

      {/* PROMPT OF THE DAY */}
      <section className="relative z-10 py-20 overflow-hidden">
        <div aria-hidden="true" className="absolute -z-10 pointer-events-none left-[-4rem] top-1/2 -translate-y-1/2 w-52 h-52 md:w-72 md:h-72 opacity-50">
          <Wireframe3D shape="octahedron" color="236, 72, 153" accent="34, 211, 238" className="w-full h-full" />
        </div>
        <div aria-hidden="true" className="absolute -z-10 pointer-events-none right-[-4rem] top-1/2 -translate-y-1/2 w-52 h-52 md:w-72 md:h-72 opacity-50 hidden sm:block">
          <Wireframe3D shape="cube" color="96, 165, 250" accent="168, 85, 247" speed={0.8} className="w-full h-full" />
        </div>
        <div className="max-w-4xl mx-auto px-6">
          <FadeUp>
            <div className="relative p-8 rounded-3xl overflow-hidden" style={{
              background: 'hsl(var(--surface-card-dark))',
              boxShadow: '0 0 0 1px hsl(var(--neon-purple)/0.3), 0 0 40px hsl(var(--neon-purple)/0.1)',
            }}>
              <div className="absolute inset-0 rounded-3xl pointer-events-none overflow-hidden">
                <motion.div
                  className="absolute inset-0 rounded-3xl"
                  style={{
                    background: 'conic-gradient(from 0deg, transparent 0%, hsl(var(--neon-purple)) 20%, hsl(var(--neon-cyan)) 40%, transparent 60%)',
                    opacity: 0.15,
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                />
              </div>

              <div className="relative">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-xs font-medium text-[hsl(var(--neon-purple))] uppercase tracking-widest">{home.promptOfDay.eyebrow}</span>
                    <h3 className="text-xl font-bold text-white mt-1">{home.promptOfDay.heading}</h3>
                  </div>
                  <Sparkles size={24} className="text-[hsl(var(--neon-purple))]" />
                </div>

                <div className="p-5 rounded-xl bg-black/30 border border-white/5 mb-6">
                  <p className="text-white/80 font-mono text-sm leading-relaxed">
                    {home.promptOfDay.prompt}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    onClick={handleCopy}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                      copied
                        ? 'bg-green-500/20 border border-green-500/40 text-green-400 shadow-lg'
                        : 'bg-[hsl(var(--neon-purple)/0.15)] border border-[hsl(var(--neon-purple)/0.3)] text-[hsl(var(--neon-purple))] hover:bg-[hsl(var(--neon-purple)/0.25)]'
                    }`}
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? home.promptOfDay.ctaCopied : home.promptOfDay.ctaCopy}
                  </button>
                  <span className="text-sm text-white/30">{home.promptOfDay.ctaTry}</span>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* FEATURED VIDEOS */}
      <section id="videos" className="relative z-10 py-32 overflow-hidden">
        <div aria-hidden="true" className="absolute -z-10 pointer-events-none inset-x-0 bottom-0 h-[55%] opacity-70">
          <WaveGrid3D className="w-full h-full" />
        </div>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-0 w-80 h-80 bg-[hsl(var(--neon-pink)/0.04)] rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-medium text-[hsl(var(--neon-pink))] uppercase tracking-widest">YouTube</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
                Featured{' '}
                <span style={{
                  background: 'linear-gradient(135deg, hsl(var(--neon-pink)), hsl(var(--neon-purple)))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                  Videos
                </span>
              </h2>
            </div>
            <a
              href="https://www.youtube.com/@AI_Simplified67"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all duration-200 text-sm font-medium whitespace-nowrap"
            >
              <Youtube size={16} />
              {home.videos.ctaWatchAll}
            </a>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {videos.map((v, i) => (
              <FadeUp key={i} delay={i * 0.1}>
                <TiltCard>
                  <a
                    href={v.id ? `https://www.youtube.com/watch?v=${v.id}` : 'https://www.youtube.com/@AI_Simplified67'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block rounded-2xl overflow-hidden border border-white/5 hover:border-[hsl(var(--neon-purple)/0.4)] transition-all duration-300 hover:shadow-[0_8px_40px_hsl(var(--neon-purple)/0.15)] hover:-translate-y-1 bg-[hsl(var(--surface-card-dark))]"
                  >
                    <div className="relative aspect-video overflow-hidden">
                      <img
                        src={v.slot}
                        alt={v.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                        width={640}
                        height={360}
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300 pointer-events-none" />
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-[hsl(var(--neon-purple)/0.5)] group-hover:border-[hsl(var(--neon-purple)/0.5)] transition-all duration-300 group-hover:shadow-[0_0_20px_hsl(var(--neon-purple)/0.5)]">
                          <Play size={20} className="text-white ml-1" />
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="text-sm font-semibold text-white leading-snug mb-2 group-hover:text-[hsl(var(--neon-purple))] transition-colors duration-200">{v.title}</h3>
                      <p className="text-xs text-white/30">{v.views} · AI Simplified</p>
                    </div>
                  </a>
                </TiltCard>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* AI KNOWLEDGE CARDS */}
      <section className="relative z-10 py-32 overflow-hidden">
        <div aria-hidden="true" className="absolute -z-10 pointer-events-none left-0 md:left-4 inset-y-0 w-36 md:w-64 opacity-60">
          <Helix3D className="w-full h-full" />
        </div>
        <div aria-hidden="true" className="absolute -z-10 pointer-events-none right-0 md:right-4 inset-y-0 w-36 md:w-64 opacity-40 hidden lg:block">
          <Helix3D color="34, 211, 238" accent="96, 165, 250" className="w-full h-full" />
        </div>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 right-0 w-96 h-64 bg-[hsl(var(--neon-pink)/0.05)] rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp className="text-center mb-16">
            <span className="text-xs font-medium text-[hsl(var(--neon-pink))] uppercase tracking-widest">{home.knowledge.eyebrow}</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
              AI Concepts,{' '}
              <span style={{
                background: 'linear-gradient(135deg, hsl(var(--neon-pink)), hsl(var(--neon-purple)))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                Simplified
              </span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">Hover to reveal plain-language explanations of key AI concepts.</p>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {home.knowledge.cards.map((card, i) => (
              <FadeUp key={card.id} delay={i * 0.1}>
                <TiltCard className="h-full">
                  <div className="group relative p-6 rounded-2xl border border-[hsl(var(--neon-pink)/0.2)] bg-[hsl(var(--neon-pink)/0.04)] overflow-hidden cursor-pointer transition-all duration-300 hover:border-[hsl(var(--neon-pink)/0.5)] hover:shadow-[0_0_30px_hsl(var(--neon-pink)/0.1)] min-h-32 h-full">
                    <div className="transition-all duration-300 group-hover:opacity-0 group-hover:-translate-y-2">
                      <div className="w-10 h-10 rounded-xl bg-[hsl(var(--neon-pink)/0.15)] flex items-center justify-center mb-3">
                        {(() => { const Icon = knowledgeIcons[i]; return <Icon size={18} className="text-[hsl(var(--neon-pink))]" />; })()}
                      </div>
                      <h3 className="text-base font-semibold text-white">{card.title}</h3>
                      <p className="text-xs text-white/30 mt-1">Hover to learn →</p>
                    </div>
                    <div className="absolute inset-0 p-6 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <h3 className="text-sm font-semibold text-[hsl(var(--neon-pink))] mb-3">{card.title}</h3>
                      <p className="text-sm text-white/70 leading-relaxed">{card.explanation}</p>
                    </div>
                  </div>
                </TiltCard>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* CREATOR DASHBOARD PREVIEW */}
      <section id="courses" className="relative z-10 py-32 overflow-hidden">
        <div aria-hidden="true" className="absolute -z-10 pointer-events-none right-[-5rem] top-12 w-64 h-64 md:w-96 md:h-96 opacity-50">
          <Wireframe3D shape="cube" color="96, 165, 250" accent="34, 211, 238" className="w-full h-full" />
        </div>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[hsl(var(--neon-blue)/0.05)] rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp className="text-center mb-12">
            <span className="text-xs font-medium text-[hsl(var(--neon-blue))] uppercase tracking-widest">{home.courses.eyebrow}</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
              Your AI{' '}
              <span style={{
                background: 'linear-gradient(135deg, hsl(var(--neon-blue)), hsl(var(--neon-cyan)))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                Learning Hub
              </span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">A full learning dashboard with structured courses, progress tracking, and AI challenges. Coming soon.</p>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="relative rounded-3xl overflow-hidden border border-[hsl(var(--neon-blue)/0.2)]">
              <div className="grid grid-cols-1 lg:grid-cols-4 min-h-80 bg-[hsl(var(--surface-card-dark))]">
                <div className="lg:col-span-1 border-b lg:border-b-0 lg:border-r border-white/5 p-5">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-7 h-7 rounded-lg bg-[hsl(var(--neon-blue)/0.3)] flex items-center justify-center">
                      <GraduationCap size={14} className="text-[hsl(var(--neon-blue))]" />
                    </div>
                    <span className="text-sm font-semibold text-white">My Learning</span>
                  </div>
                  {['Dashboard', 'AI Fundamentals', 'Prompt Engineering', 'AI Tools', 'Generative AI'].map((item, idx) => (
                    <div
                      key={item}
                      className={`px-3 py-2 rounded-lg text-xs mb-1 ${idx === 0 ? 'bg-[hsl(var(--neon-blue)/0.15)] text-[hsl(var(--neon-blue))]' : 'text-white/30'}`}
                    >
                      {item}
                    </div>
                  ))}
                </div>
                <div className="lg:col-span-3 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h4 className="text-sm font-semibold text-white">Welcome back, Learner 👋</h4>
                      <p className="text-xs text-white/30 mt-0.5">Continue your AI journey</p>
                    </div>
                    <div className="text-xs text-[hsl(var(--neon-blue))] bg-[hsl(var(--neon-blue)/0.1)] px-3 py-1 rounded-full">3 lessons left</div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    {[
                      { title: 'AI Fundamentals', progress: 75, color: 'var(--neon-blue)' },
                      { title: 'Prompt Engineering', progress: 40, color: 'var(--neon-purple)' },
                    ].map((course) => (
                      <div key={course.title} className="p-4 rounded-xl bg-white/5 border border-white/5">
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-xs font-medium text-white/70">{course.title}</span>
                          <span className="text-xs" style={{ color: `hsl(${course.color})` }}>{course.progress}%</span>
                        </div>
                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${course.progress}%`, background: `hsl(${course.color})` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {['Intro to LLMs', 'Prompt Basics', 'AI Tools 101'].map((lesson) => (
                      <div key={lesson} className="p-3 rounded-xl bg-white/5 border border-white/5 text-center">
                        <BookOpen size={16} className="text-white/20 mx-auto mb-1" />
                        <p className="text-xs text-white/40">{lesson}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--surface-midnight)/0.95)] via-[hsl(var(--surface-midnight)/0.5)] to-transparent flex items-end justify-center pb-12 pointer-events-none">
                <div className="text-center pointer-events-auto">
                  <div className="flex items-center gap-2 justify-center mb-3">
                    <Lock size={14} className="text-[hsl(var(--neon-blue))]" />
                    <span className="text-sm font-medium text-white/60">{home.courses.dashboardLabel}</span>
                  </div>
                  <button
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="px-8 py-3 rounded-full font-semibold text-white text-sm transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_hsl(var(--neon-blue)/0.4)]"
                    style={{ background: 'linear-gradient(135deg, hsl(var(--neon-blue)), hsl(var(--neon-cyan)))' }}
                  >
                    {home.courses.ctaWaitlist}
                  </button>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* RESOURCES */}
      <section id="resources" className="relative z-10 py-20 overflow-hidden">
        <div aria-hidden="true" className="absolute -z-10 pointer-events-none left-[-5rem] top-1/2 -translate-y-1/2 w-64 h-64 md:w-80 md:h-80 opacity-45">
          <Wireframe3D shape="icosahedron" color="34, 211, 238" accent="236, 72, 153" speed={1.3} className="w-full h-full" />
        </div>
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp className="text-center mb-12">
            <span className="text-xs font-medium text-[hsl(var(--neon-cyan))] uppercase tracking-widest">Resources</span>
            <h2 className="text-4xl font-bold text-white mt-3 mb-4">
              AI Tools &{' '}
              <span style={{
                background: 'linear-gradient(135deg, hsl(var(--neon-cyan)), hsl(var(--neon-blue)))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                Resources
              </span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">{home.resources.description}</p>
          </FadeUp>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'ChatGPT', desc: 'Conversational AI', icon: MessageSquare, color: 'var(--neon-cyan)' },
              { name: 'Midjourney', desc: 'AI Image Generation', icon: Sparkles, color: 'var(--neon-purple)' },
              { name: 'Claude', desc: 'Advanced Reasoning', icon: Brain, color: 'var(--neon-pink)' },
              { name: 'Copilot', desc: 'AI Coding Assistant', icon: Cpu, color: 'var(--neon-blue)' },
            ].map((tool, i) => (
              <FadeUp key={tool.name} delay={i * 0.08}>
                <TiltCard>
                  <div
                    className="group p-5 rounded-2xl border text-center cursor-pointer transition-all duration-300 hover:shadow-lg"
                    style={{
                      background: `hsl(${tool.color}/0.05)`,
                      borderColor: `hsl(${tool.color}/0.2)`,
                    }}
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3"
                      style={{ background: `hsl(${tool.color}/0.15)` }}
                    >
                      <tool.icon size={20} style={{ color: `hsl(${tool.color})` }} />
                    </div>
                    <h3 className="text-sm font-semibold text-white mb-1">{tool.name}</h3>
                    <p className="text-xs text-white/40">{tool.desc}</p>
                  </div>
                </TiltCard>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative z-10 py-32 overflow-hidden">
        <div aria-hidden="true" className="absolute -z-10 pointer-events-none inset-x-0 bottom-0 h-[50%] opacity-60">
          <WaveGrid3D color="236, 72, 153" accent="168, 85, 247" className="w-full h-full" />
        </div>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[hsl(var(--neon-purple)/0.08)] rounded-full blur-3xl" />
        </div>
        <div className="max-w-3xl mx-auto px-6 text-center">
          <FadeUp>
            <span className="text-xs font-medium text-[hsl(var(--neon-purple))] uppercase tracking-widest">{home.contact.eyebrow}</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
              Let's Build the{' '}
              <span style={{
                background: 'linear-gradient(135deg, hsl(var(--neon-purple)), hsl(var(--neon-cyan)))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                AI Future
              </span>{' '}
              Together
            </h2>
            <p className="text-white/50 mb-10 max-w-lg mx-auto">
              {home.contact.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://www.youtube.com/@AI_Simplified67"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_hsl(var(--neon-purple)/0.4)]"
                style={{ background: 'linear-gradient(135deg, hsl(var(--neon-purple)), hsl(var(--neon-blue)))' }}
              >
                <Youtube size={18} />
                {home.contact.ctaYoutube}
              </a>
              <button
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-white border border-[hsl(var(--neon-cyan)/0.4)] hover:border-[hsl(var(--neon-cyan))] hover:bg-[hsl(var(--neon-cyan)/0.08)] transition-all duration-300"
              >
                <BarChart3 size={18} />
                {home.contact.ctaCollaborate}
              </button>
            </div>
          </FadeUp>
        </div>
      </section>

      <style>{`
        @keyframes gradientShift {
          0% { background-position: 0% center; }
          50% { background-position: 100% center; }
          100% { background-position: 0% center; }
        }
      `}</style>
    </>
  );
}
