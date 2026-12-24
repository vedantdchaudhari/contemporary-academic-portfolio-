import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Compass,
  CornerDownLeft,
  FileText,
  Search,
  X,
} from 'lucide-react';
import { courses, publications } from '../../data/professorData';
import { NAV_ROUTES } from '../Header/Header';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

type ResultGroup = 'Pages' | 'Publications' | 'Courses';

interface CommandItem {
  id: string;
  group: ResultGroup;
  title: string;
  subtitle: string;
  targetUrl: string;
  keywords: string;
}

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const allItems: CommandItem[] = useMemo(() => {
    const pageItems: CommandItem[] = NAV_ROUTES.map((route) => ({
      id: `page-${route.path}`,
      group: 'Pages',
      title: route.label,
      subtitle: `Navigate to ${route.label} page (${route.path})`,
      targetUrl: route.path,
      keywords: `${route.label} ${route.path} navigation`,
    }));

    const publicationItems: CommandItem[] = publications.map((pub) => ({
      id: `pub-${pub.id}`,
      group: 'Publications',
      title: pub.title,
      subtitle: `${pub.category} • ${pub.venue} • ${pub.yearLabel ?? pub.year}`,
      targetUrl: `/publications?highlight=${encodeURIComponent(pub.id)}`,
      keywords: `${pub.title} ${pub.authors} ${pub.venue} ${pub.category} ${pub.keywords.join(' ')}`,
    }));

    const courseItems: CommandItem[] = courses.map((course) => ({
      id: `course-${course.id}`,
      group: 'Courses',
      title: `${course.code} — ${course.title}`,
      subtitle: `${course.level} • ${course.department}`,
      targetUrl: `/teaching?course=${encodeURIComponent(course.id)}`,
      keywords: `${course.code} ${course.title} ${course.level} ${course.tags.join(' ')}`,
    }));

    return [...pageItems, ...publicationItems, ...courseItems];
  }, []);

  const filteredItems = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return allItems;
    }
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(trimmed) ||
        item.subtitle.toLowerCase().includes(trimmed) ||
        item.keywords.toLowerCase().includes(trimmed)
    );
  }, [allItems, query]);

  const groupedResults = useMemo(() => {
    const groups: { group: ResultGroup; items: CommandItem[] }[] = [
      { group: 'Pages', items: [] },
      { group: 'Publications', items: [] },
      { group: 'Courses', items: [] },
    ];
    for (const item of filteredItems) {
      const target = groups.find((g) => g.group === item.group);
      target?.items.push(item);
    }
    return groups.filter((g) => g.items.length > 0);
  }, [filteredItems]);

  const flattenedItems = useMemo(
    () => groupedResults.flatMap((g) => g.items),
    [groupedResults]
  );

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 40);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleSelect = (item: CommandItem) => {
    navigate(item.targetUrl);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (flattenedItems.length > 0) {
          setActiveIndex((prev) => (prev + 1) % flattenedItems.length);
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (flattenedItems.length > 0) {
          setActiveIndex((prev) => (prev - 1 + flattenedItems.length) % flattenedItems.length);
        }
      } else if (e.key === 'Enter') {
        const selected = flattenedItems[activeIndex];
        if (selected) {
          e.preventDefault();
          handleSelect(selected);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, flattenedItems, activeIndex]);

  const getGroupIcon = (group: ResultGroup) => {
    switch (group) {
      case 'Pages':
        return <Compass className="h-4 w-4 text-[#0F766E] dark:text-teal-400" />;
      case 'Publications':
        return <FileText className="h-4 w-4 text-[#4F46E5] dark:text-indigo-400" />;
      case 'Courses':
        return <BookOpen className="h-4 w-4 text-[#D97706] dark:text-amber-400" />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Academic Command Palette"
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700/80 dark:bg-slate-900"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 border-b border-slate-200/80 px-4 py-3.5 dark:border-slate-800">
              <Search className="h-5 w-5 shrink-0 text-[#0F766E] dark:text-teal-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pages, publications, or courses..."
                aria-label="Search pages, publications, or courses"
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100 dark:placeholder:text-slate-500"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search palette"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Grouped Results */}
            <div className="max-h-[60vh] overflow-y-auto p-2.5">
              {groupedResults.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-800">
                    <Search className="h-5 w-5" />
                  </div>
                  <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                    No matching academic records found
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Try searching by page name, publication category, keyword, or course level.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {groupedResults.map((groupSection) => (
                    <div key={groupSection.group}>
                      <div className="flex items-center gap-2 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {getGroupIcon(groupSection.group)}
                        <span>{groupSection.group}</span>
                      </div>
                      <ul className="space-y-1">
                        {groupSection.items.map((item) => {
                          const globalIndex = flattenedItems.findIndex((i) => i.id === item.id);
                          const isSelected = globalIndex === activeIndex;

                          return (
                            <li key={item.id}>
                              <button
                                type="button"
                                onMouseEnter={() => setActiveIndex(globalIndex)}
                                onClick={() => handleSelect(item)}
                                className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                                  isSelected
                                    ? 'bg-teal-50 text-teal-950 dark:bg-teal-950/60 dark:text-teal-100'
                                    : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/60'
                                }`}
                              >
                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-sm font-semibold">{item.title}</p>
                                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                                    {item.subtitle}
                                  </p>
                                </div>
                                <ArrowRight
                                  className={`h-4 w-4 shrink-0 transition-transform ${
                                    isSelected
                                      ? 'translate-x-0.5 text-[#0F766E] dark:text-teal-300'
                                      : 'opacity-40'
                                  }`}
                                />
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Keyboard Hints */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 bg-slate-50/80 px-4 py-2.5 text-[11px] text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-sans font-semibold dark:border-slate-700 dark:bg-slate-800">
                    ↑↓
                  </kbd>
                  Navigate
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="inline-flex items-center rounded border border-slate-300 bg-white px-1.5 py-0.5 font-sans font-semibold dark:border-slate-700 dark:bg-slate-800">
                    <CornerDownLeft className="h-3 w-3" />
                  </kbd>
                  Open
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-sans font-semibold dark:border-slate-700 dark:bg-slate-800">
                    Esc
                  </kbd>
                  Close
                </span>
              </div>
              <span>{flattenedItems.length} results</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
