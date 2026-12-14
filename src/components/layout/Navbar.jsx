import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Heart, Menu, X, Globe } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { useFavorites } from '../../context/FavoritesContext';

export default function Navbar() {
  const { lang, toggleLanguage, t } = useLanguage();
  const { favorites } = useFavorites();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  const isTransparent = isHome && !scrolled && !mobileOpen;

  const navItems = [
    { to: '/', label: t.nav.home },
    { to: '/about', label: t.nav.about },
    { to: '/properties', label: t.nav.properties },
    { to: '/projects', label: t.nav.projects },
    { to: '/services', label: t.nav.services },
    { to: '/contact', label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isTransparent
          ? 'bg-gradient-to-b from-[#1C2421]/65 to-transparent text-white'
          : 'bg-[#F8F7F3]/95 backdrop-blur-md text-[#1C2421] border-b border-[#E9E2D7]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className={`font-serif text-xl sm:text-2xl font-semibold tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors ${
            isTransparent ? 'text-white' : 'text-[#1C2421]'
          }`}
          style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
        >
          ELITE ESTATES
        </Link>

        {/* Zone 2: Primary Nav Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium whitespace-nowrap shrink-0 pb-1 border-b transition-colors ${
                  isActive
                    ? 'border-[#B99A65] text-[#B99A65]'
                    : isTransparent
                    ? 'border-transparent text-white/90 hover:text-white hover:border-white/50'
                    : 'border-transparent text-[#1C2421]/80 hover:text-[#1C2421] hover:border-[#B99A65]/60'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 ${
              isTransparent
                ? 'border-white/30 text-white hover:bg-white/10'
                : 'border-[#E9E2D7] text-[#1C2421] hover:border-[#B99A65]'
            }`}
          >
            <Globe className="w-3.5 h-3.5 text-[#B99A65]" />
            <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
          </button>

          <Link
            to="/favorites"
            aria-label={t.nav.favorites}
            className={`relative w-10 h-10 flex items-center justify-center rounded-sm border transition-colors shrink-0 ${
              isTransparent
                ? 'border-white/30 text-white hover:bg-white/10'
                : 'border-[#E9E2D7] text-[#1C2421] hover:border-[#B99A65]'
            }`}
          >
            <Heart className={`w-4 h-4 ${favorites.length > 0 ? 'fill-[#B99A65] text-[#B99A65]' : ''}`} />
            {favorites.length > 0 && (
              <span className="absolute -top-1.5 -end-1.5 min-w-[18px] h-[18px] px-1 flex items-center justify-center text-[10px] font-semibold bg-[#B99A65] text-white rounded-sm tabular-nums">
                {favorites.length}
              </span>
            )}
          </Link>

          <Link
            to="/properties"
            className="hidden sm:inline-flex items-center px-5 py-2.5 text-xs md:text-sm font-medium rounded-sm bg-[#25352D] text-white hover:bg-[#1C2421] transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.exploreCta}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className={`lg:hidden w-11 h-11 flex items-center justify-center rounded-sm border transition-colors ${
              isTransparent ? 'border-white/30 text-white' : 'border-[#E9E2D7] text-[#1C2421]'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-[#F8F7F3] text-[#1C2421] border-b border-[#E9E2D7] px-4 py-6"
          >
            <nav className="flex flex-col gap-3">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `py-2.5 px-3 text-base font-medium rounded-sm transition-colors ${
                      isActive
                        ? 'bg-[#25352D] text-white'
                        : 'text-[#1C2421] hover:bg-[#E9E2D7]/60'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/favorites"
                className="py-2.5 px-3 text-base font-medium rounded-sm text-[#1C2421] hover:bg-[#E9E2D7]/60 flex items-center justify-between"
              >
                <span>{t.nav.favorites}</span>
                <span className="text-sm text-[#B99A65] tabular-nums">{favorites.length}</span>
              </Link>
              <Link
                to="/properties"
                className="mt-2 py-3 px-4 text-center text-sm font-medium bg-[#B99A65] text-white rounded-sm"
              >
                {t.nav.exploreCta}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
