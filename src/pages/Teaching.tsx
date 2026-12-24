import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  Compass,
  GraduationCap,
  Layers,
  Route,
  Users,
} from 'lucide-react';
import { courses, teachingOverview } from '../data/professorData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Course, CourseLevel } from '../types/portfolio';
import { ACCENT_STYLES } from '../styles/accentStyles';
import { SyllabusModal } from '../components/Modals/SyllabusModal';
import { MaskedHeading } from '../components/Effects/MaskedHeading';
import { SpotlightCard } from '../components/Effects/SpotlightCard';

const COURSE_LEVELS: ('All' | CourseLevel)[] = [
  'All',
  'Undergraduate',
  'Postgraduate',
  'Doctoral',
];

const LEVEL_ACCENT: Record<CourseLevel, 'teal' | 'indigo' | 'amber'> = {
  Undergraduate: 'teal',
  Postgraduate: 'indigo',
  Doctoral: 'amber',
};

const LEARNING_PATH_STAGES: {
  level: CourseLevel;
  step: string;
  focus: string;
  accent: 'teal' | 'indigo' | 'amber';
}[] = [
  {
    level: 'Undergraduate',
    step: 'Stage 01',
    focus: 'Foundational Modeling & Studio Labs',
    accent: 'teal',
  },
  {
    level: 'Postgraduate',
    step: 'Stage 02',
    focus: 'Mixed-Methods & Governance Seminars',
    accent: 'indigo',
  },
  {
    level: 'Doctoral',
    step: 'Stage 03',
    focus: 'Original Theory & Open Science Leadership',
    accent: 'amber',
  },
];

export function Teaching() {
  useDocumentTitle('Teaching');
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedLevel, setSelectedLevel] = useState<'All' | CourseLevel>('All');
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(null);

  const courseParam = searchParams.get('course');

  useEffect(() => {
    if (!courseParam) return;
    const match = courses.find((c) => c.id === courseParam);
    if (match) {
      setActiveCourse(match);
      setExpandedCourseId(match.id);
    }
  }, [courseParam]);

  const filteredCourses = useMemo(() => {
    if (selectedLevel === 'All') return courses;
    return courses.filter((c) => c.level === selectedLevel);
  }, [selectedLevel]);

  const handleCloseSyllabus = () => {
    setActiveCourse(null);
    if (searchParams.has('course')) {
      searchParams.delete('course');
      setSearchParams(searchParams, { replace: true });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
      {/* Teaching Philosophy & Methodology */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-[#FFFBEB] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#D97706] dark:border-amber-800/70 dark:bg-amber-950/60 dark:text-amber-300">
            <GraduationCap className="h-3.5 w-3.5" />
            <span>Academic Teaching & Pedagogy</span>
          </div>
          <MaskedHeading
            as="h1"
            className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
          >
            {teachingOverview.philosophyTitle}
          </MaskedHeading>
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {teachingOverview.philosophyDescription}
          </p>

          <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
            {teachingOverview.methodologyPillars.map((pillar) => (
              <SpotlightCard
                key={pillar.title}
                accent="amber"
                className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/90"
              >
                <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {pillar.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {pillar.description}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* Academic Programs & Learning Outcomes Card */}
        <aside className="lg:col-span-5 rounded-3xl border border-indigo-200/80 bg-[#EEF2FF]/70 p-6 shadow-sm space-y-5 dark:border-indigo-800/60 dark:bg-indigo-950/25">
          <div>
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
              <Layers className="h-4 w-4 text-[#4F46E5] dark:text-indigo-400" />
              <span>Academic Programs</span>
            </h2>
            <div className="mt-3 space-y-2.5">
              {teachingOverview.academicPrograms.map((prog) => (
                <div
                  key={prog.level}
                  className="rounded-xl border border-indigo-200/70 bg-white/90 p-3 transition-transform duration-150 hover:translate-x-1 dark:border-indigo-800/50 dark:bg-slate-900/90"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xs font-bold text-[#4F46E5] dark:text-indigo-300">
                      {prog.level}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {prog.programName}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    {prog.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-indigo-200/70 pt-4 dark:border-indigo-800/50">
            <h2 className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-white">
              <Compass className="h-4 w-4 text-[#0F766E] dark:text-teal-400" />
              <span>Core Learning Outcomes</span>
            </h2>
            <ul className="mt-2.5 space-y-2">
              {teachingOverview.learningOutcomeHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0F766E] dark:text-teal-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      {/* INTERACTIVE LEARNING-PATH VISUALIZATION */}
      <section
        aria-label="Interactive Academic Learning Path"
        className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/90"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600/10 text-[#0F766E] dark:bg-teal-400/15 dark:text-teal-300">
              <Route className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Progressive Academic Learning Path
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Click any academic stage to filter the course catalog below.
              </p>
            </div>
          </div>
          {selectedLevel !== 'All' && (
            <button
              type="button"
              onClick={() => setSelectedLevel('All')}
              className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 hover:border-teal-300 dark:border-slate-700 dark:text-slate-300"
            >
              Show All Levels
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {LEARNING_PATH_STAGES.map((stage, idx) => {
            const style = ACCENT_STYLES[stage.accent];
            const isSelected = selectedLevel === stage.level;
            const courseCount = courses.filter((c) => c.level === stage.level).length;

            return (
              <div key={stage.level} className="relative flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedLevel(isSelected ? 'All' : stage.level)}
                  aria-pressed={isSelected}
                  className={`btn-depth w-full rounded-2xl border p-4 text-left transition-all ${
                    isSelected
                      ? `${style.border} ${style.surface} ring-2 ring-teal-500/25`
                      : 'border-slate-200/80 bg-[#F8FAFC] hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-mono text-[11px] font-bold uppercase ${style.text}`}>
                      {stage.step}
                    </span>
                    <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-slate-600 shadow-sm dark:bg-slate-900 dark:text-slate-300">
                      {courseCount} courses
                    </span>
                  </div>
                  <p className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-white">
                    {stage.level}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {stage.focus}
                  </p>
                </button>
                {idx < LEARNING_PATH_STAGES.length - 1 && (
                  <ArrowRight className="hidden md:block h-4 w-4 shrink-0 text-slate-400" />
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* COURSES CATALOG & EXPANDABLE SYLLABUS PANELS */}
      <section className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E] dark:text-teal-300">
              Curriculum Showcase
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              Courses & Interactive Syllabi
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Expand syllabus modules inline or open the complete syllabus modal.
            </p>
          </div>

          {/* Animated Course-Category Switching */}
          <div
            role="group"
            aria-label="Filter courses by academic level"
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            {COURSE_LEVELS.map((level) => {
              const active = selectedLevel === level;
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => setSelectedLevel(level)}
                  aria-pressed={active}
                  className={`relative z-10 rounded-xl px-4 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'text-white dark:text-slate-950'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="courseLevelPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-[#0F766E] dark:bg-teal-400"
                    />
                  )}
                  {level}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredCourses.map((course, idx) => {
              const tone = LEVEL_ACCENT[course.level];
              const style = ACCENT_STYLES[tone];
              const isHighlighted = courseParam === course.id;
              const isExpanded = expandedCourseId === course.id;
              const isActiveCourse = isHighlighted || isExpanded;

              return (
                <motion.article
                  key={course.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.24, delay: idx * 0.03 }}
                >
                  <SpotlightCard
                    accent={tone}
                    animatedBorder={isActiveCourse}
                    className={`flex h-full flex-col justify-between rounded-2xl border bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-institutional dark:bg-slate-900/90 dark:hover:shadow-institutional-dark ${
                      isActiveCourse ? 'ring-2 ring-teal-500/30 ' : ''
                    }${style.border}`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`rounded-full border px-3 py-0.5 text-xs font-bold ${style.badge}`}
                          >
                            {course.level}
                          </span>
                          {isActiveCourse && (
                            <span
                              className={`h-2 w-2 animate-pulse rounded-full ${style.dot}`}
                              title="Active course"
                            />
                          )}
                        </div>
                        <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400">
                          {course.code}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-lg font-bold leading-snug text-slate-900 dark:text-white">
                        <button
                          type="button"
                          onClick={() => setActiveCourse(course)}
                          className="text-left transition-colors hover:text-[#0F766E] dark:hover:text-teal-300"
                        >
                          {course.title}
                        </button>
                      </h3>
                      <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                        {course.department} • {course.term}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {course.shortDescription}
                      </p>

                      {/* Smooth Height-Transition Expandable Syllabus Modules */}
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div
                              className={`mt-4 space-y-2 rounded-xl border p-3 ${style.border} ${style.surface}`}
                            >
                              <p className={`font-mono text-[10px] font-bold uppercase ${style.text}`}>
                                Syllabus Modules Preview
                              </p>
                              {course.syllabusModules.map((mod) => (
                                <div
                                  key={mod.moduleNumber}
                                  className="rounded-lg bg-white/90 px-2.5 py-2 text-xs dark:bg-slate-900/90"
                                >
                                  <p className="font-bold text-slate-900 dark:text-white">
                                    {mod.moduleNumber}: {mod.title}
                                  </p>
                                  <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                                    {mod.topics}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                      <div className="flex flex-wrap gap-1.5">
                        {course.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`rounded-lg px-2.5 py-0.5 text-[11px] font-semibold ${style.surface} ${style.text}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveCourse(course)}
                          className={`btn-depth inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold ${style.button}`}
                        >
                          <BookOpenCheck className="h-3.5 w-3.5" />
                          <span>Full Syllabus</span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setExpandedCourseId(isExpanded ? null : course.id)
                          }
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:border-teal-300 dark:border-slate-700 dark:text-slate-300"
                        >
                          <span>{isExpanded ? 'Hide' : 'Modules'}</span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* MENTORSHIP & ACADEMIC SUPERVISION */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#E11D48] dark:text-rose-300">
            Student Guidance & Lab Advising
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            Mentorship & Academic Supervision
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Structured mentorship across doctoral research, graduate theses, and undergraduate
            fellowships (editable placeholders in <code className="font-mono">professorData.ts</code>).
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {teachingOverview.mentorshipAreas.map((area) => {
            const style = ACCENT_STYLES[area.accent];
            return (
              <SpotlightCard
                key={area.id}
                accent={area.accent}
                className={`rounded-2xl border bg-white p-6 shadow-sm dark:bg-slate-900/90 ${style.border}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${style.iconBg}`}
                    >
                      <Users className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {area.title}
                    </h3>
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-3 py-1 text-xs font-bold ${style.badge}`}
                  >
                    {area.countPlaceholder}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {area.description}
                </p>

                <ul className="mt-4 space-y-1.5">
                  {area.focusPoints.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      <SyllabusModal course={activeCourse} onClose={handleCloseSyllabus} />
    </div>
  );
}
