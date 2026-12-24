import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Copy, ExternalLink, Hash, Quote, Users, X } from 'lucide-react';
import { Publication } from '../../types/portfolio';
import { useToast } from '../../hooks/useToast';

interface PublicationModalProps {
  publication: Publication | null;
  onClose: () => void;
}

export function PublicationModal({ publication, onClose }: PublicationModalProps) {
  const { showToast } = useToast();

  useEffect(() => {
    if (!publication) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [publication, onClose]);

  const handleCopy = async (text: string, label: string) => {
    try {
      if (!navigator.clipboard) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(text);
      showToast(`${label} copied to clipboard.`, 'success');
    } catch {
      showToast(`Unable to access clipboard. Please copy ${label} manually.`, 'error');
    }
  };

  return (
    <AnimatePresence>
      {publication && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pub-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-slate-700/80 dark:bg-slate-900"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-teal-200 bg-[#F0FDFA] px-3 py-1 text-xs font-semibold text-[#0F766E] dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
                  {publication.category}
                </span>
                <span className="rounded-full border border-indigo-200 bg-[#EEF2FF] px-3 py-1 text-xs font-semibold text-[#4F46E5] dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
                  {publication.yearLabel ?? publication.year}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close publication details"
                className="rounded-xl p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <h2
              id="pub-modal-title"
              className="mt-4 font-display text-xl font-bold leading-snug text-slate-900 sm:text-2xl dark:text-slate-100"
            >
              {publication.title}
            </h2>

            <div className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <p className="flex items-start gap-2">
                <Users className="h-4 w-4 shrink-0 mt-1 text-[#0F766E] dark:text-teal-400" />
                <span>{publication.authors}</span>
              </p>
              <p className="flex items-start gap-2">
                <BookOpen className="h-4 w-4 shrink-0 mt-1 text-[#4F46E5] dark:text-indigo-400" />
                <span className="font-medium">{publication.venue}</span>
              </p>
              <p className="flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                <Hash className="h-3.5 w-3.5 shrink-0" />
                <span>DOI: {publication.doi}</span>
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Abstract
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {publication.abstract}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {publication.keywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  {kw}
                </span>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-indigo-200/70 bg-[#EEF2FF]/60 p-4 dark:border-indigo-800/60 dark:bg-indigo-950/30">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4F46E5] dark:text-indigo-300">
                <Quote className="h-3.5 w-3.5" />
                <span>Formatted Citation</span>
              </div>
              <p className="mt-2 font-mono text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {publication.citation}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleCopy(publication.citation, 'Citation')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
              >
                <Copy className="h-4 w-4" />
                <span>Copy Citation</span>
              </button>

              <button
                type="button"
                onClick={() => handleCopy(publication.doi, 'DOI')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:text-[#4F46E5] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-indigo-500"
              >
                <Copy className="h-4 w-4" />
                <span>Copy DOI</span>
              </button>

              {publication.paperUrl && (
                <a
                  href={publication.paperUrl}
                  onClick={(e) => {
                    if (publication.paperUrl?.startsWith('#')) {
                      e.preventDefault();
                      showToast(
                        'Placeholder link — add the verified paper URL in src/data/professorData.ts.',
                        'info'
                      );
                    }
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>External Link</span>
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
