import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Eye,
  Filter,
  Info,
  Layers,
  Quote,
  RotateCcw,
  Search,
  Users,
} from 'lucide-react';
import { publications } from '../data/professorData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useToast } from '../hooks/useToast';
import { Publication, PublicationCategory } from '../types/portfolio';
import { PublicationsYearChart } from '../components/Charts/PublicationsYearChart';
import { PublicationModal } from '../components/Modals/PublicationModal';
import { MaskedHeading } from '../components/Effects/MaskedHeading';
import { SpotlightCard } from '../components/Effects/SpotlightCard';

const CATEGORIES: ('All' | PublicationCategory)[] = [
  'All',
  'Journals',
  'Conferences',
  'Books',
  'Book Chapters',
];

export function Publications() {
  useDocumentTitle('Publications');
  const { showToast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | PublicationCategory>('All');
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [activePublication, setActivePublication] = useState<Publication | null>(null);
  const [expandedPubId, setExpandedPubId] = useState<string | null>(null);
  const [stackIndex, setStackIndex] = useState<number>(0);

  const featuredStack = useMemo(() => publications.slice(0, 3), []);

  const years = useMemo(() => {
    const unique = Array.from(new Set(publications.map((p) => p.year))).sort((a, b) => b - a);
    return ['All', ...unique.map(String)];
  }, []);

  const highlightedId = searchParams.get('highlight');

  useEffect(() => {
    if (!highlightedId) return;
    const match = publications.find((p) => p.id === highlightedId);
    if (match) {
      setActivePublication(match);
      setExpandedPubId(match.id);
    }
  }, [highlightedId]);

  const filteredPublications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publications.filter((pub) => {
      const matchesCategory =
        selectedCategory === 'All' || pub.category === selectedCategory;
      const matchesYear = selectedYear === 'All' || String(pub.year) === selectedYear;
      const matchesSearch =
        !q ||
        pub.title.toLowerCase().includes(q) ||
        pub.authors.toLowerCase().includes(q) ||
        pub.venue.toLowerCase().includes(q) ||
        pub.abstract.toLowerCase().includes(q) ||
        pub.keywords.some((k) => k.toLowerCase().includes(q));

      return matchesCategory && matchesYear && matchesSearch;
    });
  }, [searchQuery, selectedCategory, selectedYear]);

  const handleCloseModal = () => {
    setActivePublication(null);
    if (searchParams.has('highlight')) {
      searchParams.delete('highlight');
      setSearchParams(searchParams, { replace: true });
    }
  };

  const handleCopy = async (text: string, label: string) => {
    try {
      if (!navigator.clipboard) {
        throw new Error('Clipboard unavailable');
      }
      await navigator.clipboard.writeText(text);
      showToast(`${label} copied to clipboard.`, 'success');
    } catch {
      showToast(`Clipboard access failed. Please copy ${label} manually.`, 'error');
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedYear('All');
  };

  const cycleStack = (delta: number) => {
    setStackIndex((prev) => (prev + delta + featuredStack.length) % featuredStack.length);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      {/* Header */}
      <section className="space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-[#F0FDFA] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0F766E] dark:border-teal-800/70 dark:bg-teal-950/60 dark:text-teal-300">
          <BookOpen className="h-3.5 w-3.5" />
          <span>Scholarly Publication Repository</span>
        </div>

        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <MaskedHeading
              as="h1"
              className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
            >
              Publications & Academic Outputs
            </MaskedHeading>
            <p className="mt-2 max-w-2xl text-base text-slate-600 dark:text-slate-300">
              Explore featured works in the stacked showcase, expand abstracts inline, filter by
              category or year, and copy formatted citations.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl border border-indigo-200/80 bg-[#EEF2FF]/70 px-3.5 py-2 text-xs font-medium text-indigo-900 dark:border-indigo-800/60 dark:bg-indigo-950/40 dark:text-indigo-200">
            <Info className="h-4 w-4 shrink-0 text-[#4F46E5] dark:text-indigo-300" />
            <span>
              Template repository — replace placeholders in{' '}
              <code className="font-mono font-semibold">professorData.ts</code>
            </span>
          </div>
        </div>
      </section>

      {/* LAYERED STACKED-CARD FEATURED SHOWCASE */}
      {featuredStack.length > 0 && (
        <section aria-label="Featured Publications Stack" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-[#4F46E5] dark:text-indigo-300" />
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Featured Publication Stack
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => cycleStack(-1)}
                aria-label="Previous featured publication"
                className="btn-depth inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm hover:border-teal-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400">
                {stackIndex + 1} / {featuredStack.length}
              </span>
              <button
                type="button"
                onClick={() => cycleStack(1)}
                aria-label="Next featured publication"
                className="btn-depth inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm hover:border-teal-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="relative pt-2 pb-6">
            <div className="relative mx-auto min-h-[250px] [perspective:1200px]">
              {featuredStack.map((pub, idx) => {
                const offset = (idx - stackIndex + featuredStack.length) % featuredStack.length;
                const isFront = offset === 0;

                return (
                  <motion.div
                    key={pub.id}
                    animate={{
                      y: offset * 14,
                      scale: 1 - offset * 0.035,
                      opacity: isFront ? 1 : 0.72 - offset * 0.16,
                      zIndex: featuredStack.length - offset,
                    }}
                    transition={{ type: 'spring', stiffness: 280, damping: 26 }}
                    style={{
                      position: isFront ? 'relative' : 'absolute',
                      top: isFront ? undefined : 0,
                      left: isFront ? undefined : 0,
                      right: isFront ? undefined : 0,
                    }}
                    className={isFront ? '' : 'pointer-events-none'}
                  >
                    <SpotlightCard
                      accent={offset === 0 ? 'indigo' : 'teal'}
                      animatedBorder={isFront}
                      className="rounded-3xl border border-indigo-200/80 bg-white p-6 shadow-institutional sm:p-7 dark:border-indigo-800/60 dark:bg-slate-900 dark:shadow-institutional-dark"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="rounded-full bg-[#EEF2FF] px-3 py-1 text-xs font-bold text-[#4F46E5] dark:bg-indigo-950/70 dark:text-indigo-300">
                            Featured • {pub.category}
                          </span>
                          <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {pub.yearLabel ?? pub.year}
                          </span>
                        </div>
                        <span className="font-mono text-xs text-slate-400">DOI: {pub.doi}</span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                        {pub.title}
                      </h3>
                      <p className="mt-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                        {pub.authors} — <span className="text-[#0F766E] dark:text-teal-300">{pub.venue}</span>
                      </p>

                      {/* Animated Citation Highlight Strip */}
                      <motion.div
                        key={`cite-strip-${pub.id}-${stackIndex}`}
                        initial={{ opacity: 0.4, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.35 }}
                        className="mt-4 rounded-xl border border-indigo-200/70 bg-[#EEF2FF]/60 p-3 text-xs text-slate-700 dark:border-indigo-800/60 dark:bg-indigo-950/35 dark:text-slate-300"
                      >
                        <div className="flex items-center gap-1.5 font-bold text-[#4F46E5] dark:text-indigo-300 mb-1">
                          <Quote className="h-3.5 w-3.5" />
                          <span>Highlighted Citation</span>
                        </div>
                        <p className="font-mono text-[11px] leading-relaxed line-clamp-2">
                          {pub.citation}
                        </p>
                      </motion.div>

                      <div className="mt-4 flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setActivePublication(pub)}
                          className="btn-depth inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>Inspect Full Record</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopy(pub.citation, 'Citation')}
                          className="btn-depth inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Citation</span>
                        </button>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Dynamic Publications Per Year Chart */}
      <PublicationsYearChart
        publications={publications}
        selectedYear={selectedYear}
        onSelectYear={setSelectedYear}
      />

      {/* Search & Filter Controls */}
      <section
        aria-label="Publication search and filters"
        className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5 space-y-4 dark:border-slate-800 dark:bg-slate-900/90"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-8">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, author, venue, or keyword..."
              aria-label="Search publications"
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div className="flex items-center gap-2 md:col-span-4">
            <Filter className="h-4 w-4 shrink-0 text-slate-400" />
            <label htmlFor="year-filter" className="sr-only">
              Filter by publication year
            </label>
            <select
              id="year-filter"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2.5 text-sm font-medium text-slate-800 focus:border-[#0F766E] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              {years.map((year) => (
                <option key={year} value={year}>
                  {year === 'All' ? 'All Years' : `Year: ${year}`}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Publication categories">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`btn-depth rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[#0F766E] text-white shadow-sm dark:bg-teal-500 dark:text-slate-950'
                      : 'border border-slate-200 bg-slate-50 text-slate-600 hover:border-teal-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Showing {filteredPublications.length} of {publications.length} entries
          </span>
        </div>
      </section>

      {/* Publications List or Empty Search State */}
      {filteredPublications.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white/80 px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900/60">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-800">
            <Search className="h-6 w-6" />
          </div>
          <h2 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
            No matching publications found
          </h2>
          <p className="mt-1.5 max-w-md text-sm text-slate-500 dark:text-slate-400">
            No scholarly entries matched your current search term, category, or year filter.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="btn-depth mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset Filters</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 [perspective:1200px]">
          {filteredPublications.map((pub, idx) => {
            const isHighlighted = highlightedId === pub.id;
            const isExpanded = expandedPubId === pub.id;

            return (
              <motion.article
                key={pub.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
              >
                <SpotlightCard
                  accent={isHighlighted || isExpanded ? 'indigo' : 'teal'}
                  animatedBorder={isHighlighted}
                  className={`rounded-2xl border bg-white p-6 shadow-sm transition-shadow hover:shadow-institutional dark:bg-slate-900/90 dark:hover:shadow-institutional-dark ${
                    isHighlighted
                      ? 'border-[#4F46E5] ring-2 ring-indigo-500/25 dark:border-indigo-400'
                      : 'border-slate-200/80 dark:border-slate-800'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-teal-200 bg-[#F0FDFA] px-3 py-0.5 text-xs font-bold text-[#0F766E] dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
                        {pub.category}
                      </span>
                      <span className="rounded-full border border-indigo-200 bg-[#EEF2FF] px-3 py-0.5 text-xs font-bold text-[#4F46E5] dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
                        {pub.yearLabel ?? pub.year}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      DOI: {pub.doi}
                    </span>
                  </div>

                  <div className="mt-3 flex items-start justify-between gap-4">
                    <h2 className="font-display text-lg font-bold leading-snug text-slate-900 sm:text-xl dark:text-white">
                      <button
                        type="button"
                        onClick={() => setExpandedPubId(isExpanded ? null : pub.id)}
                        aria-expanded={isExpanded}
                        className="text-left transition-colors hover:text-[#0F766E] dark:hover:text-teal-300"
                      >
                        {pub.title}
                      </button>
                    </h2>

                    <button
                      type="button"
                      onClick={() => setExpandedPubId(isExpanded ? null : pub.id)}
                      aria-label={isExpanded ? 'Collapse publication card' : 'Expand publication card'}
                      aria-expanded={isExpanded}
                      className="shrink-0 rounded-xl border border-slate-200 p-2 text-slate-500 transition-colors hover:border-teal-300 hover:text-[#0F766E] dark:border-slate-700 dark:text-slate-400"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-300">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Users className="h-3.5 w-3.5 text-[#0F766E] dark:text-teal-400" />
                      {pub.authors}
                    </span>
                    <span className="font-semibold text-slate-700 dark:text-slate-200">
                      {pub.venue}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 line-clamp-2 dark:text-slate-300">
                    {pub.abstract}
                  </p>

                  {/* Smooth Expandable Abstract & Animated Citation Highlight */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 space-y-3 rounded-2xl border border-indigo-200/70 bg-[#EEF2FF]/50 p-4 dark:border-indigo-800/50 dark:bg-indigo-950/25">
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                              Full Abstract
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                              {pub.abstract}
                            </p>
                          </div>

                          <motion.div
                            initial={{ backgroundColor: 'rgba(79,70,229,0.12)' }}
                            animate={{ backgroundColor: 'rgba(79,70,229,0.03)' }}
                            transition={{ duration: 0.9 }}
                            className="rounded-xl border border-indigo-200/80 p-3 dark:border-indigo-800/60"
                          >
                            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#4F46E5] dark:text-indigo-300">
                              <Quote className="h-3.5 w-3.5" />
                              <span>Formatted Citation</span>
                            </p>
                            <p className="mt-1 font-mono text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                              {pub.citation}
                            </p>
                          </motion.div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <div className="flex flex-wrap gap-1.5">
                      {pub.keywords.map((kw) => (
                        <span
                          key={kw}
                          className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setActivePublication(pub)}
                        className="btn-depth inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-white"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Details Modal</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy(pub.citation, 'Citation')}
                        className="btn-depth inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-[#F0FDFA] px-3.5 py-2 text-xs font-semibold text-[#0F766E] transition-colors hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-300"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Citation</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy(pub.doi, 'DOI')}
                        className="btn-depth inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:text-[#4F46E5] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy DOI</span>
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </div>
      )}

      <PublicationModal publication={activePublication} onClose={handleCloseModal} />
    </div>
  );
}
