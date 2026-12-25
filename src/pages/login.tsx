import { useState, FormEvent, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import { signIn, signUp, useSession } from '@/lib/auth/auth-client';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, ChevronLeft } from 'lucide-react';
import { login } from 'virtual:content';
import FloatingShapes3D from '@/components/three-d/FloatingShapes3D';
import SpinShape3D from '@/components/three-d/SpinShape3D';
import Wireframe3D from '@/components/three-d/Wireframe3D';

function isInIframe(): boolean {
  try { return window.self !== window.top; } catch { return true; }
}

type Mode = 'login' | 'signup';

export default function LoginPage() {
  const navigate = useNavigate();
  const { session, isPending } = useSession();
  const [mode, setMode] = useState<Mode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!isPending && session?.session) navigate('/');
  }, [session, isPending, navigate]);

  // Animated particle network background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animId: number;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    type Particle = { x: number; y: number; vx: number; vy: number; r: number; alpha: number };
    const particles: Particle[] = Array.from({ length: 55 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.4 + 0.4,
      alpha: Math.random() * 0.45 + 0.08,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(271,91%,65%,${p.alpha})`;
        ctx.fill();
      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `hsla(271,91%,65%,${0.07 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);

  const handleGoogleSignIn = async () => {
    if (isInIframe()) { window.open(window.location.href, '_blank'); return; }
    setGoogleLoading(true);
    setError('');
    try {
      const res = await signIn.social({ provider: 'google', callbackURL: '/' });
      if (res?.error) {
        setError(res.error.message ?? 'Google sign-in failed. Check server/.env (DB + Google secrets).');
        setGoogleLoading(false);
      }
      // On success Better Auth redirects the window to Google — leave spinner on.
    } catch {
      setError('Google sign-in failed. Is the API up? Check DB_* and GOOGLE_* in .env, then restart npm run dev.');
      setGoogleLoading(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(''); setSuccess(''); setLoading(true);
    try {
      if (mode === 'login') {
        const res = await signIn.email({ email, password, callbackURL: '/' });
        if (res.error) setError(res.error.message ?? 'Invalid email or password.');
        else navigate('/');
      } else {
        const res = await signUp.email({ email, password, name, callbackURL: '/' });
        if (res.error) setError(res.error.message ?? 'Could not create account.');
        else { setSuccess('Account created! Signing you in…'); navigate('/'); }
      }
    } catch { setError('Something went wrong. Please try again.'); }
    finally { setLoading(false); }
  };

  const inputCls = [
    'w-full py-3 rounded-xl text-sm text-white placeholder-white/30 outline-none',
    'transition-all duration-200 bg-[hsl(var(--login-input-bg))]',
    'border border-white/[0.08]',
    'focus:border-primary/50 focus:ring-2 focus:ring-primary/10',
  ].join(' ');

  return (
    <>
      <Helmet>
        <title>{mode === 'login' ? 'Sign In' : 'Create Account'} — AI Simplified</title>
        <meta name="description" content="Sign in to AI Simplified to access your learning dashboard and personalized AI content." />
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Particle canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
        <FloatingShapes3D className="absolute inset-0 w-full h-full" />
        <SpinShape3D shape="icosa" color="168, 85, 247" accent="34, 211, 238" className="hidden xl:block absolute left-[5%] top-1/2 -translate-y-1/2 w-80 h-80 z-10" />
        <div aria-hidden="true" className="hidden xl:block absolute right-[5%] top-1/2 -translate-y-1/2 w-80 h-80 pointer-events-none opacity-70">
          <Wireframe3D shape="knot" color="34, 211, 238" accent="236, 72, 153" className="w-full h-full" />
        </div>

        {/* Ambient glows */}
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] rounded-full blur-[140px] pointer-events-none bg-primary/[0.07]" />
        <div className="absolute bottom-0 right-1/3 w-[400px] h-[400px] rounded-full blur-[120px] pointer-events-none bg-accent/[0.05]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[180px] pointer-events-none bg-primary/[0.04]" />

        {/* Back link */}
        <Link
          to="/"
          className="absolute top-6 left-6 z-20 flex items-center gap-1.5 text-white/40 hover:text-white/80 transition-colors text-sm group"
        >
          <ChevronLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
          <span>{login.backLabel}</span>
        </Link>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: 'easeOut' as const }}
          className="relative z-10 w-full max-w-[420px] mx-4 my-8"
        >
          {/* Neon border shell */}
          <div className="rounded-2xl p-px bg-gradient-to-br from-primary/50 via-accent/20 to-primary/5">
            <div className="rounded-2xl p-8 backdrop-blur-2xl bg-[hsl(var(--login-card-bg)/0.96)]">

              {/* ── Brand ── */}
              <div className="flex flex-col items-center text-center mb-8">
                {/* Logo mark */}
                <div className="relative mb-5">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-primary/15 border border-primary/25 shadow-[0_0_32px_hsl(var(--primary)/0.2)]">
                    {/* AI brain icon */}
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="text-primary">
                      <circle cx="16" cy="16" r="6" stroke="currentColor" strokeWidth="1.5" fill="none" />
                      <circle cx="16" cy="16" r="2.5" fill="currentColor" opacity="0.8" />
                      <line x1="16" y1="4" x2="16" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      <line x1="16" y1="22" x2="16" y2="28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      <line x1="4" y1="16" x2="10" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      <line x1="22" y1="16" x2="28" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      <line x1="7.76" y1="7.76" x2="11.99" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      <line x1="20" y1="20" x2="24.24" y2="24.24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      <line x1="24.24" y1="7.76" x2="20" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      <line x1="11.99" y1="20" x2="7.76" y2="24.24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </div>
                  {/* Accent dot */}
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-accent flex items-center justify-center shadow-[0_0_8px_hsl(var(--accent)/0.6)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-black" />
                  </span>
                </div>
                <h1 className="text-2xl font-bold text-white tracking-tight">{login.brand}</h1>
                <p className="text-muted-foreground text-sm mt-1.5">
                  {mode === 'login' ? login.loginWelcome : login.signupWelcome}
                </p>
              </div>

              {/* ── Google Sign-In (primary CTA) ── */}
              <motion.button
                onClick={handleGoogleSignIn}
                disabled={googleLoading}
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                className="w-full flex items-center justify-center gap-3 py-3.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed mb-5 relative overflow-hidden group"
                style={{ background: 'linear-gradient(135deg, hsl(var(--primary)/0.25), hsl(var(--accent)/0.15))', border: '1px solid hsl(var(--primary)/0.35)', boxShadow: '0 0 24px hsl(var(--primary)/0.15)' }}
              >
                {/* Shimmer on hover */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />
                {googleLoading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    {login.googleCta}
                  </>
                )}
              </motion.button>

              {/* ── Divider ── */}
              <div className="flex items-center gap-3 mb-5">
                <div className="flex-1 h-px bg-white/[0.07]" />
                <span className="text-xs text-white/25 tracking-wide">{login.dividerText}</span>
                <div className="flex-1 h-px bg-white/[0.07]" />
              </div>

              {/* ── Mode toggle ── */}
              <div className="flex rounded-xl p-1 mb-5 bg-[hsl(var(--login-input-bg))]">
                {(['login', 'signup'] as Mode[]).map((m) => (
                  <button
                    key={m}
                    onClick={() => { setMode(m); setError(''); setSuccess(''); }}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      mode === m
                        ? 'bg-primary/20 text-white shadow-[0_0_10px_hsl(var(--primary)/0.15)]'
                        : 'text-white/35 hover:text-white/60'
                    }`}
                  >
                    {m === 'login' ? login.loginTab : login.signupTab}
                  </button>
                ))}
              </div>

              {/* ── Form ── */}
              <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
                <AnimatePresence>
                  {mode === 'signup' && (
                    <motion.div
                      key="name"
                      initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="relative">
                        <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25 pointer-events-none" />
                        <input
                          type="text"
                          placeholder={login.namePlaceholder}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required={mode === 'signup'}
                          className={`${inputCls} pl-10 pr-4`}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="relative">
                  <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25 pointer-events-none" />
                  <input
                    type="email"
                    placeholder={login.emailPlaceholder}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className={`${inputCls} pl-10 pr-4`}
                  />
                </div>

                <div className="relative">
                  <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder={login.passwordPlaceholder}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className={`${inputCls} pl-10 pr-11`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/60 transition-colors"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>

                {/* Error / Success feedback */}
                <AnimatePresence>
                  {error && (
                    <motion.p
                      key="err"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-xs px-3 py-2.5 rounded-lg bg-destructive/10 text-destructive border border-destructive/20"
                    >
                      {error}
                    </motion.p>
                  )}
                  {success && (
                    <motion.p
                      key="ok"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-xs px-3 py-2.5 rounded-lg bg-[hsl(var(--login-success-bg)/0.1)] text-[hsl(var(--login-success-text))] border border-[hsl(var(--login-success-bg)/0.2)]"
                    >
                      {success}
                    </motion.p>
                  )}
                </AnimatePresence>

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: loading ? 1 : 1.015 }}
                  whileTap={{ scale: loading ? 1 : 0.985 }}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-primary-foreground transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed mt-0.5 bg-primary hover:bg-primary/90 shadow-[0_0_20px_hsl(var(--primary)/0.25)] hover:shadow-[0_0_28px_hsl(var(--primary)/0.4)]"
                >
                  {loading ? (
                    <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  ) : (
                    <>
                      {mode === 'login' ? login.loginSubmit : login.signupSubmit}
                      <ArrowRight size={15} />
                    </>
                  )}
                </motion.button>
              </form>

              {/* Footer */}
              <p className="text-center text-xs text-white/20 mt-6 leading-relaxed">
                {login.footerText}{' '}
                <span className="text-white/35 hover:text-white/55 cursor-pointer transition-colors">{login.termsLabel}</span>
                {' '}&amp;{' '}
                <span className="text-white/35 hover:text-white/55 cursor-pointer transition-colors">{login.privacyLabel}</span>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
}
