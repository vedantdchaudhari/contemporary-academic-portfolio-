import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  X,
} from 'lucide-react';
import { Certification } from '../../types/portfolio';
import { ACCENT_STYLES } from '../../styles/accentStyles';
import { professorProfile } from '../../data/professorData';

interface CertificateLightboxProps {
  certification: Certification | null;
  certifications?: Certification[];
  onSelectCertification?: (cert: Certification) => void;
  onClose: () => void;
}

export function CertificateLightbox({
  certification,
  certifications = [],
  onSelectCertification,
  onClose,
}: CertificateLightboxProps) {
  const currentIdx = certification
    ? certifications.findIndex((c) => c.id === certification.id)
    : -1;
  const canNavigate = certifications.length > 1 && currentIdx !== -1 && Boolean(onSelectCertification);

  const handleStep = (delta: number) => {
    if (!canNavigate || !onSelectCertification) return;
    const nextIdx = (currentIdx + delta + certifications.length) % certifications.length;
    onSelectCertification(certifications[nextIdx]);
  };

  useEffect(() => {
    if (!certification) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft' && canNavigate) {
        e.preventDefault();
        handleStep(-1);
      } else if (e.key === 'ArrowRight' && canNavigate) {
        e.preventDefault();
        handleStep(1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [certification, canNavigate, currentIdx]);

  return (
    <AnimatePresence>
      {certification && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-cert-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
          />

          <motion.div
            key={certification.id}
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-3xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between border-b border-slate-200/80 px-6 py-4 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-[#0F766E] dark:text-teal-400" />
                <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                  Full-Screen Credential Preview
                </span>
                {canNavigate && (
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                    {currentIdx + 1} / {certifications.length}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                {canNavigate && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleStep(-1)}
                      aria-label="Previous certificate"
                      className="rounded-xl p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStep(1)}
                      aria-label="Next certificate"
                      className="rounded-xl p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate lightbox"
                  className="rounded-xl p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              {/* Institutional Vector Certificate Frame */}
              <div
                className={`animated-gradient-border relative overflow-hidden rounded-2xl border-2 p-6 sm:p-10 ${ACCENT_STYLES[certification.accent].border} ${ACCENT_STYLES[certification.accent].surface}`}
              >
                <div className="bg-institutional-dots absolute inset-0 opacity-30" />
                <div className="relative z-10 flex flex-col items-center text-center">
                  <motion.div
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-md dark:bg-slate-900"
                  >
                    <Award className={`h-8 w-8 ${ACCENT_STYLES[certification.accent].text}`} />
                  </motion.div>
                  <p className="mt-4 font-mono text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                    {certification.category} • {certification.credentialId}
                  </p>
                  <h2
                    id="lightbox-cert-title"
                    className="mt-2 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-slate-100"
                  >
                    {certification.title}
                  </h2>
                  <p className="mt-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                    Awarded to {professorProfile.name}
                  </p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    Issued by {certification.issuingOrganization}
                  </p>
                  <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3.5 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{certification.date}</span>
                  </div>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {certification.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-400">
                  Keyboard: <kbd className="font-mono">←</kbd> / <kbd className="font-mono">→</kbd> to
                  navigate, <kbd className="font-mono">Esc</kbd> to close
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-depth rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-white"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
