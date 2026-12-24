# Contemporary Institutional & Vibrant Research Studio — Academic Portfolio

A modern, multi-page Academic & Professor Portfolio built with React, TypeScript, React Router DOM, Tailwind CSS, Framer Motion, and Lucide React. Designed around a contemporary international research studio aesthetic with full light/dark theme support, a keyboard-driven Command Palette, dynamic breadcrumbs, interactive master-detail research explorer, scholarly publication repository, syllabus preview modals, and validated contact workflow.

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite 6
- **Routing:** React Router DOM v7 (6 primary routes + 404 fallback)
- **Styling:** Tailwind CSS (Mint-Alabaster light theme & Deep Navy dark theme)
- **Motion:** Framer Motion (`AnimatePresence mode="wait"`, shared `layoutId` pills, reduced-motion support)
- **Icons:** Lucide React

## Routes

- `/` — **Home**: Asymmetric split hero, arch-shaped professor portrait frame, editable Academic Impact Overview, featured research & publication previews, and multi-page directory.
- `/about` — **About**: Biography, research interests, interactive Career/Education horizontal milestone switcher, core competency cards, and full-width academic philosophy banner.
- `/research` — **Research**: Filterable research tracks, interactive master-detail studio, dynamic SVG data-flow diagrams, funding agency placeholders, and linked publications.
- `/publications` — **Publications**: Instant search, category & year filters, interactive CSS Publications Per Year bar chart, detail modal, and Copy Citation / Copy DOI actions with toast feedback.
- `/teaching` — **Teaching**: Pedagogical overview, level-filtered course cards (Undergraduate, Postgraduate, Doctoral), interactive Syllabus Preview modal, and mentorship placeholders.
- `/connect` — **Awards & Connect**: Swipeable Achievement Carousel, filterable Certifications gallery with Escape-accessible Lightbox, office hours, scholarly profile links, and a validated frontend-prototype contact form.

## Customizing Content

All editable portfolio content—including professor profile, impact metrics, career/education milestones, research projects, publications, courses, achievements, certifications, and contact links—is centralized in:

```text
src/data/professorData.ts
```

Replace the placeholder strings (`[Placeholder]`, `XX`, `10.XXXX/...`) in `src/data/professorData.ts` with verified academic records before publishing. Numeric values entered in `impactMetrics` automatically activate the animated count-up effect.

## Installation

```bash
npm install
```

## Development Commands

Start the local development server:

```bash
npm run dev
```

Run TypeScript type checking:

```bash
npm run lint
```

## Build Instructions

Generate the production bundle in `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment (GitHub & Vercel)

1. Push this repository to GitHub.
2. Import the repository into [Vercel](https://vercel.com/).
3. Vercel automatically detects Vite (`npm run build` -> output `dist`).
4. `vercel.json` is preconfigured with SPA rewrites (`/(.*) -> /index.html`) so direct visits and browser refreshes on `/about`, `/research`, `/publications`, `/teaching`, and `/connect` resolve cleanly without 404 errors.
