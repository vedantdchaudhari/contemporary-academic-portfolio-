import { AccentTone } from '../types/portfolio';

export interface AccentStyleSet {
  badge: string;
  surface: string;
  border: string;
  text: string;
  iconBg: string;
  dot: string;
  button: string;
}

export const ACCENT_STYLES: Record<AccentTone, AccentStyleSet> = {
  teal: {
    badge:
      'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-200 dark:border-teal-800/70',
    surface: 'bg-[#F0FDFA] dark:bg-teal-950/25',
    border: 'border-teal-200/80 dark:border-teal-800/60',
    text: 'text-[#0F766E] dark:text-teal-300',
    iconBg: 'bg-teal-600/10 text-[#0F766E] dark:bg-teal-400/15 dark:text-teal-300',
    dot: 'bg-[#0F766E] dark:bg-teal-400',
    button:
      'bg-[#0F766E] hover:bg-teal-800 text-white dark:bg-teal-500 dark:hover:bg-teal-400 dark:text-slate-950',
  },
  indigo: {
    badge:
      'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-200 dark:border-indigo-800/70',
    surface: 'bg-[#EEF2FF] dark:bg-indigo-950/25',
    border: 'border-indigo-200/80 dark:border-indigo-800/60',
    text: 'text-[#4F46E5] dark:text-indigo-300',
    iconBg: 'bg-indigo-600/10 text-[#4F46E5] dark:bg-indigo-400/15 dark:text-indigo-300',
    dot: 'bg-[#4F46E5] dark:bg-indigo-400',
    button:
      'bg-[#4F46E5] hover:bg-indigo-700 text-white dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:text-slate-950',
  },
  coral: {
    badge:
      'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-800/70',
    surface: 'bg-[#FFF1F2] dark:bg-rose-950/25',
    border: 'border-rose-200/80 dark:border-rose-800/60',
    text: 'text-[#E11D48] dark:text-rose-300',
    iconBg: 'bg-rose-600/10 text-[#E11D48] dark:bg-rose-400/15 dark:text-rose-300',
    dot: 'bg-[#E11D48] dark:bg-rose-400',
    button:
      'bg-[#E11D48] hover:bg-rose-700 text-white dark:bg-rose-500 dark:hover:bg-rose-400 dark:text-slate-950',
  },
  amber: {
    badge:
      'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800/70',
    surface: 'bg-[#FFFBEB] dark:bg-amber-950/25',
    border: 'border-amber-200/80 dark:border-amber-800/60',
    text: 'text-[#D97706] dark:text-amber-300',
    iconBg: 'bg-amber-600/10 text-[#D97706] dark:bg-amber-400/15 dark:text-amber-300',
    dot: 'bg-[#D97706] dark:bg-amber-400',
    button:
      'bg-[#D97706] hover:bg-amber-700 text-white dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-slate-950',
  },
};
