import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, CheckCircle2, GraduationCap, Layers, X } from 'lucide-react';
import { Course, CourseLevel } from '../../types/portfolio';

interface SyllabusModalProps {
  course: Course | null;
  onClose: () => void;
}

const LEVEL_BADGE: Record<CourseLevel, string> = {
  Undergraduate:
    'border-teal-200 bg-[#F0FDFA] text-[#0F766E] dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300',
  Postgraduate:
    'border-indigo-200 bg-[#EEF2FF] text-[#4F46E5] dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300',
  Doctoral:
    'border-amber-200 bg-[#FFFBEB] text-[#D97706] dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
};

export function SyllabusModal({ course, onClose }: SyllabusModalProps) {
  useEffect(() => {
    if (!course) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [course, onClose]);

  return (
    <AnimatePresence>
      {course && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="syllabus-modal-title"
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
            className="relative z-10 max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-slate-700/80 dark:bg-slate-900"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  {course.code}
                </span>
                <span
                  className={`rounded-full border px-3 py-1 text-xs font-semibold ${LEVEL_BADGE[course.level]}`}
                >
                  {course.level}
                </span>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {course.term}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close syllabus modal"
                className="rounded-xl p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <h2
              id="syllabus-modal-title"
              className="mt-4 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-slate-100"
            >
              {course.title}
            </h2>
            <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {course.department}
            </p>

            {/* Course Overview */}
            <div className="mt-5 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <h3 className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <BookOpen className="h-4 w-4 text-[#0F766E] dark:text-teal-400" />
                <span>Course Overview</span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {course.overview}
              </p>
            </div>

            {/* Syllabus Modules */}
            <div className="mt-6">
              <h3 className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <Layers className="h-4 w-4 text-[#4F46E5] dark:text-indigo-400" />
                <span>Syllabus Modules</span>
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {course.syllabusModules.map((mod) => (
                  <div
                    key={mod.moduleNumber}
                    className="rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-slate-800/50"
                  >
                    <span className="font-mono text-[11px] font-bold uppercase text-[#4F46E5] dark:text-indigo-300">
                      {mod.moduleNumber}
                    </span>
                    <h4 className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                      {mod.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {mod.topics}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Learning Outcomes & Teaching Methodology */}
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-teal-200/70 bg-[#F0FDFA]/60 p-4 dark:border-teal-800/60 dark:bg-teal-950/30">
                <h3 className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-[#0F766E] dark:text-teal-300">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Learning Outcomes</span>
                </h3>
                <ul className="mt-3 space-y-2">
                  {course.learningOutcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E] dark:bg-teal-400" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-amber-200/70 bg-[#FFFBEB]/60 p-4 dark:border-amber-800/60 dark:bg-amber-950/30">
                <h3 className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-[#D97706] dark:text-amber-300">
                  <GraduationCap className="h-4 w-4" />
                  <span>Teaching Methodology</span>
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {course.teachingMethodology}
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-white"
              >
                Close Syllabus
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
