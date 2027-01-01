import { motion } from 'motion/react';
import { Youtube, Instagram } from 'lucide-react';
import { Link } from 'react-router';
import { episodes } from '@/lib/guides/ai-se-paise';
import { BUILD_GO_LIVE_PATH } from '@/lib/guides/build-with-ai';

const navLinks = [
  { label: 'Home', href: '/', route: true },
  { label: 'About', href: '/about', route: true },
  { label: 'Explore AI', href: '/explore', route: true },
  { label: 'Videos', href: '/videos', route: true },
  { label: 'Resources', href: '/resources', route: true },
  { label: 'Claude Video Guide', href: '/resources/claude-video-studio', route: true },
  { label: 'Build with AI · Go live', href: BUILD_GO_LIVE_PATH, route: true },
  ...episodes.map((e) => ({ label: `AI se Paise · ${e.episode.replace('Episode', 'Ep')}`, href: e.path, route: true })),
  { label: 'Courses', href: '/courses', route: true },
  { label: 'Contact', href: '/contact', route: true },
];

const socials = [
  { Icon: Youtube, label: 'YouTube', href: 'https://www.youtube.com/@AI_Simplified67', hoverClass: 'hover:text-red-500' },
  { Icon: Instagram, label: 'Instagram', href: 'https://instagram.com/aisimplifiedworld', hoverClass: 'hover:text-[hsl(var(--neon-pink))]' },
];

export default function Footer() {
  const handleNav = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[hsl(var(--surface-footer))] overflow-hidden">
      {/* Animated neon divider */}
      <div className="relative h-px w-full overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-[hsl(var(--neon-purple))] to-[hsl(var(--neon-cyan))]"
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-96 h-64 bg-[hsl(var(--neon-purple)/0.04)] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-48 bg-[hsl(var(--neon-cyan)/0.03)] rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <img
              src="/assets/uploads/airo-logo-shimmer-horizontal.svg"
              alt="AI Simplified"
              className="h-auto max-h-10 w-auto max-w-[160px] object-contain"
            />
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              Making AI Simple.<br />Making Possibilities Infinite.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={`p-2 rounded-lg bg-white/5 text-white/40 ${s.hoverClass} hover:bg-white/10 transition-all duration-200`}
                >
                  <s.Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white/80 mb-4 uppercase tracking-widest">Quick Links</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  {link.route ? (
                    <Link
                      to={link.href}
                      className="text-sm text-white/40 hover:text-[hsl(var(--neon-cyan))] transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <button
                      onClick={() => handleNav(link.href)}
                      className="text-sm text-white/40 hover:text-[hsl(var(--neon-cyan))] transition-colors duration-200"
                    >
                      {link.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white/80 mb-4 uppercase tracking-widest">Connect</h3>
            <div className="space-y-3">
              <a
                href="https://www.youtube.com/@AI_Simplified67"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-white/40 hover:text-red-400 transition-colors duration-200"
              >
                <Youtube size={16} />
                @AI_Simplified67
              </a>
              <p className="text-sm text-white/40">
                Collaborations & partnerships welcome.
              </p>
              <button
                onClick={() => handleNav('#contact')}
                className="text-sm text-[hsl(var(--neon-purple))] hover:text-[hsl(var(--neon-cyan))] transition-colors duration-200"
              >
                Get in touch →
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/25">
            © {new Date().getFullYear()} AI Simplified by Succhu. All rights reserved.
          </p>
          <p className="text-xs text-white/25">
            Making AI accessible for everyone.
          </p>
        </div>
      </div>
    </footer>
  );
}
