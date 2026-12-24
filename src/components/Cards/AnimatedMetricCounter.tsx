import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ImpactMetric } from '../../types/portfolio';
import { ACCENT_STYLES } from '../../styles/accentStyles';

interface AnimatedMetricCounterProps {
  metric: ImpactMetric;
  index: number;
}

export function AnimatedMetricCounter({ metric, index }: AnimatedMetricCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const isNumeric = typeof metric.value === 'number' && Number.isFinite(metric.value);
  const targetNumber = isNumeric ? (metric.value as number) : 0;

  const [displayNumber, setDisplayNumber] = useState<number>(0);

  useEffect(() => {
    if (!isInView || !isNumeric) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayNumber(targetNumber);
      return;
    }

    const durationMs = 900;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayNumber(Math.round(targetNumber * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, isNumeric, targetNumber]);

  const accent = ACCENT_STYLES[metric.accent];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      className={`group relative overflow-hidden rounded-2xl border bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-institutional dark:bg-slate-900/90 dark:hover:shadow-institutional-dark ${accent.border}`}
    >
      <div className={`absolute top-0 left-0 right-0 h-1 ${accent.dot}`} />
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {metric.label}
        </span>
        <span className={`h-2.5 w-2.5 rounded-full ${accent.dot}`} />
      </div>

      <div className="mt-3 flex items-baseline gap-1.5">
        <span className={`font-display text-3xl font-extrabold tracking-tight sm:text-4xl ${accent.text}`}>
          {isNumeric ? `${displayNumber}${metric.suffix ?? ''}` : metric.value}
        </span>
      </div>

      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{metric.helperText}</p>
    </motion.div>
  );
}
