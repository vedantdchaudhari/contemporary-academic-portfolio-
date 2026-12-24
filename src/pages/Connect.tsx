import { FormEvent, useMemo, useState } from 'react';
import { AnimatePresence, motion, PanInfo } from 'framer-motion';
import {
  AlertCircle,
  Award,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Eye,
  Info,
  Layers,
  Mail,
  MapPin,
  Send,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import {
  achievements,
  certifications,
  contactInformation,
} from '../data/professorData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { ACCENT_STYLES } from '../styles/accentStyles';
import { Certification, CertificationCategory } from '../types/portfolio';
import { CertificateLightbox } from '../components/Modals/CertificateLightbox';
import { MaskedHeading } from '../components/Effects/MaskedHeading';
import { SpotlightCard } from '../components/Effects/SpotlightCard';

const CERT_CATEGORIES: ('All' | CertificationCategory)[] = [
  'All',
  'Academic Honors',
  'Research Grants',
  'Professional Certifications',
  'Institutional Leadership',
];

const INQUIRY_CATEGORIES = [
  'Research Collaboration',
  'Ph.D. / Postgraduate Supervision',
  'Invited Talk / Keynote',
  'Course / Academic Advising',
  'Institutional / Media Inquiry',
];

interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  category: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function Connect() {
  useDocumentTitle('Awards & Connect');

  // Achievement Category & 3D Showcase state
  const achievementCategories = useMemo(
    () => ['All', ...Array.from(new Set(achievements.map((a) => a.category)))],
    []
  );
  const [selectedAchCategory, setSelectedAchCategory] = useState<string>('All');
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [awardExpanded, setAwardExpanded] = useState(false);

  // Certifications Filter + Lightbox state
  const [certCategory, setCertCategory] = useState<'All' | CertificationCategory>('All');
  const [activeCertificate, setActiveCertificate] = useState<Certification | null>(null);

  // Contact Form state
  const [formValues, setFormValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    subject: '',
    category: INQUIRY_CATEGORIES[0],
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<ContactFormValues | null>(null);

  const visibleAchievements = useMemo(() => {
    if (selectedAchCategory === 'All') return achievements;
    return achievements.filter((a) => a.category === selectedAchCategory);
  }, [selectedAchCategory]);

  const safeCarouselIndex = Math.min(carouselIndex, Math.max(visibleAchievements.length - 1, 0));
  const activeAchievement = visibleAchievements[safeCarouselIndex] ?? achievements[0];

  const filteredCertifications = useMemo(() => {
    if (certCategory === 'All') return certifications;
    return certifications.filter((c) => c.category === certCategory);
  }, [certCategory]);

  const stackCertificates = useMemo(() => certifications.slice(0, 3), []);

  const handleAchievementCategoryChange = (cat: string) => {
    setSelectedAchCategory(cat);
    setCarouselIndex(0);
    setAwardExpanded(false);
  };

  const handlePrevAchievement = () => {
    setCarouselIndex(
      (prev) => (prev - 1 + visibleAchievements.length) % visibleAchievements.length
    );
    setAwardExpanded(false);
  };

  const handleNextAchievement = () => {
    setCarouselIndex((prev) => (prev + 1) % visibleAchievements.length);
    setAwardExpanded(false);
  };

  const handleCarouselDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -50) {
      handleNextAchievement();
    } else if (info.offset.x > 50) {
      handlePrevAchievement();
    }
  };

  const openLinkedCertificate = (certId?: string) => {
    const match =
      certifications.find((c) => c.id === certId) ?? certifications[0] ?? null;
    setActiveCertificate(match);
  };

  const validateForm = (): ContactFormErrors => {
    const nextErrors: ContactFormErrors = {};
    if (!formValues.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!formValues.email.trim()) {
      nextErrors.email = 'Please provide an email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email.trim())) {
      nextErrors.email = 'Please enter a valid email address format.';
    }
    if (!formValues.subject.trim()) {
      nextErrors.subject = 'Please specify a concise inquiry subject.';
    }
    if (!formValues.message.trim()) {
      nextErrors.message = 'Please include your inquiry message.';
    } else if (formValues.message.trim().length < 15) {
      nextErrors.message = 'Please provide at least 15 characters for context.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmittedRecord(null);
      return;
    }
    setSubmittedRecord({ ...formValues });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
      {/* Page Header */}
      <section className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-[#FFF1F2] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#E11D48] dark:border-rose-800/70 dark:bg-rose-950/60 dark:text-rose-300">
          <Trophy className="h-3.5 w-3.5" />
          <span>Academic Recognition & Contact</span>
        </div>
        <MaskedHeading
          as="h1"
          className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
        >
          Awards, Certifications & Connect
        </MaskedHeading>
        <p className="max-w-3xl text-base text-slate-600 dark:text-slate-300">
          Explore the interactive 3D award stage, overlapping credential stack, office hours, and
          validated institutional inquiry form.
        </p>
      </section>

      {/* INTERACTIVE 3D AWARD SHOWCASE (No 3D Flip Cards) */}
      <section aria-label="Interactive 3D Award Showcase" className="space-y-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E] dark:text-teal-300">
              Honors Showcase
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
              Academic Distinctions & Awards
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Achievement Category Switcher */}
            <div
              role="group"
              aria-label="Filter achievements by category"
              className="inline-flex flex-wrap gap-1 rounded-2xl border border-slate-200 bg-white p-1 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              {achievementCategories.map((cat) => {
                const isActive = selectedAchCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleAchievementCategoryChange(cat)}
                    aria-pressed={isActive}
                    className={`relative z-10 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'text-white dark:text-slate-950'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="achievementCategoryPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-xl bg-[#0F766E] dark:bg-teal-400"
                      />
                    )}
                    {cat}
                  </button>
                );
              })}
            </div>

            {visibleAchievements.length > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevAchievement}
                  aria-label="Previous achievement"
                  className="btn-depth inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:border-teal-300 hover:text-[#0F766E] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNextAchievement}
                  aria-label="Next achievement"
                  className="btn-depth inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:border-teal-300 hover:text-[#0F766E] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Perspective 3D Depth Stage */}
        <div className="relative [perspective:1200px]">
          <SpotlightCard
            accent={activeAchievement.accent}
            animatedBorder
            className="rounded-3xl bg-white p-5 shadow-institutional sm:p-8 dark:bg-slate-900/95 dark:shadow-institutional-dark"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeAchievement.id}
                drag={visibleAchievements.length > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={handleCarouselDragEnd}
                initial={{ opacity: 0, rotateY: 8, scale: 0.97 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={{ opacity: 0, rotateY: -8, scale: 0.97 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="grid cursor-grab active:cursor-grabbing grid-cols-1 items-center gap-8 md:grid-cols-12"
              >
                {/* Animated Trophy-Inspired Illustration Panel */}
                <div
                  className={`group md:col-span-4 flex flex-col items-center justify-center rounded-2xl border p-8 text-center ${ACCENT_STYLES[activeAchievement.accent].border} ${ACCENT_STYLES[activeAchievement.accent].surface}`}
                >
                  <div className="relative flex h-28 w-28 items-center justify-center">
                    {/* Subtle SVG Halo Rays */}
                    <motion.svg
                      viewBox="0 0 120 120"
                      aria-hidden="true"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
                      className={`absolute inset-0 h-full w-full opacity-50 ${ACCENT_STYLES[activeAchievement.accent].text}`}
                    >
                      <circle
                        cx="60"
                        cy="60"
                        r="54"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.25"
                        strokeDasharray="4 8"
                      />
                    </motion.svg>

                    <motion.div
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                      className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-white p-5 shadow-md dark:bg-slate-900"
                    >
                      <Trophy
                        className={`h-11 w-11 ${ACCENT_STYLES[activeAchievement.accent].text}`}
                      />
                      <span
                        className={`absolute -top-2 -right-2 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold text-white ${ACCENT_STYLES[activeAchievement.accent].dot}`}
                      >
                        {activeAchievement.year}
                      </span>
                    </motion.div>
                  </div>
                  <span className="mt-4 font-mono text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    {activeAchievement.category}
                  </span>
                </div>

                {/* Expandable Active Achievement Spotlight Details */}
                <div className="md:col-span-8 space-y-4">
                  <span
                    className={`inline-flex rounded-full border px-3 py-1 text-xs font-bold ${ACCENT_STYLES[activeAchievement.accent].badge}`}
                  >
                    Honor {safeCarouselIndex + 1} of {visibleAchievements.length}
                  </span>

                  <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {activeAchievement.title}
                  </h3>
                  <p className="text-sm font-semibold text-[#4F46E5] dark:text-indigo-300">
                    {activeAchievement.organization} • {activeAchievement.year}
                  </p>
                  <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                    {activeAchievement.description}
                  </p>

                  {/* Expandable Spotlight Detail Panel */}
                  <AnimatePresence initial={false}>
                    {awardExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24 }}
                        className="overflow-hidden"
                      >
                        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/90 p-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
                          <p className="font-bold text-slate-800 dark:text-slate-100">
                            Editable Citation & Committee Context
                          </p>
                          <p className="mt-1">
                            Update the award title, conferring society, year, and citation summary
                            directly inside <code className="font-mono">src/data/professorData.ts</code>{' '}
                            under <code className="font-mono">achievements</code>.
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        openLinkedCertificate(activeAchievement.linkedCertificationId)
                      }
                      className={`btn-depth inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${ACCENT_STYLES[activeAchievement.accent].button}`}
                    >
                      <Eye className="h-4 w-4" />
                      <span>Preview Certificate</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setAwardExpanded((prev) => !prev)}
                      aria-expanded={awardExpanded}
                      className="btn-depth inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-teal-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      <span>{awardExpanded ? 'Hide Context' : 'Expand Details'}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          awardExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Horizontal Selector Strip & Dots */}
            {visibleAchievements.length > 1 && (
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  {visibleAchievements.map((ach, idx) => (
                    <button
                      key={ach.id}
                      type="button"
                      onClick={() => {
                        setCarouselIndex(idx);
                        setAwardExpanded(false);
                      }}
                      aria-label={`Select achievement ${idx + 1}: ${ach.title}`}
                      className={`h-2.5 rounded-full transition-all ${
                        idx === safeCarouselIndex
                          ? 'w-8 bg-[#0F766E] dark:bg-teal-400'
                          : 'w-2.5 bg-slate-300 hover:bg-slate-400 dark:bg-slate-700'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Swipe horizontally on mobile or use arrows to cycle awards.
                </p>
              </div>
            )}
          </SpotlightCard>
        </div>
      </section>

      {/* OVERLAPPING CERTIFICATE STACK + FILTERABLE GALLERY */}
      <section aria-label="Certifications Gallery" className="space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#4F46E5] dark:text-indigo-300">
              Verified Credentials
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
              Certifications & Fellowships Gallery
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter certifications by category"
            className="flex flex-wrap gap-2"
          >
            {CERT_CATEGORIES.map((cat) => {
              const active = certCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCertCategory(cat)}
                  aria-pressed={active}
                  className={`btn-depth rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[#4F46E5] text-white shadow-sm dark:bg-indigo-400 dark:text-slate-950'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Overlapping Certificate-Stack Presentation */}
        <div className="rounded-3xl border border-indigo-200/70 bg-[#EEF2FF]/45 p-6 dark:border-indigo-900/50 dark:bg-indigo-950/20">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4F46E5] dark:text-indigo-300">
              <Layers className="h-4 w-4" />
              <span>Highlighted Credential Stack (Click any certificate to inspect)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-0 [perspective:1200px]">
            {stackCertificates.map((cert, idx) => {
              const style = ACCENT_STYLES[cert.accent];
              const overlapOffsets = [
                'md:translate-x-2 md:-rotate-1',
                'md:z-10 md:-translate-y-1',
                'md:-translate-x-2 md:rotate-1',
              ];

              return (
                <motion.button
                  key={cert.id}
                  type="button"
                  onClick={() => setActiveCertificate(cert)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  whileHover={{ y: -8, scale: 1.03, rotate: 0, zIndex: 30 }}
                  transition={{ duration: 0.28, delay: idx * 0.08 }}
                  className={`relative flex flex-col justify-between rounded-2xl border bg-white p-5 text-left shadow-institutional transition-shadow hover:shadow-2xl dark:bg-slate-900 dark:shadow-institutional-dark ${style.border} ${overlapOffsets[idx] ?? ''}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-mono text-[10px] font-bold uppercase ${style.text}`}>
                      {cert.credentialId}
                    </span>
                    <ShieldCheck className={`h-4 w-4 ${style.text}`} />
                  </div>
                  <h3 className="mt-3 font-display text-sm font-bold text-slate-900 line-clamp-2 dark:text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {cert.issuingOrganization}
                  </p>
                  <div className="mt-4 flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    <span>{cert.date}</span>
                    <span className={`inline-flex items-center gap-1 ${style.text}`}>
                      <Eye className="h-3 w-3" /> Preview
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Full Filterable Grid with Hover Zoom & Perspective */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 [perspective:1200px]">
          {filteredCertifications.map((cert, idx) => {
            const style = ACCENT_STYLES[cert.accent];
            return (
              <motion.button
                key={cert.id}
                type="button"
                onClick={() => setActiveCertificate(cert)}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4, scale: 1.015 }}
                transition={{ duration: 0.24, delay: idx * 0.04 }}
                className={`group flex flex-col justify-between rounded-2xl border bg-white p-5 text-left shadow-sm transition-shadow hover:shadow-institutional dark:bg-slate-900/90 dark:hover:shadow-institutional-dark ${style.border}`}
              >
                <div className="w-full">
                  {/* Certificate Preview Thumbnail with Hover Zoom */}
                  <div
                    className={`relative mb-4 flex h-32 items-center justify-center overflow-hidden rounded-xl border ${style.border} ${style.surface}`}
                  >
                    <div className="bg-institutional-dots absolute inset-0 opacity-35 transition-transform duration-300 group-hover:scale-110" />
                    <div className="relative z-10 flex flex-col items-center gap-1.5 text-center px-3 transition-transform duration-300 group-hover:scale-105">
                      <ShieldCheck className={`h-8 w-8 ${style.text}`} />
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                        {cert.credentialId}
                      </span>
                    </div>
                    <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-lg bg-white/95 px-2.5 py-1 text-[10px] font-bold text-slate-700 shadow-sm opacity-0 transition-opacity group-hover:opacity-100 dark:bg-slate-900/95 dark:text-slate-200">
                      <Eye className="h-3 w-3" />
                      Full Preview
                    </span>
                  </div>

                  <span
                    className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${style.badge}`}
                  >
                    {cert.category}
                  </span>
                  <h3 className="mt-2.5 font-display text-base font-bold leading-snug text-slate-900 dark:text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {cert.issuingOrganization}
                  </p>
                </div>

                <div className="mt-4 flex w-full items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <span>Issued: {cert.date}</span>
                  <span className={`inline-flex items-center gap-1 ${style.text}`}>
                    <Award className="h-3.5 w-3.5" />
                    Open Lightbox
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* ACADEMIC INQUIRY & OFFICE HOURS + CONTACT FORM */}
      <section
        aria-label="Academic Inquiry and Office Hours"
        className="grid grid-cols-1 gap-8 lg:grid-cols-12"
      >
        {/* Left: Office Hours & Academic Links */}
        <div className="lg:col-span-5 space-y-5">
          <SpotlightCard
            accent="teal"
            className="rounded-3xl border border-teal-200/80 bg-[#F0FDFA]/70 p-6 shadow-sm space-y-5 dark:border-teal-800/60 dark:bg-teal-950/25"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0F766E] dark:text-teal-300">
                Institutional Office
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                Office Hours & Academic Links
              </h2>
            </div>

            <div className="space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 shrink-0 mt-1 text-[#0F766E] dark:text-teal-400" />
                <div>
                  <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
                    Institutional Email
                  </p>
                  <a
                    href={`mailto:${contactInformation.institutionalEmail}`}
                    className="font-semibold text-slate-900 hover:text-[#0F766E] dark:text-slate-100 dark:hover:text-teal-300"
                  >
                    {contactInformation.institutionalEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Building2 className="h-4 w-4 shrink-0 mt-1 text-[#4F46E5] dark:text-indigo-400" />
                <div>
                  <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
                    Department & Institution
                  </p>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">
                    {contactInformation.department}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {contactInformation.institution}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 shrink-0 mt-1 text-[#E11D48] dark:text-rose-400" />
                <div>
                  <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
                    Office Location
                  </p>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">
                    {contactInformation.officeLocation}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {contactInformation.campusAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 shrink-0 mt-1 text-[#D97706] dark:text-amber-400" />
                <div>
                  <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
                    Office Hours
                  </p>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">
                    {contactInformation.officeHours}
                  </p>
                </div>
              </div>
            </div>

            <p className="rounded-xl border border-teal-200/80 bg-white/80 p-3.5 text-xs leading-relaxed text-slate-600 dark:border-teal-800/50 dark:bg-slate-900/80 dark:text-slate-300">
              {contactInformation.inquiryNote}
            </p>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              {[
                { label: 'Google Scholar', href: contactInformation.socialLinks.googleScholar },
                { label: 'ORCID', href: contactInformation.socialLinks.orcid },
                { label: 'Scopus', href: contactInformation.socialLinks.scopus },
                { label: 'LinkedIn', href: contactInformation.socialLinks.linkedin },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-depth inline-flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-teal-300 hover:text-[#0F766E] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  <span>{link.label}</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                </a>
              ))}
            </div>
          </SpotlightCard>
        </div>

        {/* Right: Validated Contact Form (Frontend Prototype) */}
        <div className="lg:col-span-7 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900/95">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Academic Inquiry Form
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Complete the structured form below with validation checks.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-[#FFFBEB] px-3 py-1 text-[11px] font-bold text-[#D97706] dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-300">
              <Info className="h-3.5 w-3.5" />
              Frontend Prototype
            </span>
          </div>

          <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50 px-4 py-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
            <strong>Prototype Notice:</strong> This form validates your inquiry locally in the
            browser. No backend server is connected, so submitting does not transmit email over a
            network.
          </div>

          {submittedRecord && (
            <div
              role="status"
              className="mt-5 rounded-2xl border border-teal-300 bg-[#F0FDFA] p-4 text-sm text-teal-950 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-100"
            >
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-[#0F766E] dark:text-teal-400" />
                <div className="space-y-1">
                  <p className="font-display font-bold">
                    Inquiry Validated Locally (Prototype Preview)
                  </p>
                  <p className="text-xs leading-relaxed opacity-90">
                    Thank you, <strong>{submittedRecord.name}</strong>. Your{' '}
                    <strong>{submittedRecord.category}</strong> inquiry ("{submittedRecord.subject}")
                    passed all validation checks. Because this is a static frontend prototype without
                    backend email integration, no message was delivered—connect a backend endpoint or
                    email service (e.g., Formspree / serverless API) for live delivery.
                  </p>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={formValues.name}
                  onChange={(e) => {
                    setFormValues((v) => ({ ...v, name: e.target.value }));
                    if (errors.name) setErrors((err) => ({ ...err, name: undefined }));
                  }}
                  placeholder="Dr. / Prof. / Scholar Name"
                  aria-invalid={Boolean(errors.name)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F766E] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
                {errors.name && (
                  <p className="mt-1 flex items-center gap-1 text-xs font-medium text-[#E11D48] dark:text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={formValues.email}
                  onChange={(e) => {
                    setFormValues((v) => ({ ...v, email: e.target.value }));
                    if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
                  }}
                  placeholder="name@institution.edu"
                  aria-invalid={Boolean(errors.email)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F766E] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
                {errors.email && (
                  <p className="mt-1 flex items-center gap-1 text-xs font-medium text-[#E11D48] dark:text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-category"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Inquiry Category
                </label>
                <select
                  id="contact-category"
                  value={formValues.category}
                  onChange={(e) =>
                    setFormValues((v) => ({ ...v, category: e.target.value }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F766E] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  {INQUIRY_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={formValues.subject}
                  onChange={(e) => {
                    setFormValues((v) => ({ ...v, subject: e.target.value }));
                    if (errors.subject) setErrors((err) => ({ ...err, subject: undefined }));
                  }}
                  placeholder="Concise inquiry topic"
                  aria-invalid={Boolean(errors.subject)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F766E] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
                {errors.subject && (
                  <p className="mt-1 flex items-center gap-1 text-xs font-medium text-[#E11D48] dark:text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.subject}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={formValues.message}
                onChange={(e) => {
                  setFormValues((v) => ({ ...v, message: e.target.value }));
                  if (errors.message) setErrors((err) => ({ ...err, message: undefined }));
                }}
                placeholder="Share your research context, timeline, or academic question..."
                aria-invalid={Boolean(errors.message)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F766E] focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
              {errors.message && (
                <p className="mt-1 flex items-center gap-1 text-xs font-medium text-[#E11D48] dark:text-rose-400">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="submit"
                className="btn-depth inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
              >
                <Send className="h-4 w-4" />
                <span>Validate & Preview Inquiry</span>
              </button>

              <a
                href={`mailto:${contactInformation.institutionalEmail}?subject=${encodeURIComponent(
                  formValues.subject || 'Academic Inquiry'
                )}`}
                className="text-xs font-semibold text-[#4F46E5] hover:underline dark:text-indigo-300"
              >
                Or compose in default email client →
              </a>
            </div>
          </form>
        </div>
      </section>

      <CertificateLightbox
        certification={activeCertificate}
        certifications={certifications}
        onSelectCertification={setActiveCertificate}
        onClose={() => setActiveCertificate(null)}
      />
    </div>
  );
}
