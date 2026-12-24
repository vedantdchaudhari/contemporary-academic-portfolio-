import { Link } from 'react-router-dom';
import { ArrowUp, ExternalLink, Mail } from 'lucide-react';
import { contactInformation, professorProfile } from '../../data/professorData';
import { NAV_ROUTES } from '../Header/Header';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialItems = [
    { label: 'Google Scholar', href: contactInformation.socialLinks.googleScholar },
    { label: 'ORCID', href: contactInformation.socialLinks.orcid },
    { label: 'Scopus', href: contactInformation.socialLinks.scopus },
    { label: 'LinkedIn', href: contactInformation.socialLinks.linkedin },
  ];

  return (
    <footer className="border-t border-slate-200/80 bg-white/90 transition-colors dark:border-slate-800 dark:bg-[#080D1A]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Institutional Identity */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F766E] to-[#4F46E5] font-display text-sm font-bold text-white shadow-sm">
                {professorProfile.monogram}
              </div>
              <div>
                <p className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                  {professorProfile.name}
                </p>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {professorProfile.designation}
                </p>
              </div>
            </div>
            <div className="space-y-1 text-sm text-slate-600 dark:text-slate-400">
              <p className="font-medium text-slate-800 dark:text-slate-200">
                {professorProfile.department}
              </p>
              <p>{professorProfile.institution}</p>
            </div>
            <a
              href={`mailto:${contactInformation.institutionalEmail}`}
              className="inline-flex items-center gap-2 rounded-xl border border-teal-200/80 bg-[#F0FDFA] px-3.5 py-2 text-xs font-semibold text-[#0F766E] transition-colors hover:bg-teal-100/70 dark:border-teal-800/70 dark:bg-teal-950/50 dark:text-teal-300 dark:hover:bg-teal-900/50"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>{contactInformation.institutionalEmail}</span>
            </a>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Navigation
            </h2>
            <ul className="grid grid-cols-2 gap-2 md:grid-cols-1">
              {NAV_ROUTES.map((route) => (
                <li key={route.path}>
                  <Link
                    to={route.path}
                    className="text-sm font-medium text-slate-600 transition-colors hover:text-[#0F766E] dark:text-slate-400 dark:hover:text-teal-300"
                  >
                    {route.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Scholarly Profiles & Back to Top */}
          <div className="md:col-span-4 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <h2 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Scholarly Profiles (Placeholders)
              </h2>
              <div className="grid grid-cols-2 gap-2.5">
                {socialItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:bg-[#EEF2FF] hover:text-[#4F46E5] dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-indigo-700 dark:hover:text-indigo-300"
                  >
                    <span>{item.label}</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                  </a>
                ))}
              </div>
            </div>

            <div className="flex justify-start md:justify-end">
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-teal-300 hover:text-[#0F766E] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-teal-500/60 dark:hover:text-teal-300"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                <span>Back to top</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-200/70 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800/80 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} {professorProfile.name} • {professorProfile.institution}.
            All institutional placeholders editable in <code className="font-mono">src/data/professorData.ts</code>.
          </p>
          <p className="font-medium text-slate-400 dark:text-slate-500">
            Contemporary Institutional Research Studio
          </p>
        </div>
      </div>
    </footer>
  );
}
