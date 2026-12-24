import { type MouseEvent, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  FileText,
  FlaskConical,
  GraduationCap,
  Mail,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import {
  professorProfile,
  publications,
  researchProjects,
} from '../data/professorData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { ArchPortraitFrame } from '../components/Cards/ArchPortraitFrame';
import { AnimatedMetricCounter } from '../components/Cards/AnimatedMetricCounter';
import { ACCENT_STYLES } from '../styles/accentStyles';
import { SpotlightCard } from '../components/Effects/SpotlightCard';
import { MaskedHeading } from '../components/Effects/MaskedHeading';

const SECTION_PREVIEWS = [
  {
    title: 'Academic Profile & Biography',
    description:
      'Explore career milestones, doctoral training, core competencies, and guiding academic philosophy.',
    path: '/about',
    label: 'Explore About',
    icon: UserCheck,
    accent: 'teal' as const,
  },
  {
    title: 'Research Studio & Projects',
    description:
      'Inspect active research tracks, interactive data-flow diagrams, methodologies, and funded outcomes.',
    path: '/research',
    label: 'Open Research Studio',
    icon: FlaskConical,
    accent: 'indigo' as const,
  },
  {
    title: 'Scholarly Publications',
    description:
      'Search and filter journal articles, conference proceedings, books, and export formatted citations.',
    path: '/publications',
    label: 'Browse Publications',
    icon: FileText,
    accent: 'coral' as const,
  },
  {
    title: 'Teaching & Mentorship',
    description:
      'Review undergraduate, postgraduate, and doctoral syllabi alongside laboratory mentorship programs.',
    path: '/teaching',
    label: 'View Teaching',
    icon: GraduationCap,
    accent: 'amber' as const,
  },
  {
    title: 'Honors, Credentials & Connect',
    description:
      'View academic recognitions, verifiable certifications, office hours, and submit collaboration inquiries.',
    path: '/connect',
    label: 'Awards & Connect',
    icon: Mail,
    accent: 'teal' as const,
  },
];

export function Home() {
  useDocumentTitle('Home');

  const heroRef = useRef<HTMLElement>(null);
  const [heroPointer, setHeroPointer] = useState({ x: 360, y: 200, active: false });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const gridParallaxY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const orbScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const orbOpacity = useTransform(scrollYProgress, [0, 1], [0.85, 0.2]);

  const handleHeroMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    setHeroPointer({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const featuredProject = researchProjects[0];
  const recentPublication = publications[0];

  return (
    <div className="relative overflow-hidden">
      {/* HERO SECTION — Asymmetric Split Layout + Mouse Spotlight + Scroll-Reactive Backdrop */}
      <section
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={() => setHeroPointer((p) => ({ ...p, active: false }))}
        className="relative overflow-hidden border-b border-slate-200/70 dark:border-slate-800/80"
      >
        {/* Scroll-reactive institutional architectural grid */}
        <motion.div
          aria-hidden="true"
          style={{ y: gridParallaxY }}
          className="bg-institutional-grid pointer-events-none absolute inset-0"
        />

        {/* Scroll-reactive ambient geometric aura */}
        <motion.div
          aria-hidden="true"
          style={{ scale: orbScale, opacity: orbOpacity }}
          className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-gradient-to-br from-teal-400/15 to-indigo-500/15 blur-3xl dark:from-teal-500/15 dark:to-indigo-500/20"
        />

        {/* Desktop mouse-responsive spotlight overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden transition-opacity duration-300 md:block"
          style={{
            opacity: heroPointer.active ? 1 : 0.45,
            background: `radial-gradient(560px circle at ${heroPointer.x}px ${heroPointer.y}px, rgba(15, 118, 110, 0.09), rgba(79, 70, 229, 0.05) 45%, transparent 72%)`,
          }}
        />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="animated-gradient-border inline-flex items-center gap-2 rounded-full bg-[#F0FDFA] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0F766E] dark:bg-teal-950/70 dark:text-teal-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{professorProfile.titlePrefix}</span>
            </div>

            <div className="space-y-3">
              <MaskedHeading
                as="h1"
                className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem] dark:text-white"
              >
                {professorProfile.heroHeadline}
              </MaskedHeading>

              <div className="pt-2 space-y-1">
                <p className="font-display text-xl font-bold text-[#0F766E] sm:text-2xl dark:text-teal-300">
                  {professorProfile.name}
                </p>
                <p className="text-sm font-semibold text-slate-700 sm:text-base dark:text-slate-200">
                  {professorProfile.designation}
                </p>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  {professorProfile.department} • {professorProfile.institution}
                </p>
              </div>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {professorProfile.missionStatement}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/research"
                className="btn-depth group inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
              >
                <FlaskConical className="h-4 w-4 transition-transform group-hover:rotate-6" />
                <span>Explore Research</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                to="/publications"
                className="btn-depth group inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-white px-5 py-3 text-sm font-semibold text-[#4F46E5] shadow-sm hover:border-indigo-300 hover:bg-[#EEF2FF] dark:border-indigo-800/70 dark:bg-slate-900 dark:text-indigo-300 dark:hover:bg-indigo-950/60"
              >
                <BookOpen className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
                <span>View Publications</span>
              </Link>
            </div>
          </motion.div>

          {/* Right Column — Arch Portrait Frame */}
          <div className="lg:col-span-5">
            <ArchPortraitFrame />
          </div>
        </div>
      </section>

      {/* ACADEMIC IMPACT OVERVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#4F46E5] dark:text-indigo-300">
              Institutional Overview
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              Academic Impact Metrics
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Editable metric placeholders — update numeric values in{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono dark:bg-slate-800">
              src/data/professorData.ts
            </code>{' '}
            to activate count-up animations.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {professorProfile.impactMetrics.map((metric, idx) => (
            <AnimatedMetricCounter key={metric.id} metric={metric} index={idx} />
          ))}
        </div>
      </section>

      {/* FEATURED RESEARCH & RECENT PUBLICATION PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Featured Research Card with Spotlight + Animated Gradient Border */}
          <SpotlightCard
            accent="teal"
            animatedBorder
            className="rounded-3xl bg-[#F0FDFA]/80 p-6 shadow-sm sm:p-8 dark:bg-teal-950/25"
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#0F766E] shadow-sm dark:bg-slate-900 dark:text-teal-300">
                    <Compass className="h-3.5 w-3.5" />
                    <span>Featured Research</span>
                  </span>
                  <span className="text-xs font-semibold text-teal-800/80 dark:text-teal-300/80">
                    {featuredProject.category}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                  {featuredProject.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {featuredProject.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {featuredProject.toolsAndTechnologies.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-teal-200/80 bg-white/90 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-teal-800/60 dark:bg-slate-900/80 dark:text-slate-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-teal-200/70 dark:border-teal-800/50">
                <Link
                  to="/research"
                  className="group inline-flex items-center gap-2 text-sm font-bold text-[#0F766E] transition-colors hover:text-teal-900 dark:text-teal-300 dark:hover:text-teal-200"
                >
                  <span>Inspect Full Investigation in Research Studio</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </SpotlightCard>

          {/* Recent Publication Preview Card with Spotlight + Animated Gradient Border */}
          <SpotlightCard
            accent="indigo"
            animatedBorder
            className="rounded-3xl bg-[#EEF2FF]/80 p-6 shadow-sm sm:p-8 dark:bg-indigo-950/25"
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#4F46E5] shadow-sm dark:bg-slate-900 dark:text-indigo-300">
                    <Award className="h-3.5 w-3.5" />
                    <span>Recent Publication Template</span>
                  </span>
                  <span className="text-xs font-semibold text-indigo-800/80 dark:text-indigo-300/80">
                    {recentPublication.category} •{' '}
                    {recentPublication.yearLabel ?? recentPublication.year}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                  {recentPublication.title}
                </h3>
                <p className="mt-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {recentPublication.authors}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {recentPublication.venue}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {recentPublication.abstract}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-indigo-200/70 dark:border-indigo-800/50">
                <Link
                  to={`/publications?highlight=${encodeURIComponent(recentPublication.id)}`}
                  className="group inline-flex items-center gap-2 text-sm font-bold text-[#4F46E5] transition-colors hover:text-indigo-800 dark:text-indigo-300 dark:hover:text-indigo-200"
                >
                  <span>Open in Publication Repository</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* MULTI-PAGE PORTFOLIO DIRECTORY PREVIEW */}
      <section className="border-t border-slate-200/80 bg-white/70 py-14 dark:border-slate-800/80 dark:bg-slate-950/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E] dark:text-teal-300">
              Portfolio Architecture
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              Explore Institutional Sections
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Navigate directly to dedicated pages for academic credentials, research workflows,
              scholarly outputs, course syllabi, and institutional contact.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SECTION_PREVIEWS.map((section, idx) => {
              const Icon = section.icon;
              const style = ACCENT_STYLES[section.accent];
              return (
                <motion.div
                  key={section.path}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                >
                  <SpotlightCard
                    accent={section.accent}
                    className={`h-full rounded-2xl border bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-institutional dark:bg-slate-900/90 dark:hover:shadow-institutional-dark ${style.border}`}
                  >
                    <Link to={section.path} className="group flex h-full flex-col justify-between p-6">
                      <div>
                        <div
                          className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${style.iconBg}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                          {section.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                          {section.description}
                        </p>
                      </div>
                      <div
                        className={`mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${style.text}`}
                      >
                        <span>{section.label}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
