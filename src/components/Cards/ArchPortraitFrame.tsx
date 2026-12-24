import { motion } from 'framer-motion';
import { professorProfile } from '../../data/professorData';
import { ACCENT_STYLES } from '../../styles/accentStyles';

export function ArchPortraitFrame() {
  const badgePositions = [
    'top-8 -left-4 sm:-left-8',
    'top-1/3 -right-4 sm:-right-7',
    'bottom-20 -left-3 sm:-left-7',
    'bottom-6 -right-3 sm:-right-6',
  ];

  return (
    <div className="group relative mx-auto flex w-full max-w-[430px] items-center justify-center py-8">
      {/* Subtle Animated SVG Orbital Rings around Portrait */}
      <motion.svg
        viewBox="0 0 420 460"
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute inset-0 h-full w-full opacity-70 transition-opacity duration-300 group-hover:opacity-100"
      >
        <defs>
          <linearGradient id="orbitalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0F766E" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#4F46E5" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#E11D48" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        <circle
          cx="210"
          cy="230"
          r="192"
          fill="none"
          stroke="url(#orbitalGrad)"
          strokeWidth="1.25"
          strokeDasharray="8 10"
        />
        <circle cx="210" cy="38" r="4.5" fill="#0F766E" />
        <circle cx="388" cy="296" r="4" fill="#4F46E5" />
        <circle cx="44" cy="144" r="3.5" fill="#D97706" />
      </motion.svg>

      {/* Counter-rotating inner fine orbit */}
      <motion.svg
        viewBox="0 0 420 460"
        aria-hidden="true"
        animate={{ rotate: -360 }}
        transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
      >
        <circle
          cx="210"
          cy="230"
          r="164"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 14"
          className="text-indigo-400/70 dark:text-indigo-500/50"
        />
        <circle cx="210" cy="394" r="3.5" fill="#E11D48" />
      </motion.svg>

      {/* Abstract Geometric Backdrop Shapes */}
      <div
        aria-hidden="true"
        className="bg-institutional-dots absolute -top-1 -right-2 h-44 w-44 rounded-3xl opacity-75 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-3 -left-4 h-36 w-36 rounded-full bg-teal-400/15 blur-2xl dark:bg-teal-500/20"
      />

      {/* Arch-Shaped Institutional Portrait Container with Layered Mask Reveal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-[286px] sm:w-[322px]"
      >
        {/* Layered offset arch shadow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-3 translate-y-3 rounded-t-full rounded-b-[2rem] border-2 border-teal-600/20 bg-[#F0FDFA] transition-transform duration-300 group-hover:translate-x-4 group-hover:translate-y-4 dark:border-teal-400/20 dark:bg-teal-950/30"
        />

        {/* Animated Gradient Stroke around Arch Frame */}
        <div className="animated-gradient-border relative rounded-t-full rounded-b-[2rem] bg-gradient-to-b from-[#EEF2FF] via-white to-[#F0FDFA] p-3 shadow-institutional dark:from-slate-800 dark:via-slate-900 dark:to-teal-950/40 dark:shadow-institutional-dark">
          {/* Layered Image-Mask Reveal Wrapper */}
          <motion.div
            initial={{ clipPath: 'inset(100% 0% 0% 0% round 999px 999px 22px 22px)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0% round 999px 999px 22px 22px)' }}
            transition={{ duration: 0.72, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full rounded-b-[1.35rem] bg-gradient-to-br from-slate-100 via-teal-50/70 to-indigo-50 dark:from-slate-800 dark:via-slate-900 dark:to-indigo-950/60"
          >
            {professorProfile.portraitImageUrl ? (
              <img
                src={professorProfile.portraitImageUrl}
                alt={professorProfile.portraitAlt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            ) : (
              /* Custom Editorial-Free Institutional Portrait Vector Placeholder */
              <div className="flex h-full w-full flex-col items-center justify-between p-6 text-center">
                <div className="mt-4 flex items-center gap-2 rounded-full border border-teal-200/80 bg-white/85 px-3 py-1 text-[11px] font-semibold text-[#0F766E] shadow-sm dark:border-teal-800/60 dark:bg-slate-900/85 dark:text-teal-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0F766E] dark:bg-teal-400" />
                  <span>PORTRAIT PLACEHOLDER</span>
                </div>

                <svg
                  viewBox="0 0 220 220"
                  className="h-48 w-48 text-[#0F766E] transition-transform duration-500 group-hover:scale-105 dark:text-teal-300"
                  role="img"
                  aria-label={professorProfile.portraitAlt}
                >
                  <defs>
                    <linearGradient id="archGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#0F766E" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#4F46E5" stopOpacity="0.22" />
                    </linearGradient>
                  </defs>
                  <circle cx="110" cy="110" r="94" fill="url(#archGrad)" />
                  <circle
                    cx="110"
                    cy="110"
                    r="82"
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity="0.28"
                    strokeDasharray="5 5"
                  />
                  <circle cx="110" cy="84" r="30" fill="currentColor" fillOpacity="0.84" />
                  <path
                    d="M52 178c6-30 28-46 58-46s52 16 58 46"
                    fill="currentColor"
                    fillOpacity="0.84"
                  />
                  <path
                    d="M96 135l14 20 14-20"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <div className="w-full rounded-xl border border-slate-200/80 bg-white/90 px-3 py-2 backdrop-blur-sm dark:border-slate-700/80 dark:bg-slate-900/90">
                  <p className="font-display text-xs font-bold text-slate-900 dark:text-slate-100">
                    {professorProfile.monogram} • Faculty Studio
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Set portraitImageUrl in professorData.ts
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Floating Discipline Badges */}
        {professorProfile.disciplineBadges.slice(0, 4).map((badge, idx) => {
          const style = ACCENT_STYLES[badge.accent];
          return (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -2, scale: 1.03 }}
              transition={{ duration: 0.35, delay: 0.3 + idx * 0.09 }}
              className={`absolute z-20 hidden sm:flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold shadow-md backdrop-blur-md ${style.badge} ${badgePositions[idx]}`}
            >
              <span className={`h-2 w-2 rounded-full ${style.dot}`} />
              <span>{badge.label}</span>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
