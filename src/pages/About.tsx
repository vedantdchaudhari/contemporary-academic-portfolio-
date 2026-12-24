import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  GraduationCap,
  MapPin,
  Quote,
  Sparkles,
} from 'lucide-react';
import {
  educationJourney,
  experienceJourney,
  professorProfile,
} from '../data/professorData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { ACCENT_STYLES } from '../styles/accentStyles';
import { MaskedHeading } from '../components/Effects/MaskedHeading';
import { SpotlightCard } from '../components/Effects/SpotlightCard';

type JourneyTab = 'career' | 'education';

export function About() {
  useDocumentTitle('About');

  const [activeTab, setActiveTab] = useState<JourneyTab>('career');
  const [selectedCareerId, setSelectedCareerId] = useState<string>(
    experienceJourney[0]?.id ?? ''
  );
  const [selectedEducationId, setSelectedEducationId] = useState<string>(
    educationJourney[0]?.id ?? ''
  );
  const [detailsExpanded, setDetailsExpanded] = useState<boolean>(true);

  const careerIndex = Math.max(
    experienceJourney.findIndex((item) => item.id === selectedCareerId),
    0
  );
  const educationIndex = Math.max(
    educationJourney.findIndex((item) => item.id === selectedEducationId),
    0
  );

  const selectedCareer = experienceJourney[careerIndex] ?? experienceJourney[0];
  const selectedEducation = educationJourney[educationIndex] ?? educationJourney[0];

  const activeItems = activeTab === 'career' ? experienceJourney : educationJourney;
  const activeIdx = activeTab === 'career' ? careerIndex : educationIndex;
  const progressPercent =
    activeItems.length > 1 ? (activeIdx / (activeItems.length - 1)) * 100 : 100;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
      {/* Page Header & Academic Profile */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8 space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-[#F0FDFA] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0F766E] dark:border-teal-800/70 dark:bg-teal-950/60 dark:text-teal-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Academic Profile & Biography</span>
          </div>

          <MaskedHeading
            as="h1"
            className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
          >
            {professorProfile.name}
          </MaskedHeading>
          <p className="text-base font-semibold text-[#4F46E5] dark:text-indigo-300">
            {professorProfile.designation} • {professorProfile.department}
          </p>

          <div className="space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {professorProfile.biography.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <SpotlightCard
            accent="teal"
            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/90"
          >
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Academic Background
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {professorProfile.academicBackgroundSummary}
            </p>
          </SpotlightCard>
        </div>

        {/* Research Interests Sidebar Card */}
        <aside className="lg:col-span-4 rounded-3xl border border-indigo-200/80 bg-[#EEF2FF]/70 p-6 shadow-sm dark:border-indigo-800/60 dark:bg-indigo-950/30">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Primary Research Interests
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Core thematic domains investigated by the laboratory.
          </p>
          <ul className="mt-5 space-y-2.5">
            {professorProfile.researchInterests.map((interest) => (
              <li
                key={interest}
                className="flex items-start gap-2.5 rounded-xl border border-indigo-200/70 bg-white/90 px-3.5 py-2.5 text-sm font-medium text-slate-800 transition-transform duration-150 hover:translate-x-1 dark:border-indigo-800/50 dark:bg-slate-900/85 dark:text-slate-200"
              >
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#4F46E5] dark:bg-indigo-400" />
                <span>{interest}</span>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      {/* INTERACTIVE PROGRESSIVE HORIZONTAL TIMELINE */}
      <section aria-labelledby="journey-explorer-heading" className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E] dark:text-teal-300">
              Progressive Milestone Timeline
            </span>
            <h2
              id="journey-explorer-heading"
              className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white"
            >
              Career & Education Journey
            </h2>
          </div>

          {/* Two Tabs with Animated Indicator */}
          <div
            role="tablist"
            aria-label="Career and Education switcher"
            className="inline-flex rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'career'}
              onClick={() => setActiveTab('career')}
              className={`btn-depth relative z-10 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                activeTab === 'career'
                  ? 'text-white dark:text-slate-950'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {activeTab === 'career' && (
                <motion.span
                  layoutId="journeyTabIndicator"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-xl bg-[#0F766E] dark:bg-teal-400"
                />
              )}
              <Briefcase className="h-4 w-4" />
              <span>Career Journey</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'education'}
              onClick={() => setActiveTab('education')}
              className={`btn-depth relative z-10 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                activeTab === 'education'
                  ? 'text-white dark:text-slate-950'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {activeTab === 'education' && (
                <motion.span
                  layoutId="journeyTabIndicator"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-xl bg-[#4F46E5] dark:bg-indigo-400"
                />
              )}
              <GraduationCap className="h-4 w-4" />
              <span>Education Journey</span>
            </button>
          </div>
        </div>

        {/* Animated Horizontal Timeline Container */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/90">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24 }}
            >
              {/* Progressive Track & Illuminated Nodes */}
              <div className="relative mb-6 hidden sm:block px-8 pt-2 pb-1">
                <div className="relative h-1 w-full rounded-full bg-slate-200 dark:bg-slate-800">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className={`h-full rounded-full ${
                      activeTab === 'career'
                        ? 'bg-gradient-to-r from-[#0F766E] to-teal-400'
                        : 'bg-gradient-to-r from-[#4F46E5] to-indigo-400'
                    }`}
                  />
                </div>
                <div className="relative -mt-2.5 flex justify-between">
                  {activeItems.map((item, idx) => {
                    const illuminated = idx <= activeIdx;
                    const isActiveNode = idx === activeIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() =>
                          activeTab === 'career'
                            ? setSelectedCareerId(item.id)
                            : setSelectedEducationId(item.id)
                        }
                        aria-label={`Jump to milestone ${idx + 1}`}
                        className="group relative flex flex-col items-center focus:outline-none"
                      >
                        <motion.span
                          animate={{
                            scale: isActiveNode ? 1.25 : 1,
                          }}
                          transition={{ duration: 0.2 }}
                          className={`flex h-4 w-4 items-center justify-center rounded-full border-2 transition-colors ${
                            illuminated
                              ? activeTab === 'career'
                                ? 'border-[#0F766E] bg-[#0F766E] shadow-[0_0_0_4px_rgba(15,118,110,0.16)] dark:border-teal-400 dark:bg-teal-400'
                                : 'border-[#4F46E5] bg-[#4F46E5] shadow-[0_0_0_4px_rgba(79,70,229,0.16)] dark:border-indigo-400 dark:bg-indigo-400'
                              : 'border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900'
                          }`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-white dark:bg-slate-950" />
                        </motion.span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {activeTab === 'career' ? (
                <>
                  <div
                    role="listbox"
                    aria-label="Career milestones"
                    className="flex gap-3 overflow-x-auto pb-3"
                  >
                    {experienceJourney.map((item, idx) => {
                      const isSelected = item.id === selectedCareer.id;
                      const isIlluminated = idx <= careerIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => setSelectedCareerId(item.id)}
                          className={`btn-depth min-w-[230px] flex-1 rounded-2xl border p-4 text-left transition-all ${
                            isSelected
                              ? 'border-[#0F766E] bg-[#F0FDFA] shadow-sm dark:border-teal-400 dark:bg-teal-950/50'
                              : isIlluminated
                                ? 'border-teal-200/80 bg-teal-50/30 dark:border-teal-900/60 dark:bg-teal-950/20'
                                : 'border-slate-200/80 bg-slate-50/70 hover:border-teal-300 dark:border-slate-800 dark:bg-slate-950/50 dark:hover:border-teal-700'
                          }`}
                        >
                          <span className="font-mono text-[11px] font-bold uppercase text-[#0F766E] dark:text-teal-300">
                            Milestone 0{idx + 1} • {item.duration}
                          </span>
                          <p className="mt-1 font-display text-sm font-bold text-slate-900 line-clamp-1 dark:text-white">
                            {item.designation}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500 line-clamp-1 dark:text-slate-400">
                            {item.institution}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedCareer.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24 }}
                      className="mt-5 rounded-2xl border border-teal-200/70 bg-[#F8FAFC] p-6 dark:border-teal-800/50 dark:bg-slate-950/70"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                            {selectedCareer.designation}
                          </h3>
                          <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-[#0F766E] dark:text-teal-300">
                            <Building2 className="h-4 w-4" />
                            <span>
                              {selectedCareer.institution} — {selectedCareer.department}
                            </span>
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                          <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-700 dark:bg-slate-900">
                            <Calendar className="h-3.5 w-3.5 text-[#0F766E] dark:text-teal-400" />
                            {selectedCareer.duration}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-700 dark:bg-slate-900">
                            <MapPin className="h-3.5 w-3.5 text-[#4F46E5] dark:text-indigo-400" />
                            {selectedCareer.location}
                          </span>
                          <button
                            type="button"
                            onClick={() => setDetailsExpanded((v) => !v)}
                            aria-expanded={detailsExpanded}
                            className="inline-flex items-center gap-1 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-xs font-bold text-[#0F766E] dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
                          >
                            <span>{detailsExpanded ? 'Collapse' : 'Expand'}</span>
                            <ChevronDown
                              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                detailsExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </div>
                      </div>

                      <AnimatePresence initial={false}>
                        {detailsExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.24 }}
                            className="overflow-hidden"
                          >
                            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                              {selectedCareer.description}
                            </p>

                            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                              {selectedCareer.highlights.map((hl) => (
                                <li
                                  key={hl}
                                  className="flex items-start gap-2 text-xs font-medium text-slate-700 dark:text-slate-300"
                                >
                                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0F766E] dark:text-teal-400" />
                                  <span>{hl}</span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  </AnimatePresence>
                </>
              ) : (
                <>
                  <div
                    role="listbox"
                    aria-label="Education milestones"
                    className="flex gap-3 overflow-x-auto pb-3"
                  >
                    {educationJourney.map((item, idx) => {
                      const isSelected = item.id === selectedEducation.id;
                      const isIlluminated = idx <= educationIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => setSelectedEducationId(item.id)}
                          className={`btn-depth min-w-[240px] flex-1 rounded-2xl border p-4 text-left transition-all ${
                            isSelected
                              ? 'border-[#4F46E5] bg-[#EEF2FF] shadow-sm dark:border-indigo-400 dark:bg-indigo-950/50'
                              : isIlluminated
                                ? 'border-indigo-200/80 bg-indigo-50/30 dark:border-indigo-900/60 dark:bg-indigo-950/20'
                                : 'border-slate-200/80 bg-slate-50/70 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-950/50 dark:hover:border-indigo-700'
                          }`}
                        >
                          <span className="font-mono text-[11px] font-bold uppercase text-[#4F46E5] dark:text-indigo-300">
                            Degree 0{idx + 1} • {item.duration}
                          </span>
                          <p className="mt-1 font-display text-sm font-bold text-slate-900 line-clamp-1 dark:text-white">
                            {item.degree}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500 line-clamp-1 dark:text-slate-400">
                            {item.institution}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedEducation.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24 }}
                      className="mt-5 rounded-2xl border border-indigo-200/70 bg-[#F8FAFC] p-6 dark:border-indigo-800/50 dark:bg-slate-950/70"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                            {selectedEducation.degree}
                          </h3>
                          <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-[#4F46E5] dark:text-indigo-300">
                            <GraduationCap className="h-4 w-4" />
                            <span>
                              {selectedEducation.institution} • {selectedEducation.field}
                            </span>
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                          <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-700 dark:bg-slate-900">
                            <Calendar className="h-3.5 w-3.5 text-[#4F46E5] dark:text-indigo-400" />
                            {selectedEducation.duration}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-700 dark:bg-slate-900">
                            <MapPin className="h-3.5 w-3.5 text-[#0F766E] dark:text-teal-400" />
                            {selectedEducation.location}
                          </span>
                          <button
                            type="button"
                            onClick={() => setDetailsExpanded((v) => !v)}
                            aria-expanded={detailsExpanded}
                            className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1.5 text-xs font-bold text-[#4F46E5] dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300"
                          >
                            <span>{detailsExpanded ? 'Collapse' : 'Expand'}</span>
                            <ChevronDown
                              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                detailsExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </div>
                      </div>

                      <AnimatePresence initial={false}>
                        {detailsExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.24 }}
                            className="overflow-hidden"
                          >
                            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                              {selectedEducation.description}
                            </p>

                            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                              {selectedEducation.highlights.map((hl) => (
                                <li
                                  key={hl}
                                  className="flex items-start gap-2 text-xs font-medium text-slate-700 dark:text-slate-300"
                                >
                                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4F46E5] dark:text-indigo-400" />
                                  <span>{hl}</span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  </AnimatePresence>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* CORE COMPETENCY CARDS with Cursor Spotlight */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#E11D48] dark:text-rose-300">
            Professional Expertise
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            Core Academic Competencies
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {professorProfile.coreCompetencies.map((comp) => {
            const style = ACCENT_STYLES[comp.accent];
            return (
              <SpotlightCard
                key={comp.id}
                accent={comp.accent}
                className={`rounded-2xl border bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-institutional dark:bg-slate-900/90 dark:hover:shadow-institutional-dark ${style.border}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-bold ${style.badge}`}
                  >
                    {comp.category}
                  </span>
                  <span className={`h-2.5 w-2.5 rounded-full ${style.dot}`} />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {comp.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {comp.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {comp.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${style.surface} ${style.text}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      {/* FULL-WIDTH ACADEMIC PHILOSOPHY BANNER */}
      <section
        aria-label="Academic Philosophy"
        className="animated-gradient-border relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F766E] via-[#0F5257] to-[#312E81] p-8 text-white shadow-xl sm:p-12"
      >
        <div className="bg-institutional-dots absolute inset-0 opacity-20" />
        <div className="relative z-10 space-y-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-100">
              <Quote className="h-3.5 w-3.5" />
              <span>Academic Philosophy</span>
            </div>
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
              {professorProfile.academicPhilosophy.headline}
            </h2>
            <blockquote className="border-l-2 border-teal-300/70 pl-4 text-base italic leading-relaxed text-teal-50/95 sm:text-lg">
              {professorProfile.academicPhilosophy.quote}
            </blockquote>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {professorProfile.academicPhilosophy.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm transition-colors hover:bg-white/15"
              >
                <h3 className="font-display text-base font-bold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-teal-50/90">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
