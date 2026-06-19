import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { APP_NAME, NAV_LINKS } from '../../utils/constants';
import ThemeToggle from '../ui/ThemeToggle';
import { useFavorites } from '../../hooks/useFavorites';

export default function Navbar({ isDark, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { count } = useFavorites();

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navClass = ({ isActive }) =>
    `nav-link px-3 py-2 rounded-lg font-medium transition-colors ${
      isActive
        ? 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-stone-800'
        : 'text-stone-700 dark:text-stone-200 hover:text-orange-600'
    }`;

  return (
    <header
      className={`sticky top-0 z-[1000] transition-all duration-300 ${
        scrolled ? 'glass shadow-md py-2' : 'bg-transparent py-3'
      }`}
    >
      <nav className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <motion.span
              className="w-10 h-10 rounded-xl gradient-orange flex items-center justify-center text-white text-xl"
              whileHover={{ rotate: 15 }}
            >
              <i className="bi bi-heart-fill" />
            </motion.span>
            <span className="font-display text-2xl font-bold text-paw-brown dark:text-orange-200 group-hover:text-orange-600 transition-colors">
              {APP_NAME}
            </span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.path}>
                <NavLink to={link.path} className={navClass} end={link.path === '/'}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Link
              to="/pets"
              className="hidden sm:flex items-center gap-1 text-sm font-medium text-stone-600 dark:text-stone-300 relative"
              aria-label="Favorites"
            >
              <i className="bi bi-heart text-orange-500" />
              {count > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 text-xs rounded-full gradient-orange text-white flex items-center justify-center">
                  {count}
                </span>
              )}
            </Link>
            <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
            <Link to="/adopt" className="hidden md:inline-block btn-paw text-sm py-2 px-4">
              Adopt Now
            </Link>

            {/* Hamburger */}
            <button
              type="button"
              className="lg:hidden w-10 h-10 rounded-lg glass flex items-center justify-center"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <i className={`bi ${menuOpen ? 'bi-x-lg' : 'bi-list'} text-xl`} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="lg:hidden mt-4 glass rounded-2xl p-4 overflow-hidden"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <NavLink
                      to={link.path}
                      className={navClass}
                      end={link.path === '/'}
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.label}
                    </NavLink>
                  </motion.li>
                ))}
                <li className="pt-2">
                  <Link to="/adopt" className="btn-paw w-full text-center block" onClick={() => setMenuOpen(false)}>
                    Adopt Now
                  </Link>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
