/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Outfit"', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        alabaster: '#F8FAFC',
        mint: {
          soft: '#F0FDFA',
          deep: '#0F766E',
        },
        indigoSoft: '#EEF2FF',
        roseSoft: '#FFF1F2',
        amberSoft: '#FFFBEB',
        institutional: {
          teal: '#0F766E',
          indigo: '#4F46E5',
          coral: '#E11D48',
          amber: '#D97706',
          navy: '#0B1120',
          slate: '#131C31',
        },
      },
      boxShadow: {
        institutional:
          '0 10px 30px -10px rgba(15, 118, 110, 0.12), 0 4px 12px -4px rgba(15, 23, 42, 0.06)',
        'institutional-dark':
          '0 14px 36px -12px rgba(2, 6, 23, 0.65), 0 0 0 1px rgba(148, 163, 184, 0.1)',
      },
    },
  },
  plugins: [],
};
