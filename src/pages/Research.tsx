import { type MouseEvent, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  FileText,
  FlaskConical,
  Landmark,
  Sparkles,
  Target,
  Workflow,
} from 'lucide-react';
import {
  publications,
  researchAreas,
  researchProjects,
} from '../data/professorData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useToast } from '../hooks/useToast';
import { ACCENT_STYLES } from '../styles/accentStyles';
import { ResearchProject } from '../types/portfolio';
import { MaskedHeading } from '../components/Effects/MaskedHeading';
import { SpotlightCard } from '../components/Effects/SpotlightCard';

function ResearchFlowDiagram({ project }: { project: ResearchProject }) {
  const accent = ACCENT_STYLES[project.accent];
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const pathProgress = useMotionValue(shouldReduceMotion ? 1 : 0);

  useEffect(() => {
    setActiveStageIdx(0);
    if (shouldReduceMotion) {
      pathProgress.set(1);
      return;
    }
    pathProgress.set(0);
    const controls = animate(pathProgress, 1, {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [project.id, pathProgress, shouldReduceMotion]);

  const activeNode = project.diagramFlow[activeStageIdx] ?? project.diagramFlow[0];

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-5 dark:border-slate-800 dark:bg-slate-950/70">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Workflow className={`h-4 w-4 ${accent.text}`} />
          <h3 className="font-display text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            Interactive Methodology & Concept Hotspots
          </h3>
        </div>
        <span className="font-mono text-[11px] text-slate-400">
          Click any stage hotspot to inspect
        </span>
      </div>

      {/* Animated SVG Concept Connection Paths */}
      <div className="relative">
        <svg
          viewBox="0 0 800 64"
          className="hidden md:block w-full h-11 mb-1"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`pathGrad-${project.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0F766E" />
              <stop offset="50%" stopColor="#4F46E5" />
              <stop offset="100%" stopColor="#E11D48" />
            </linearGradient>
          </defs>

          {/* Curved concept connection arcs */}
          <motion.path
            key={`path-main-${project.id}`}
            d="M 90 36 C 160 12, 226 12, 296 36 C 366 58, 434 58, 504 36 C 574 12, 640 12, 710 36"
            fill="none"
            stroke={`url(#pathGrad-${project.id})`}
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{ pathLength: pathProgress }}
            initial={{ opacity: 0.3 }}
            animate={{ opacity: 0.9 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Subtle flowing pulse dash along connection path */}
          <motion.path
            d="M 90 36 C 160 12, 226 12, 296 36 C 366 58, 434 58, 504 36 C 574 12, 640 12, 710 36"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="6 14"
            className="text-teal-500/45 dark:text-teal-300/45"
            animate={{ strokeDashoffset: [-40, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
          />

          {[90, 296, 504, 710].map((cx, idx) => {
            const isActive = idx === activeStageIdx;
            return (
              <g key={cx}>
                {isActive && (
                  <motion.circle
                    cx={cx}
                    cy={36}
                    r={13}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className={accent.text}
                    initial={{ r: 13, opacity: 0.7 }}
                    animate={{ r: 22, opacity: 0 }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                  />
                )}
                <circle
                  cx={cx}
                  cy={36}
                  r={isActive ? '13' : '11'}
                  className={
                    isActive
                      ? 'fill-[#0F766E] stroke-white dark:fill-teal-400 dark:stroke-slate-900'
                      : 'fill-white stroke-teal-600 dark:fill-slate-900 dark:stroke-teal-400'
                  }
                  strokeWidth="2.5"
                />
                <text
                  x={cx}
                  y={40}
                  textAnchor="middle"
                  className={`text-[10px] font-bold ${
                    isActive
                      ? 'fill-white dark:fill-slate-950'
                      : 'fill-slate-800 dark:fill-slate-100'
                  }`}
                >
                  {idx + 1}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Interactive Hotspot Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
          {project.diagramFlow.map((node, idx) => {
            const isHotspotActive = idx === activeStageIdx;
            return (
              <button
                key={node.stage}
                type="button"
                onClick={() => setActiveStageIdx(idx)}
                aria-pressed={isHotspotActive}
                className={`btn-depth relative rounded-xl border p-3.5 text-left transition-all ${
                  isHotspotActive
                    ? `${accent.border} ${accent.surface} shadow-sm ring-2 ring-teal-500/25`
                    : 'border-slate-200 bg-white hover:border-teal-300 dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`font-mono text-[11px] font-bold ${accent.text}`}>
                    STAGE {node.stage}
                  </span>
                  {isHotspotActive && (
                    <motion.span
                      layoutId={`hotspot-${project.id}`}
                      className={`h-2 w-2 rounded-full ${accent.dot}`}
                    />
                  )}
                </div>
                <p className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white">
                  {node.label}
                </p>
                <p className="mt-1 text-xs leading-snug text-slate-500 dark:text-slate-400">
                  {node.detail}
                </p>
              </button>
            );
          })}
        </div>

        {/* Interactive Hotspot Detail Banner */}
        <AnimatePresence mode="wait">
          {activeNode && (
            <motion.div
              key={`${project.id}-${activeNode.stage}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-white/90 px-4 py-3 text-xs dark:border-slate-800 dark:bg-slate-900/90"
            >
              <div className="flex items-center gap-2.5">
                <Sparkles className={`h-4 w-4 shrink-0 ${accent.text}`} />
                <span className="font-bold text-slate-900 dark:text-white">
                  Active Concept Hotspot — Stage {activeNode.stage}: {activeNode.label}
                </span>
              </div>
              <span className="text-slate-600 dark:text-slate-300">{activeNode.detail}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function Research() {
  useDocumentTitle('Research');
  const { showToast } = useToast();

  const [selectedAreaId, setSelectedAreaId] = useState<string>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    researchProjects[0]?.id ?? ''
  );

  const visibleProjects = useMemo(() => {
    if (selectedAreaId === 'all') return researchProjects;
    return researchProjects.filter((proj) => proj.areaId === selectedAreaId);
  }, [selectedAreaId]);

  const activeProject =
    visibleProjects.find((p) => p.id === selectedProjectId) ??
    visibleProjects[0] ??
    researchProjects[0];

  const relatedPubs = useMemo(() => {
    return publications.filter((pub) =>
      activeProject.relatedPublicationIds.includes(pub.id)
    );
  }, [activeProject]);

  const handleAreaSelect = (areaId: string) => {
    setSelectedAreaId(areaId);
    const matching =
      areaId === 'all'
        ? researchProjects
        : researchProjects.filter((p) => p.areaId === areaId);
    if (matching.length > 0 && !matching.some((p) => p.id === selectedProjectId)) {
      setSelectedProjectId(matching[0].id);
    }
  };

  const handlePlaceholderLink = (
    e: MouseEvent<HTMLAnchorElement>,
    url: string,
    label: string
  ) => {
    if (url.startsWith('#')) {
      e.preventDefault();
      showToast(
        `${label} is a placeholder link — update the URL in src/data/professorData.ts.`,
        'info'
      );
    }
  };

  const activeAccent = ACCENT_STYLES[activeProject.accent];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      {/* Studio Header */}
      <section className="space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-[#EEF2FF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#4F46E5] dark:border-indigo-800/70 dark:bg-indigo-950/60 dark:text-indigo-300">
          <FlaskConical className="h-3.5 w-3.5" />
          <span>Interactive Research Studio</span>
        </div>
        <MaskedHeading
          as="h1"
          className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
        >
          Research Tracks & Active Investigations
        </MaskedHeading>
        <p className="max-w-3xl text-base text-slate-600 dark:text-slate-300">
          Filter by research area and select an investigation below to inspect concept hotspots,
          animated data-flow diagrams, funding placeholders, and linked scholarly outputs.
        </p>

        {/* Research Area Cards with Animated Progress Indicators */}
        <div className="grid grid-cols-1 gap-4 pt-2 md:grid-cols-4">
          <button
            type="button"
            onClick={() => handleAreaSelect('all')}
            aria-pressed={selectedAreaId === 'all'}
            className={`btn-depth flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
              selectedAreaId === 'all'
                ? 'border-slate-900 bg-slate-900 text-white shadow-sm dark:border-teal-400 dark:bg-teal-400 dark:text-slate-950'
                : 'border-slate-200 bg-white text-slate-800 hover:border-teal-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider opacity-75">
                Studio Overview
              </span>
              <p className="mt-1 font-display text-base font-bold">All Research Tracks</p>
              <p className="mt-1 text-xs opacity-80">
                {researchProjects.length} active template investigations
              </p>
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/70 dark:bg-slate-800/70">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.5 }}
                className="h-full rounded-full bg-teal-400 dark:bg-slate-900"
              />
            </div>
          </button>

          {researchAreas.map((area) => {
            const style = ACCENT_STYLES[area.accent];
            const isSelected = selectedAreaId === area.id;
            const trackCount = researchProjects.filter((p) => p.areaId === area.id).length;
            const coveragePercent = Math.round(
              (trackCount / Math.max(researchProjects.length, 1)) * 100
            );

            return (
              <button
                key={area.id}
                type="button"
                onClick={() => handleAreaSelect(area.id)}
                aria-pressed={isSelected}
                className={`btn-depth flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                  isSelected
                    ? `${style.border} ${style.surface} ring-2 ring-teal-500/30`
                    : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[11px] font-bold uppercase tracking-wider ${style.text}`}>
                      {area.shortTag}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-slate-400">
                      {trackCount} {trackCount === 1 ? 'proj' : 'projs'}
                    </span>
                  </div>
                  <p className="mt-1 font-display text-sm font-bold text-slate-900 line-clamp-2 dark:text-white">
                    {area.title}
                  </p>
                </div>

                {/* Animated Progress Indicator */}
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${coveragePercent}%` }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className={`h-full rounded-full ${style.dot}`}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* INTERACTIVE MASTER-DETAIL INTERFACE */}
      <section
        aria-label="Research project master-detail explorer"
        className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start"
      >
        {/* LEFT PANEL: Selectable Project List */}
        <div className="lg:col-span-4 space-y-3">
          <h2 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Select Investigation ({visibleProjects.length})
          </h2>
          <div role="listbox" aria-label="Research projects" className="space-y-3">
            {visibleProjects.map((project) => {
              const isSelected = project.id === activeProject.id;
              const style = ACCENT_STYLES[project.accent];
              return (
                <button
                  key={project.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => setSelectedProjectId(project.id)}
                  className={`btn-depth w-full rounded-2xl border p-4 text-left transition-all ${
                    isSelected
                      ? `${style.border} ${style.surface} shadow-sm`
                      : 'border-slate-200/80 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${style.badge}`}
                    >
                      {project.category}
                    </span>
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-transform ${
                        isSelected ? 'scale-125 ' : ''
                      }${style.dot}`}
                    />
                  </div>
                  <h3 className="mt-2.5 font-display text-base font-bold leading-snug text-slate-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-500 line-clamp-2 dark:text-slate-400">
                    {project.status}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT PANEL: Spotlight-lit Dynamically Updated Detail View */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 12, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.99 }}
              transition={{ duration: 0.24 }}
            >
              <SpotlightCard
                accent={activeProject.accent}
                animatedBorder
                className="rounded-3xl bg-white p-6 shadow-sm sm:p-8 dark:bg-slate-900/95"
              >
                <article className="space-y-7">
                  {/* Header */}
                  <div className="space-y-3 border-b border-slate-200/70 pb-6 dark:border-slate-800">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-bold ${activeAccent.badge}`}
                      >
                        {activeProject.category}
                      </span>
                      <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {activeProject.status}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                      {activeProject.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                      {activeProject.description}
                    </p>
                  </div>

                  {/* Morphing Custom SVG Concept & Data-Flow Visualization */}
                  <ResearchFlowDiagram project={activeProject} />

                  {/* Objectives & Methodology */}
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="space-y-3">
                      <h3 className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-white">
                        <Target className="h-4 w-4 text-[#0F766E] dark:text-teal-400" />
                        <span>Research Objectives</span>
                      </h3>
                      <ul className="space-y-2.5">
                        {activeProject.objectives.map((obj) => (
                          <li
                            key={obj}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                          >
                            <CheckCircle2 className="h-4 w-4 shrink-0 mt-1 text-[#0F766E] dark:text-teal-400" />
                            <span>{obj}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h3 className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-white">
                          <Cpu className="h-4 w-4 text-[#4F46E5] dark:text-indigo-400" />
                          <span>Methodology</span>
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {activeProject.methodology}
                        </p>
                      </div>

                      <div>
                        <h3 className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-white">
                          <Landmark className="h-4 w-4 text-[#D97706] dark:text-amber-400" />
                          <span>Funding Agency</span>
                        </h3>
                        <p className="mt-1.5 rounded-xl border border-amber-200/70 bg-[#FFFBEB]/70 px-3.5 py-2 text-xs font-semibold text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-200">
                          {activeProject.fundingAgency}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Tools & Outcomes */}
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                      <h3 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Tools & Technologies
                      </h3>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {activeProject.toolsAndTechnologies.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-display text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Research Outcomes
                      </h3>
                      <ul className="mt-2.5 space-y-1.5">
                        {activeProject.outcomes.map((outcome) => (
                          <li
                            key={outcome}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300"
                          >
                            <span
                              className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${activeAccent.dot}`}
                            />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Related Publications */}
                  {relatedPubs.length > 0 && (
                    <div className="rounded-2xl border border-indigo-200/70 bg-[#EEF2FF]/50 p-4 dark:border-indigo-800/60 dark:bg-indigo-950/25">
                      <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#4F46E5] dark:text-indigo-300">
                        Related Publications
                      </h3>
                      <ul className="mt-2.5 space-y-2">
                        {relatedPubs.map((pub) => (
                          <li key={pub.id}>
                            <Link
                              to={`/publications?highlight=${encodeURIComponent(pub.id)}`}
                              className="group flex items-center justify-between gap-3 rounded-xl bg-white/90 px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:text-[#4F46E5] dark:bg-slate-900/90 dark:text-slate-200 dark:hover:text-indigo-300"
                            >
                              <span className="line-clamp-1">{pub.title}</span>
                              <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    {activeProject.liveDemoUrl && (
                      <a
                        href={activeProject.liveDemoUrl}
                        onClick={(e) =>
                          handlePlaceholderLink(e, activeProject.liveDemoUrl!, 'Live Demo')
                        }
                        className={`btn-depth inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${activeAccent.button}`}
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>Live Demo</span>
                      </a>
                    )}

                    {activeProject.paperUrl && (
                      <a
                        href={activeProject.paperUrl}
                        onClick={(e) =>
                          handlePlaceholderLink(e, activeProject.paperUrl!, 'View Paper')
                        }
                        className="btn-depth inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:text-[#4F46E5] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        <FileText className="h-4 w-4" />
                        <span>View Paper</span>
                      </a>
                    )}
                  </div>
                </article>
              </SpotlightCard>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
