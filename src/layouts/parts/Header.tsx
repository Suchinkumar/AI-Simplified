import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, LogIn } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router';
import { useSession, signOut } from '@/lib/auth/auth-client';

function UserAvatar({ image, name, email }: { image?: string | null; name?: string | null; email?: string | null }) {
  const [failed, setFailed] = useState(false);
  const initial = (name ?? email ?? 'U')[0].toUpperCase();
  const showImage = Boolean(image) && !failed;

  if (showImage) {
    return (
      <img
        src={image!}
        alt={name ?? 'User'}
        // Google avatar CDNs often block hotlinks that send a Referer.
        referrerPolicy="no-referrer"
        className="w-7 h-7 rounded-full object-cover"
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[hsl(var(--neon-purple))] to-[hsl(var(--neon-cyan))] flex items-center justify-center text-xs font-bold text-white">
      {initial}
    </div>
  );
}

const navLinks = [
  { label: 'Home', href: '/', type: 'route' },
  { label: 'About', href: '/about', type: 'route' },
  { label: 'Videos', href: '/videos', type: 'route' },
  { label: 'Explore AI', href: '/explore', type: 'route' },
  { label: 'Resources', href: '/resources', type: 'route' },
  { label: 'Courses', href: '/courses', type: 'route' },
  { label: 'Contact', href: '/contact', type: 'route' },
];

function isActivePath(pathname: string, href: string) {
  return pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { session, isPending } = useSession();
  const navigate = useNavigate();
  const location = useLocation();
  const isActive = (href: string) => isActivePath(location.pathname, href);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setUserMenuOpen(false);
  }, [location.pathname]);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const user = session?.user;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-[hsl(var(--surface-midnight)/0.9)] backdrop-blur-xl border-b border-[hsl(var(--neon-purple)/0.15)] shadow-[0_4px_30px_hsl(var(--neon-purple)/0.08)]'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <img
            src="/assets/uploads/airo-logo-shimmer-horizontal.svg"
            alt="AI Simplified"
            className="h-auto max-h-9 md:max-h-11 w-auto max-w-[180px] object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 group ${
                isActive(link.href) ? 'text-white' : 'text-white/70 hover:text-white'
              }`}
            >
              {link.label}
              <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-px bg-gradient-to-r from-[hsl(var(--neon-purple))] to-[hsl(var(--neon-cyan))] transition-all duration-300 ease-out ${
                isActive(link.href) ? 'w-4/5' : 'w-0 group-hover:w-4/5'
              }`} />
            </Link>
          ))}
        </nav>

        {/* CTA + Auth + Mobile Toggle */}
        <div className="flex items-center gap-3">
          {!isPending && (
            user ? (
              <div className="relative hidden md:block">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-full bg-[hsl(var(--neon-purple)/0.15)] border border-[hsl(var(--neon-purple)/0.3)] hover:border-[hsl(var(--neon-purple)/0.6)] transition-all duration-200"
                >
                  <UserAvatar image={user.image} name={user.name} email={user.email} />
                  <span className="text-sm font-medium text-white/90 max-w-[100px] truncate">{user.name ?? user.email}</span>
                </button>
                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-48 rounded-xl bg-[hsl(var(--surface-card-dark))] border border-[hsl(var(--neon-purple)/0.2)] shadow-[0_8px_32px_hsl(var(--neon-purple)/0.15)] overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-[hsl(var(--neon-purple)/0.1)]">
                        <p className="text-xs text-white/50">Signed in as</p>
                        <p className="text-sm font-medium text-white truncate">{user.email}</p>
                      </div>
                      <button
                        onClick={handleSignOut}
                        className="w-full text-left px-4 py-3 text-sm text-white/70 hover:text-white hover:bg-[hsl(var(--neon-purple)/0.1)] transition-colors duration-200"
                      >
                        Sign out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden md:flex items-center gap-2 px-5 py-2 text-sm font-semibold rounded-full border border-[hsl(var(--neon-purple)/0.4)] text-white/80 hover:text-white hover:border-[hsl(var(--neon-purple)/0.8)] hover:bg-[hsl(var(--neon-purple)/0.1)] hover:shadow-[0_0_16px_hsl(var(--neon-purple)/0.3)] transition-all duration-300"
              >
                <LogIn size={15} />
                Sign In
              </Link>
            )
          )}

          <Link
            to="/explore"
            className="hidden md:block px-5 py-2 text-sm font-semibold rounded-full bg-gradient-to-r from-[hsl(var(--neon-purple))] to-[hsl(var(--neon-blue))] text-white hover:shadow-[0_0_20px_hsl(var(--neon-purple)/0.5)] transition-all duration-300 hover:scale-105"
          >
            Get Started
          </Link>

          <button
            className="lg:hidden p-2 text-white/70 hover:text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="lg:hidden mt-2 mx-4 rounded-2xl bg-[hsl(var(--surface-card-dark)/0.95)] backdrop-blur-xl border border-[hsl(var(--neon-purple)/0.2)] p-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className={`block w-full text-left px-4 py-3 text-sm font-medium hover:bg-[hsl(var(--neon-purple)/0.1)] rounded-xl transition-colors duration-200 ${
                  isActive(link.href) ? 'text-white' : 'text-white/70 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              {!isPending && !user && (
                <Link
                  to="/login"
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl border border-[hsl(var(--neon-purple)/0.4)] text-white/80 hover:text-white hover:bg-[hsl(var(--neon-purple)/0.1)] transition-all duration-200"
                >
                  <LogIn size={15} />
                  Sign In
                </Link>
              )}
              {!isPending && user && (
                <button
                  onClick={handleSignOut}
                  className="w-full px-5 py-3 text-sm font-semibold rounded-xl border border-[hsl(var(--neon-purple)/0.3)] text-white/70 hover:text-white transition-all duration-200"
                >
                  Sign out
                </button>
              )}
              <Link
                to="/explore"
                className="w-full text-center px-5 py-3 text-sm font-semibold rounded-xl bg-gradient-to-r from-[hsl(var(--neon-purple))] to-[hsl(var(--neon-blue))] text-white"
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
