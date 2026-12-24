import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const ROUTE_LABELS: Record<string, string> = {
  '/about': 'About',
  '/research': 'Research',
  '/publications': 'Publications',
  '/teaching': 'Teaching',
  '/connect': 'Connect',
};

export function Breadcrumb() {
  const location = useLocation();
  if (location.pathname === '/') {
    return null;
  }

  const label = ROUTE_LABELS[location.pathname] ?? 'Page';

  return (
    <div className="border-b border-slate-200/70 bg-white/60 backdrop-blur-sm dark:border-slate-800/70 dark:bg-slate-900/40">
      <nav
        aria-label="Breadcrumb"
        className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-2.5 text-xs font-medium sm:px-6 lg:px-8"
      >
        <ol className="flex items-center gap-2">
          <li>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-slate-500 transition-colors hover:text-[#0F766E] dark:text-slate-400 dark:hover:text-teal-300"
            >
              <Home className="h-3.5 w-3.5" />
              <span>Home</span>
            </Link>
          </li>
          <li aria-hidden="true" className="text-slate-400 dark:text-slate-600">
            <ChevronRight className="h-3.5 w-3.5" />
          </li>
          <li>
            <span
              aria-current="page"
              className="rounded-md bg-teal-50 px-2 py-0.5 font-semibold text-[#0F766E] dark:bg-teal-950/60 dark:text-teal-300"
            >
              {label}
            </span>
          </li>
        </ol>
      </nav>
    </div>
  );
}
