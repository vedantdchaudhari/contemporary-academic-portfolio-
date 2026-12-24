import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3 } from 'lucide-react';
import { Publication } from '../../types/portfolio';

interface PublicationsYearChartProps {
  publications: Publication[];
  selectedYear: string;
  onSelectYear: (year: string) => void;
}

export function PublicationsYearChart({
  publications,
  selectedYear,
  onSelectYear,
}: PublicationsYearChartProps) {
  const [hoveredYear, setHoveredYear] = useState<number | null>(null);

  const yearStats = useMemo(() => {
    const map = new Map<number, { year: number; count: number; breakdown: Record<string, number> }>();
    for (const pub of publications) {
      const existing = map.get(pub.year) ?? {
        year: pub.year,
        count: 0,
        breakdown: {},
      };
      existing.count += 1;
      existing.breakdown[pub.category] = (existing.breakdown[pub.category] ?? 0) + 1;
      map.set(pub.year, existing);
    }
    return Array.from(map.values()).sort((a, b) => a.year - b.year);
  }, [publications]);

  const maxCount = Math.max(...yearStats.map((s) => s.count), 1);

  return (
    <section
      aria-label="Publications per year bar chart"
      className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900/90"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600/10 text-[#4F46E5] dark:bg-indigo-400/15 dark:text-indigo-300">
            <BarChart3 className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Publications Per Year (Template Distribution)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Click a bar to filter repository by year. Hover for category breakdown.
            </p>
          </div>
        </div>
        {selectedYear !== 'All' && (
          <button
            type="button"
            onClick={() => onSelectYear('All')}
            className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:border-teal-300 hover:text-[#0F766E] dark:border-slate-700 dark:text-slate-300"
          >
            Clear Year Filter
          </button>
        )}
      </div>

      <div
        role="img"
        aria-label={`Bar chart showing ${publications.length} template publications across ${yearStats.length} years`}
        className="grid grid-cols-2 gap-4 sm:flex sm:items-end sm:justify-around sm:gap-6 pt-6 pb-2 min-h-[200px]"
      >
        {yearStats.map((stat, idx) => {
          const heightPercent = Math.max(Math.round((stat.count / maxCount) * 100), 18);
          const isSelected = selectedYear === String(stat.year);
          const isHovered = hoveredYear === stat.year;
          const breakdownEntries = Object.entries(stat.breakdown);

          return (
            <div
              key={stat.year}
              className="relative flex flex-col items-center gap-2 sm:flex-1 max-w-[110px]"
              onMouseEnter={() => setHoveredYear(stat.year)}
              onMouseLeave={() => setHoveredYear(null)}
            >
              {/* Hover / Focus Tooltip */}
              {isHovered && (
                <div
                  role="tooltip"
                  className="pointer-events-none absolute -top-14 z-20 w-40 rounded-xl border border-slate-200 bg-slate-900 px-3 py-2 text-center text-[11px] text-white shadow-lg dark:border-slate-700 dark:bg-slate-800"
                >
                  <p className="font-bold">
                    {stat.year}: {stat.count} {stat.count === 1 ? 'record' : 'records'}
                  </p>
                  <p className="mt-0.5 text-slate-300 truncate">
                    {breakdownEntries.map(([cat, c]) => `${cat}: ${c}`).join(', ')}
                  </p>
                </div>
              )}

              {/* Bar Container */}
              <button
                type="button"
                onClick={() =>
                  onSelectYear(isSelected ? 'All' : String(stat.year))
                }
                aria-pressed={isSelected}
                aria-label={`Year ${stat.year}: ${stat.count} publications. Click to filter.`}
                className="group flex h-36 w-full items-end justify-center rounded-xl bg-slate-100/80 p-2 transition-colors hover:bg-slate-200/70 dark:bg-slate-800/70 dark:hover:bg-slate-800"
              >
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${heightPercent}%` }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex w-full max-w-[44px] items-start justify-center rounded-lg pt-1.5 text-xs font-bold text-white transition-all ${
                    isSelected
                      ? 'bg-[#0F766E] ring-2 ring-teal-300 dark:bg-teal-400 dark:text-slate-950 dark:ring-teal-500/50'
                      : 'bg-gradient-to-t from-[#4F46E5] to-[#0F766E] group-hover:brightness-110'
                  }`}
                >
                  <span>{stat.count}</span>
                </motion.div>
              </button>

              <span
                className={`font-display text-xs font-bold ${
                  isSelected
                    ? 'text-[#0F766E] dark:text-teal-300'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {stat.year}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
