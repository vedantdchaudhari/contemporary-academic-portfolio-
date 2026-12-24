import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Search, X } from 'lucide-react';
import { professorProfile } from '../../data/professorData';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';

export interface NavRoute {
  path: string;
  label: string;
}

export const NAV_ROUTES: NavRoute[] = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/research', label: 'Research' },
  { path: '/publications', label: 'Publications' },
  { path: '/teaching', label: 'Teaching' },
  { path: '/connect', label: 'Connect' },
];

interface HeaderProps {
  onOpenCommandPalette: () => void;
}

export function Header({ onOpenCommandPalette }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F8FAFC]/85 backdrop-blur-xl transition-colors dark:border-slate-800/80 dark:bg-[#0B1120]/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Institutional Identity & Monogram */}
        <Link
          to="/"
          className="group flex items-center gap-3 min-w-0"
          aria-label="Go to institutional home page"
        >
          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F766E] to-[#4F46E5] text-white shadow-sm transition-transform duration-200 group-hover:scale-[1.03]">
            <svg
              viewBox="0 0 40 40"
              className="absolute inset-0 h-full w-full opacity-25"
              aria-hidden="true"
            >
              <circle cx="20" cy="20" r="14" fill="none" stroke="white" strokeWidth="1.2" />
              <path d="M20 4v32M4 20h32" stroke="white" strokeWidth="0.9" />
            </svg>
            <span className="relative font-display text-sm font-bold tracking-wider">
              {professorProfile.monogram}
            </span>
          </div>
          <div className="hidden sm:flex flex-col min-w-0">
            <span className="truncate font-display text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100">
              {professorProfile.name}
            </span>
            <span className="truncate text-xs font-medium text-slate-500 dark:text-slate-400">
              {professorProfile.department}
            </span>
          </div>
        </Link>

        {/* Desktop Horizontal Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center">
          <ul className="flex items-center gap-1 rounded-2xl border border-slate-200/80 bg-white/80 p-1.5 shadow-sm dark:border-slate-800 dark:bg-slate-900/75">
            {NAV_ROUTES.map((item) => {
              const isActive =
                item.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.path);

              return (
                <li key={item.path} className="relative">
                  <NavLink
                    to={item.path}
                    className={`relative z-10 block rounded-xl px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 ${
                      isActive
                        ? 'text-white dark:text-slate-950'
                        : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-xl bg-[#0F766E] shadow-sm dark:bg-teal-400"
                      />
                    )}
                    {item.label}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Utility Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open quick search command palette"
            className="inline-flex items-center gap-2.5 rounded-xl border border-slate-200/90 bg-white/85 px-3 py-2 text-sm font-medium text-slate-600 shadow-sm transition-all hover:border-teal-300 hover:text-slate-900 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:border-teal-500/60 dark:hover:text-white"
          >
            <Search className="h-4 w-4 text-[#0F766E] dark:text-teal-400" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden md:inline-flex items-center gap-0.5 rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-sans text-[11px] font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
              Ctrl K
            </kbd>
          </button>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-200/90 bg-white/85 text-slate-700 shadow-sm transition-colors hover:border-teal-300 hover:text-teal-800 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-xl lg:hidden dark:border-slate-800 dark:bg-slate-950/95"
          >
            <nav aria-label="Mobile Navigation" className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
              <div className="mb-3 rounded-xl bg-slate-100/80 px-3.5 py-2.5 dark:bg-slate-900/90">
                <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {professorProfile.name}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {professorProfile.institution}
                </p>
              </div>
              <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {NAV_ROUTES.map((item) => {
                  const isActive =
                    item.path === '/'
                      ? location.pathname === '/'
                      : location.pathname.startsWith(item.path);
                  return (
                    <li key={item.path}>
                      <NavLink
                        to={item.path}
                        className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[#0F766E] text-white dark:bg-teal-500 dark:text-slate-950'
                            : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/80'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="h-2 w-2 rounded-full bg-white dark:bg-slate-950" />
                        )}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
