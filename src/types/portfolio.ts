export type AccentTone = 'teal' | 'indigo' | 'coral' | 'amber';

export interface ImpactMetric {
  id: string;
  label: string;
  /**
   * Supply a numeric value (e.g. 42) to trigger the animated count-up,
   * or leave as a placeholder string such as "XX" or "Add Value".
   */
  value: number | string;
  suffix?: string;
  helperText: string;
  accent: AccentTone;
}

export interface ProfessorProfile {
  monogram: string;
  name: string;
  titlePrefix: string;
  designation: string;
  department: string;
  institution: string;
  heroHeadline: string;
  heroSubheadline: string;
  missionStatement: string;
  portraitImageUrl?: string;
  portraitAlt: string;
  disciplineBadges: { label: string; accent: AccentTone }[];
  biography: string[];
  academicBackgroundSummary: string;
  researchInterests: string[];
  academicPhilosophy: {
    headline: string;
    quote: string;
    pillars: { title: string; description: string }[];
  };
  impactMetrics: ImpactMetric[];
  coreCompetencies: Competency[];
}

export interface Competency {
  id: string;
  title: string;
  category: string;
  description: string;
  accent: AccentTone;
  skills: string[];
}

export interface Education {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  duration: string;
  description: string;
  highlights: string[];
}

export interface Experience {
  id: string;
  designation: string;
  department: string;
  institution: string;
  location: string;
  duration: string;
  description: string;
  highlights: string[];
}

export interface ResearchArea {
  id: string;
  title: string;
  shortTag: string;
  summary: string;
  accent: AccentTone;
}

export interface ResearchDiagramNode {
  stage: string;
  label: string;
  detail: string;
}

export interface ResearchProject {
  id: string;
  areaId: string;
  title: string;
  category: string;
  status: string;
  accent: AccentTone;
  description: string;
  objectives: string[];
  methodology: string;
  toolsAndTechnologies: string[];
  fundingAgency: string;
  outcomes: string[];
  relatedPublicationIds: string[];
  liveDemoUrl?: string;
  paperUrl?: string;
  diagramFlow: ResearchDiagramNode[];
}

export type PublicationCategory =
  | 'Journals'
  | 'Conferences'
  | 'Books'
  | 'Book Chapters';

export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  yearLabel?: string;
  doi: string;
  category: PublicationCategory;
  abstract: string;
  keywords: string[];
  citation: string;
  paperUrl?: string;
}

export type CourseLevel = 'Undergraduate' | 'Postgraduate' | 'Doctoral';

export interface SyllabusModule {
  moduleNumber: string;
  title: string;
  topics: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  level: CourseLevel;
  department: string;
  term: string;
  shortDescription: string;
  overview: string;
  tags: string[];
  syllabusModules: SyllabusModule[];
  learningOutcomes: string[];
  teachingMethodology: string;
}

export interface MentorshipArea {
  id: string;
  title: string;
  countPlaceholder: string;
  description: string;
  focusPoints: string[];
  accent: AccentTone;
}

export interface TeachingOverview {
  philosophyTitle: string;
  philosophyDescription: string;
  academicPrograms: {
    level: CourseLevel;
    programName: string;
    description: string;
  }[];
  methodologyPillars: {
    title: string;
    description: string;
  }[];
  learningOutcomeHighlights: string[];
  mentorshipAreas: MentorshipArea[];
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  year: string;
  category: string;
  description: string;
  accent: AccentTone;
  linkedCertificationId?: string;
}

export type CertificationCategory =
  | 'Academic Honors'
  | 'Research Grants'
  | 'Professional Certifications'
  | 'Institutional Leadership';

export interface Certification {
  id: string;
  title: string;
  issuingOrganization: string;
  date: string;
  category: CertificationCategory;
  credentialId: string;
  description: string;
  accent: AccentTone;
}

export interface AcademicSocialLinks {
  googleScholar: string;
  orcid: string;
  scopus: string;
  linkedin: string;
}

export interface ContactInformation {
  institutionalEmail: string;
  officeLocation: string;
  officeHours: string;
  department: string;
  institution: string;
  campusAddress: string;
  inquiryNote: string;
  socialLinks: AcademicSocialLinks;
}
