import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Header } from '../components/Header/Header';
import { Breadcrumb } from '../components/Breadcrumb/Breadcrumb';
import { Footer } from '../components/Footer/Footer';
import { CommandPalette } from '../components/CommandPalette/CommandPalette';

interface MainLayoutProps {
  children: React.ReactNode;
}

const ROUTE_ORDER = ['/', '/about', '/research', '/publications', '/teaching', '/connect'];

const ROUTE_BG_TINTS: Record<string, string> = {
  '/': 'bg-[#F8FAFC] dark:bg-[#0B1120]',
  '/about': 'bg-[#F4FBF9] dark:bg-[#0A1322]',
  '/research': 'bg-[#F5F7FF] dark:bg-[#0C1124]',
  '/publications': 'bg-[#F7FAFC] dark:bg-[#0B1221]',
  '/teaching': 'bg-[#FFFDF6] dark:bg-[#0D1322]',
  '/connect': 'bg-[#FFF9FA] dark:bg-[#0E1122]',
};

export function MainLayout({ children }: MainLayoutProps) {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const location = useLocation();
  const prevPathRef = useRef<string>(location.pathname);
  const [direction, setDirection] = useState<number>(1);

  useEffect(() => {
    const prevIdx = ROUTE_ORDER.indexOf(prevPathRef.current);
    const nextIdx = ROUTE_ORDER.indexOf(location.pathname);
    if (prevIdx !== -1 && nextIdx !== -1 && prevIdx !== nextIdx) {
      setDirection(nextIdx > prevIdx ? 1 : -1);
    } else {
      setDirection(1);
    }
    prevPathRef.current = location.pathname;
  }, [location.pathname]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    const handleGlobalShortcut = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalShortcut);
    return () => window.removeEventListener('keydown', handleGlobalShortcut);
  }, []);

  const routeBg = ROUTE_BG_TINTS[location.pathname] ?? 'bg-[#F8FAFC] dark:bg-[#0B1120]';

  return (
    <div
      className={`min-h-screen flex flex-col text-[#0F172A] transition-colors duration-500 dark:text-slate-50 ${routeBg}`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-[#0F766E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header onOpenCommandPalette={() => setCommandPaletteOpen(true)} />
      <Breadcrumb />

      <main id="main-content" className="flex-1 relative">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={location.pathname}
            custom={direction}
            initial={{ opacity: 0, x: direction * 20, y: 8 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: direction * -16, y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Institutional directional curtain accent bar */}
            <motion.div
              initial={{ scaleX: 1, opacity: 0.9 }}
              animate={{ scaleX: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className={`pointer-events-none fixed top-0 left-0 right-0 z-50 h-0.5 bg-gradient-to-r from-[#0F766E] via-[#4F46E5] to-[#E11D48] ${
                direction >= 0 ? 'origin-left' : 'origin-right'
              }`}
            />
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
      />
    </div>
  );
}
