import {
  Achievement,
  Certification,
  ContactInformation,
  Course,
  Education,
  Experience,
  ProfessorProfile,
  Publication,
  ResearchArea,
  ResearchProject,
  TeachingOverview,
} from '../types/portfolio';

/**
 * CENTRALIZED ACADEMIC PORTFOLIO DATA
 * ---------------------------------------------------------------------------
 * Edit this single file to customize all content across all six pages.
 * All metrics, publication records, courses, and credentials currently use
 * clearly marked editable placeholders—replace them with verified data.
 */

export const professorProfile: ProfessorProfile = {
  monogram: 'AR',
  name: '[Professor Name Placeholder]',
  titlePrefix: 'Academic Research Studio',
  designation: '[Academic Designation Placeholder — e.g., Professor & Lab Director]',
  department: '[Department Name Placeholder — e.g., Dept. of Interdisciplinary Computing]',
  institution: '[University / Research Institution Placeholder]',
  heroHeadline: 'Advancing Rigorous Inquiry & Interdisciplinary Research',
  heroSubheadline:
    'Contemporary institutional research studio connecting foundational theory, computational methodology, and collaborative academic mentorship.',
  missionStatement:
    '[Mission Statement Placeholder: Concise statement summarizing your primary research agenda, methodological approach, and real-world scholarly impact.]',
  portraitImageUrl: '',
  portraitAlt: 'Institutional academic portrait placeholder for Professor',
  disciplineBadges: [
    { label: '[Discipline 01 Placeholder]', accent: 'teal' },
    { label: '[Discipline 02 Placeholder]', accent: 'indigo' },
    { label: '[Discipline 03 Placeholder]', accent: 'amber' },
    { label: '[Discipline 04 Placeholder]', accent: 'coral' },
  ],
  biography: [
    '[Biography Paragraph 1 Placeholder: Introduce your current faculty appointment, research laboratory leadership, and overarching academic specialization within your department and university.]',
    '[Biography Paragraph 2 Placeholder: Summarize your scholarly trajectory, collaborative international research initiatives, funded investigations, and commitment to graduate and undergraduate mentorship.]',
  ],
  academicBackgroundSummary:
    '[Academic Background Summary Placeholder: Describe doctoral training, postdoctoral fellowships, and interdisciplinary foundations that shape your contemporary research program.]',
  researchInterests: [
    '[Research Interest 01 Placeholder]',
    '[Research Interest 02 Placeholder]',
    '[Research Interest 03 Placeholder]',
    '[Research Interest 04 Placeholder]',
    '[Research Interest 05 Placeholder]',
    '[Research Interest 06 Placeholder]',
  ],
  academicPhilosophy: {
    headline: 'Scholarship Guided by Rigor, Openness & Mentorship',
    quote:
      '[Academic Philosophy Quote Placeholder: "Replace with your guiding scholarly principle on reproducible inquiry, cross-disciplinary dialogue, and cultivating independent researchers."]',
    pillars: [
      {
        title: 'Methodological Rigor',
        description:
          '[Placeholder: Commitment to transparent experimentation, verifiable analysis, and reproducible scholarly artifacts.]',
      },
      {
        title: 'Cross-Disciplinary Synthesis',
        description:
          '[Placeholder: Bridging foundational theory with applied domain collaborations across academic and public institutions.]',
      },
      {
        title: 'Mentorship-First Lab Culture',
        description:
          '[Placeholder: Empowering doctoral, postgraduate, and undergraduate scholars to lead original investigations.]',
      },
    ],
  },
  impactMetrics: [
    {
      id: 'metric-publications',
      label: 'Publications',
      value: 'XX',
      helperText: 'Add verified count in professorData.ts',
      accent: 'teal',
    },
    {
      id: 'metric-citations',
      label: 'Citations',
      value: 'XX',
      helperText: 'Add verified count in professorData.ts',
      accent: 'indigo',
    },
    {
      id: 'metric-grants',
      label: 'Research Grants',
      value: 'XX',
      helperText: 'Add Value in professorData.ts',
      accent: 'coral',
    },
    {
      id: 'metric-experience',
      label: 'Years of Experience',
      value: 'XX',
      helperText: 'Add Value in professorData.ts',
      accent: 'amber',
    },
  ],
  coreCompetencies: [
    {
      id: 'comp-1',
      title: '[Core Competency 01 Placeholder]',
      category: 'Research Methodology',
      description:
        '[Placeholder description of experimental design, empirical modeling, or theoretical frameworks led by the studio.]',
      accent: 'teal',
      skills: ['[Method A]', '[Method B]', '[Method C]'],
    },
    {
      id: 'comp-2',
      title: '[Core Competency 02 Placeholder]',
      category: 'Computational Systems',
      description:
        '[Placeholder description of analytical pipelines, simulation tooling, or reproducible research infrastructure.]',
      accent: 'indigo',
      skills: ['[Tooling A]', '[Tooling B]', '[Tooling C]'],
    },
    {
      id: 'comp-3',
      title: '[Core Competency 03 Placeholder]',
      category: 'Academic Leadership',
      description:
        '[Placeholder description of principal investigator responsibilities, multi-institution consortia, and peer review.]',
      accent: 'coral',
      skills: ['[Grant Writing]', '[Editorial Review]', '[Consortia]'],
    },
    {
      id: 'comp-4',
      title: '[Core Competency 04 Placeholder]',
      category: 'Curriculum & Pedagogy',
      description:
        '[Placeholder description of seminar design, thesis supervision, and research-integrated classroom instruction.]',
      accent: 'amber',
      skills: ['[Curriculum Design]', '[Lab Seminars]', '[Advising]'],
    },
  ],
};

export const experienceJourney: Experience[] = [
  {
    id: 'exp-1',
    designation: '[Current Faculty Designation Placeholder]',
    department: '[Department Placeholder]',
    institution: '[Current University / Institution Placeholder]',
    location: '[City, Country Placeholder]',
    duration: '[Start Year – Present]',
    description:
      '[Role Description Placeholder: Detail principal investigator leadership, laboratory direction, institutional service, and graduate advising responsibilities.]',
    highlights: [
      '[Key Responsibility or Initiative Placeholder 01]',
      '[Key Responsibility or Initiative Placeholder 02]',
      '[Key Responsibility or Initiative Placeholder 03]',
    ],
  },
  {
    id: 'exp-2',
    designation: '[Previous Faculty Designation Placeholder]',
    department: '[Department Placeholder]',
    institution: '[Previous University Placeholder]',
    location: '[City, Country Placeholder]',
    duration: '[Year – Year Placeholder]',
    description:
      '[Role Description Placeholder: Summarize research group establishment, funded investigations, and curriculum innovation.]',
    highlights: [
      '[Milestone Highlight Placeholder 01]',
      '[Milestone Highlight Placeholder 02]',
    ],
  },
  {
    id: 'exp-3',
    designation: '[Visiting Scholar / Postdoctoral Fellow Placeholder]',
    department: '[Research Center / Institute Placeholder]',
    institution: '[Host Institution Placeholder]',
    location: '[City, Country Placeholder]',
    duration: '[Year – Year Placeholder]',
    description:
      '[Role Description Placeholder: Outline collaborative international research, technical publications, and interdisciplinary working groups.]',
    highlights: [
      '[Fellowship Highlight Placeholder 01]',
      '[Fellowship Highlight Placeholder 02]',
    ],
  },
  {
    id: 'exp-4',
    designation: '[Early Research Appointment Placeholder]',
    department: '[Laboratory / Division Placeholder]',
    institution: '[Institution Placeholder]',
    location: '[City, Country Placeholder]',
    duration: '[Year – Year Placeholder]',
    description:
      '[Role Description Placeholder: Describe foundational lab contributions, experimental instrumentation, or teaching assistant leadership.]',
    highlights: ['[Early Appointment Highlight Placeholder]'],
  },
];

export const educationJourney: Education[] = [
  {
    id: 'edu-1',
    degree: '[Doctor of Philosophy (Ph.D.) Placeholder]',
    field: '[Doctoral Discipline / Specialization Placeholder]',
    institution: '[Doctoral University Placeholder]',
    location: '[City, Country Placeholder]',
    duration: '[Year – Year Placeholder]',
    description:
      '[Dissertation Overview Placeholder: Summarize doctoral thesis focus, primary advisor/lab context, and foundational methodological contributions.]',
    highlights: [
      '[Dissertation Title Placeholder]',
      '[Doctoral Fellowship / Distinction Placeholder]',
    ],
  },
  {
    id: 'edu-2',
    degree: '[Master of Science / Master of Philosophy Placeholder]',
    field: '[Graduate Field of Study Placeholder]',
    institution: '[Graduate University Placeholder]',
    location: '[City, Country Placeholder]',
    duration: '[Year – Year Placeholder]',
    description:
      '[Graduate Study Placeholder: Describe thesis project, specialized coursework, and early research publications.]',
    highlights: [
      '[Graduate Thesis Placeholder]',
      '[Academic Honor Placeholder]',
    ],
  },
  {
    id: 'edu-3',
    degree: '[Bachelor of Science / Bachelor of Technology Placeholder]',
    field: '[Undergraduate Major Placeholder]',
    institution: '[Undergraduate Institution Placeholder]',
    location: '[City, Country Placeholder]',
    duration: '[Year – Year Placeholder]',
    description:
      '[Undergraduate Foundation Placeholder: Note foundational training, capstone research project, and undergraduate honors.]',
    highlights: ['[Undergraduate Honors / Capstone Placeholder]'],
  },
];

export const researchAreas: ResearchArea[] = [
  {
    id: 'area-systems',
    title: '[Research Area 01: Computational & Analytical Systems]',
    shortTag: 'Systems & Modeling',
    summary:
      '[Placeholder summary for primary research track focusing on scalable analytical architectures and rigorous evaluation.]',
    accent: 'teal',
  },
  {
    id: 'area-methods',
    title: '[Research Area 02: Empirical Methodologies & Human-Centered Inquiry]',
    shortTag: 'Methodology & Design',
    summary:
      '[Placeholder summary for secondary research track examining mixed-method validation and participatory workflows.]',
    accent: 'indigo',
  },
  {
    id: 'area-policy',
    title: '[Research Area 03: Institutional Governance & Applied Impact]',
    shortTag: 'Applied Governance',
    summary:
      '[Placeholder summary for interdisciplinary policy, ethics, and deployment frameworks across public institutions.]',
    accent: 'coral',
  },
];

export const researchProjects: ResearchProject[] = [
  {
    id: 'proj-01',
    areaId: 'area-systems',
    title: '[Research Project 01 Placeholder — Adaptive Analytical Framework]',
    category: 'Systems & Modeling',
    status: '[Active Investigation — Placeholder]',
    accent: 'teal',
    description:
      '[Detailed Project Description Placeholder: Outline the research problem, theoretical motivation, and institutional significance of this multi-year studio investigation.]',
    objectives: [
      '[Objective 01 Placeholder: Formulate verifiable formal criteria for system behavior.]',
      '[Objective 02 Placeholder: Benchmark framework performance across standardized datasets.]',
      '[Objective 03 Placeholder: Release open-source evaluation suite for peer reproducibility.]',
    ],
    methodology:
      '[Methodology Placeholder: Combine formal analytical modeling with controlled longitudinal validation across multi-stage experimental benchmarks.]',
    toolsAndTechnologies: [
      '[Framework / Language 01]',
      '[Simulation Tool 02]',
      '[Statistical Suite 03]',
      '[Reproducibility Pipeline 04]',
    ],
    fundingAgency: '[Funding Agency / Grant Program Placeholder — Grant ID: XXXX]',
    outcomes: [
      '[Outcome 01 Placeholder: Open-access benchmark specification and reference toolkit.]',
      '[Outcome 02 Placeholder: Peer-reviewed manuscript template submitted to flagship venue.]',
    ],
    relatedPublicationIds: ['pub-01', 'pub-03'],
    liveDemoUrl: '#project-01-demo-placeholder',
    paperUrl: '#project-01-paper-placeholder',
    diagramFlow: [
      { stage: '01', label: 'Data Ingestion', detail: 'Structured corpus & baseline inputs' },
      { stage: '02', label: 'Model Synthesis', detail: 'Iterative analytical calibration' },
      { stage: '03', label: 'Validation Suite', detail: 'Controlled benchmark evaluation' },
      { stage: '04', label: 'Open Artifact', detail: 'Reproducible institutional release' },
    ],
  },
  {
    id: 'proj-02',
    areaId: 'area-methods',
    title: '[Research Project 02 Placeholder — Collaborative Knowledge Studio]',
    category: 'Methodology & Design',
    status: '[Phase II Evaluation — Placeholder]',
    accent: 'indigo',
    description:
      '[Detailed Project Description Placeholder: Investigate structured human-in-the-loop workflows that improve diagnostic transparency and cross-team scholarly synthesis.]',
    objectives: [
      '[Objective 01 Placeholder: Map practitioner bottlenecks across research workflows.]',
      '[Objective 02 Placeholder: Co-design interactive visual audit interfaces.]',
      '[Objective 03 Placeholder: Conduct multi-site institutional usability studies.]',
    ],
    methodology:
      '[Methodology Placeholder: Mixed-methods empirical design combining semi-structured protocols, controlled lab evaluations, and longitudinal field telemetry.]',
    toolsAndTechnologies: [
      '[TypeScript / Interactive Web]',
      '[Qualitative Coding Tool]',
      '[Telemetry Analytics]',
      '[Visual Protocol Builder]',
    ],
    fundingAgency: '[Institutional Innovation Seed Fund Placeholder]',
    outcomes: [
      '[Outcome 01 Placeholder: Design guidelines adopted in graduate research seminars.]',
      '[Outcome 02 Placeholder: Conference proceedings template & interactive prototype.]',
    ],
    relatedPublicationIds: ['pub-02'],
    liveDemoUrl: '#project-02-demo-placeholder',
    paperUrl: '#project-02-paper-placeholder',
    diagramFlow: [
      { stage: '01', label: 'Field Protocol', detail: 'Contextual scholarly inquiry' },
      { stage: '02', label: 'Co-Design', detail: 'Interactive prototype studio' },
      { stage: '03', label: 'Empirical Study', detail: 'Comparative task metrics' },
      { stage: '04', label: 'Synthesis', detail: 'Validated design principles' },
    ],
  },
  {
    id: 'proj-03',
    areaId: 'area-policy',
    title: '[Research Project 03 Placeholder — Responsible Audit & Governance Index]',
    category: 'Applied Governance',
    status: '[Consortium Study — Placeholder]',
    accent: 'coral',
    description:
      '[Detailed Project Description Placeholder: Establish measurable institutional accountability benchmarks for high-stakes socio-technical systems.]',
    objectives: [
      '[Objective 01 Placeholder: Harmonize cross-jurisdictional audit criteria.]',
      '[Objective 02 Placeholder: Develop transparent documentation checklists for researchers.]',
    ],
    methodology:
      '[Methodology Placeholder: Comparative policy analysis paired with structured Delphi consensus rounds across academic and regulatory stakeholders.]',
    toolsAndTechnologies: [
      '[Policy Matrix Framework]',
      '[Audit Rubric Engine]',
      '[Survey Analytics]',
    ],
    fundingAgency: '[International Research Consortium Grant Placeholder]',
    outcomes: [
      '[Outcome 01 Placeholder: Annual institutional readiness whitepaper template.]',
      '[Outcome 02 Placeholder: Invited chapter in edited academic volume.]',
    ],
    relatedPublicationIds: ['pub-04', 'pub-05'],
    paperUrl: '#project-03-paper-placeholder',
    diagramFlow: [
      { stage: '01', label: 'Policy Corpus', detail: 'Regulatory & ethics mapping' },
      { stage: '02', label: 'Delphi Panel', detail: 'Expert consensus rounds' },
      { stage: '03', label: 'Audit Rubric', detail: 'Weighted scoring matrix' },
      { stage: '04', label: 'Policy Brief', detail: 'Institutional governance guide' },
    ],
  },
  {
    id: 'proj-04',
    areaId: 'area-systems',
    title: '[Research Project 04 Placeholder — Open Pedagogical Simulation Lab]',
    category: 'Systems & Modeling',
    status: '[Curriculum Integration — Placeholder]',
    accent: 'amber',
    description:
      '[Detailed Project Description Placeholder: Build browser-accessible interactive laboratory modules enabling students to explore complex theoretical models hands-on.]',
    objectives: [
      '[Objective 01 Placeholder: Lower barrier to entry for foundational quantitative concepts.]',
      '[Objective 02 Placeholder: Measure conceptual retention across undergraduate cohorts.]',
    ],
    methodology:
      '[Methodology Placeholder: Design-based educational research with pre/post conceptual assessments across semester-long cohorts.]',
    toolsAndTechnologies: [
      '[Interactive Canvas / SVG]',
      '[Client-Side Simulation]',
      '[Assessment Analytics]',
    ],
    fundingAgency: '[University Teaching & Learning Fellowship Placeholder]',
    outcomes: [
      '[Outcome 01 Placeholder: Integrated into core undergraduate and postgraduate courses.]',
    ],
    relatedPublicationIds: ['pub-06'],
    liveDemoUrl: '#project-04-demo-placeholder',
    diagramFlow: [
      { stage: '01', label: 'Concept Spec', detail: 'Core syllabus learning goals' },
      { stage: '02', label: 'Interactive Lab', detail: 'Real-time parameter sandbox' },
      { stage: '03', label: 'Cohort Trial', detail: 'Classroom feedback loop' },
      { stage: '04', label: 'Open Courseware', detail: 'Shared modular curriculum' },
    ],
  },
];

export const publications: Publication[] = [
  {
    id: 'pub-01',
    title: '[Journal Article 01 Placeholder: Formalizing Scalable Analytical Frameworks for Institutional Research]',
    authors: '[Professor Name Placeholder], [Co-Author 01 Placeholder], [Co-Author 02 Placeholder]',
    venue: '[Journal Name Placeholder — e.g., Journal of Contemporary Systems Research]',
    year: 2025,
    yearLabel: '2025 (Template)',
    doi: '10.XXXX/placeholder.jcsr.2025.001',
    category: 'Journals',
    abstract:
      '[Abstract Placeholder: Replace with the verified abstract for Journal Article 01. Summarize the research gap, proposed theoretical or empirical contribution, primary evaluation setting, and key scholarly findings.]',
    keywords: ['[Keyword 01]', '[Keyword 02]', '[Analytical Modeling]'],
    citation:
      '[Professor Name Placeholder], [Co-Author 01 Placeholder], & [Co-Author 02 Placeholder] (2025). [Journal Article 01 Placeholder]. [Journal Name Placeholder], Vol(Issue), pp. XX–XX. https://doi.org/10.XXXX/placeholder.jcsr.2025.001',
    paperUrl: '#publication-01-placeholder',
  },
  {
    id: 'pub-02',
    title: '[Conference Paper 01 Placeholder: Interactive Visual Protocols for Mixed-Methods Inquiry]',
    authors: '[Professor Name Placeholder], [Doctoral Researcher Placeholder]',
    venue: '[International Conference Proceedings Placeholder — e.g., Proc. Intl. Conf. on Research Systems]',
    year: 2024,
    yearLabel: '2024 (Template)',
    doi: '10.XXXX/placeholder.conf.2024.014',
    category: 'Conferences',
    abstract:
      '[Abstract Placeholder: Replace with the verified conference paper abstract. Describe the empirical study protocol, participant sample structure, and implications for interactive research environments.]',
    keywords: ['[Visual Protocols]', '[Human-Centered Inquiry]', '[Evaluation]'],
    citation:
      '[Professor Name Placeholder] & [Doctoral Researcher Placeholder] (2024). [Conference Paper 01 Placeholder]. In Proceedings of [Conference Placeholder], pp. XX–XX. https://doi.org/10.XXXX/placeholder.conf.2024.014',
    paperUrl: '#publication-02-placeholder',
  },
  {
    id: 'pub-03',
    title: '[Journal Article 02 Placeholder: Reproducible Benchmarks in Interdisciplinary Computation]',
    authors: '[Co-Author Placeholder], [Professor Name Placeholder]',
    venue: '[Journal Name Placeholder — e.g., Transactions on Reproducible Scholarship]',
    year: 2024,
    yearLabel: '2024 (Template)',
    doi: '10.XXXX/placeholder.trs.2024.008',
    category: 'Journals',
    abstract:
      '[Abstract Placeholder: Replace with verified abstract detailing open benchmark specifications, reproducibility audits, and cross-laboratory validation metrics.]',
    keywords: ['[Reproducibility]', '[Benchmarks]', '[Open Science]'],
    citation:
      '[Co-Author Placeholder] & [Professor Name Placeholder] (2024). [Journal Article 02 Placeholder]. [Journal Name Placeholder], Vol(Issue), pp. XX–XX. https://doi.org/10.XXXX/placeholder.trs.2024.008',
    paperUrl: '#publication-03-placeholder',
  },
  {
    id: 'pub-04',
    title: '[Edited Book / Monograph Placeholder: Foundations of Contemporary Research Studios]',
    authors: '[Professor Name Placeholder] (Ed. / Author Placeholder)',
    venue: '[Academic Press / Publisher Placeholder]',
    year: 2023,
    yearLabel: '2023 (Template)',
    doi: '10.XXXX/placeholder.book.2023.001',
    category: 'Books',
    abstract:
      '[Abstract Placeholder: Replace with book synopsis outlining chapter structure, core theoretical contributions, and intended graduate/faculty audience.]',
    keywords: ['[Monograph]', '[Research Methodology]', '[Institutional Design]'],
    citation:
      '[Professor Name Placeholder] (2023). [Edited Book / Monograph Placeholder]. [Academic Press Placeholder]. https://doi.org/10.XXXX/placeholder.book.2023.001',
    paperUrl: '#publication-04-placeholder',
  },
  {
    id: 'pub-05',
    title: '[Book Chapter Placeholder: Institutional Accountability & Socio-Technical Audit Frameworks]',
    authors: '[Professor Name Placeholder], [Collaborator Placeholder]',
    venue: '[Handbook of Applied Governance Placeholder, Academic Press]',
    year: 2023,
    yearLabel: '2023 (Template)',
    doi: '10.XXXX/placeholder.chap.2023.019',
    category: 'Book Chapters',
    abstract:
      '[Abstract Placeholder: Replace with chapter summary covering multi-stakeholder governance rubrics and institutional oversight standards.]',
    keywords: ['[Governance]', '[Audit Frameworks]', '[Policy]'],
    citation:
      '[Professor Name Placeholder] & [Collaborator Placeholder] (2023). [Book Chapter Placeholder]. In [Handbook Placeholder] (pp. XX–XX). [Academic Press Placeholder]. https://doi.org/10.XXXX/placeholder.chap.2023.019',
    paperUrl: '#publication-05-placeholder',
  },
  {
    id: 'pub-06',
    title: '[Conference Paper 02 Placeholder: Simulation-Driven Pedagogy in Quantitative Seminars]',
    authors: '[Professor Name Placeholder]',
    venue: '[Symposium on Higher Education & Research Pedagogy Placeholder]',
    year: 2022,
    yearLabel: '2022 (Template)',
    doi: '10.XXXX/placeholder.ped.2022.005',
    category: 'Conferences',
    abstract:
      '[Abstract Placeholder: Replace with conference paper abstract examining simulation-based laboratory modules in undergraduate and graduate curricula.]',
    keywords: ['[Pedagogy]', '[Simulation Labs]', '[Curriculum]'],
    citation:
      '[Professor Name Placeholder] (2022). [Conference Paper 02 Placeholder]. In Proceedings of [Symposium Placeholder], pp. XX–XX. https://doi.org/10.XXXX/placeholder.ped.2022.005',
    paperUrl: '#publication-06-placeholder',
  },
];

export const courses: Course[] = [
  {
    id: 'course-ug-101',
    code: '[DEPT 201]',
    title: '[Undergraduate Course 01: Foundations of Computational Inquiry]',
    level: 'Undergraduate',
    department: '[Department Placeholder]',
    term: '[Fall / Autumn Term Placeholder]',
    shortDescription:
      '[Placeholder description introducing core analytical reasoning, structured problem decomposition, and empirical lab exercises.]',
    overview:
      '[Course Overview Placeholder: Designed for second- and third-year undergraduate scholars, this course establishes foundational fluency in formal modeling, reproducible analysis, and scholarly communication.]',
    tags: ['[Core Curriculum]', '[Studio Labs]', '[Foundations]'],
    syllabusModules: [
      {
        moduleNumber: 'Module 01',
        title: '[Formal Foundations & Structured Modeling]',
        topics: '[Representational abstraction, baseline assumptions, and analytical clarity]',
      },
      {
        moduleNumber: 'Module 02',
        title: '[Empirical Design & Controlled Evaluation]',
        topics: '[Hypothesis framing, measurement validity, and error analysis]',
      },
      {
        moduleNumber: 'Module 03',
        title: '[Interactive Visualization & Communication]',
        topics: '[Translating quantitative outputs into rigorous technical narratives]',
      },
      {
        moduleNumber: 'Module 04',
        title: '[Capstone Studio Investigation]',
        topics: '[Team-based applied research brief and peer critique]',
      },
    ],
    learningOutcomes: [
      '[Formulate testable analytical questions grounded in disciplinary literature.]',
      '[Implement reproducible computational notebooks with clear documentation.]',
      '[Critically evaluate methodological trade-offs in published studies.]',
    ],
    teachingMethodology:
      '[Interactive studio lectures paired with weekly guided laboratory clinics and structured peer review.]',
  },
  {
    id: 'course-ug-202',
    code: '[DEPT 314]',
    title: '[Undergraduate Course 02: Data Systems & Applied Design]',
    level: 'Undergraduate',
    department: '[Department Placeholder]',
    term: '[Spring Term Placeholder]',
    shortDescription:
      '[Placeholder description exploring system architecture principles, ethical data stewardship, and studio project delivery.]',
    overview:
      '[Course Overview Placeholder: Bridges theoretical system principles with hands-on architectural prototyping and institutional case studies.]',
    tags: ['[Systems Design]', '[Ethics]', '[Project-Based]'],
    syllabusModules: [
      {
        moduleNumber: 'Module 01',
        title: '[Architectural Patterns & Interfaces]',
        topics: '[Modularity, contracts, and reliability trade-offs]',
      },
      {
        moduleNumber: 'Module 02',
        title: '[Data Governance & Stewardship]',
        topics: '[Provenance, privacy safeguards, and audit trails]',
      },
      {
        moduleNumber: 'Module 03',
        title: '[Applied Studio Project]',
        topics: '[End-to-end prototype specification and oral defense]',
      },
    ],
    learningOutcomes: [
      '[Design modular data-intensive systems with explicit accountability boundaries.]',
      '[Present architectural rationales clearly to technical and non-technical audiences.]',
    ],
    teachingMethodology:
      '[Case-method seminars combined with iterative studio sprints and milestone critiques.]',
  },
  {
    id: 'course-pg-501',
    code: '[DEPT 501]',
    title: '[Postgraduate Course 01: Advanced Research Methodologies]',
    level: 'Postgraduate',
    department: '[Department Placeholder]',
    term: '[Fall Term Placeholder]',
    shortDescription:
      '[Placeholder graduate seminar on mixed-methods research design, rigorous validation, and academic manuscript preparation.]',
    overview:
      '[Course Overview Placeholder: Prepares master’s researchers to design independent investigations, select appropriate empirical instruments, and author publication-grade manuscripts.]',
    tags: ['[Graduate Seminar]', '[Methodology]', '[Manuscript Writing]'],
    syllabusModules: [
      {
        moduleNumber: 'Module 01',
        title: '[Epistemology & Research Framing]',
        topics: '[Positioning scholarly contributions and literature synthesis]',
      },
      {
        moduleNumber: 'Module 02',
        title: '[Quantitative & Qualitative Integration]',
        topics: '[Triangulation, experimental rigor, and bias mitigation]',
      },
      {
        moduleNumber: 'Module 03',
        title: '[Peer Review & Publication Workshop]',
        topics: '[Structuring manuscripts, responding to reviewers, and open artifacts]',
      },
    ],
    learningOutcomes: [
      '[Author a complete, methodologically defensible research proposal.]',
      '[Conduct constructive, rigorous peer reviews of scholarly manuscripts.]',
    ],
    teachingMethodology:
      '[Reading-intensive seminar discussions, live peer-review workshops, and individual proposal coaching.]',
  },
  {
    id: 'course-pg-540',
    code: '[DEPT 540]',
    title: '[Postgraduate Course 02: Socio-Technical Governance & Evaluation]',
    level: 'Postgraduate',
    department: '[Department Placeholder]',
    term: '[Spring Term Placeholder]',
    shortDescription:
      '[Placeholder postgraduate elective analyzing institutional accountability, policy translation, and applied impact assessment.]',
    overview:
      '[Course Overview Placeholder: Examines how technical architectures interact with regulatory, ethical, and organizational governance frameworks.]',
    tags: ['[Governance]', '[Policy Studio]', '[Interdisciplinary]'],
    syllabusModules: [
      {
        moduleNumber: 'Module 01',
        title: '[Institutional Risk & Oversight Models]',
        topics: '[Accountability matrices and comparative regulatory standards]',
      },
      {
        moduleNumber: 'Module 02',
        title: '[Impact Auditing Practicum]',
        topics: '[Evaluating real-world institutional deployments and mitigation plans]',
      },
    ],
    learningOutcomes: [
      '[Conduct structured socio-technical impact assessments for institutional systems.]',
      '[Draft actionable policy recommendations backed by empirical evidence.]',
    ],
    teachingMethodology:
      '[Policy simulation labs, guest practitioner dialogues, and structured audit memos.]',
  },
  {
    id: 'course-phd-701',
    code: '[DEPT 701]',
    title: '[Doctoral Seminar 01: Theoretical Frontiers & Dissertation Colloquium]',
    level: 'Doctoral',
    department: '[Department Placeholder]',
    term: '[Annual Colloquium Placeholder]',
    shortDescription:
      '[Placeholder doctoral colloquium cultivating original theoretical inquiry, grant framing, and scholarly leadership.]',
    overview:
      '[Course Overview Placeholder: A high-interaction doctoral studio where Ph.D. candidates refine dissertation chapters, present work-in-progress, and prepare competitive fellowship proposals.]',
    tags: ['[Ph.D. Colloquium]', '[Theory]', '[Grant Framing]'],
    syllabusModules: [
      {
        moduleNumber: 'Module 01',
        title: '[Grand Challenges & Theoretical Positioning]',
        topics: '[Identifying high-leverage foundational questions in the discipline]',
      },
      {
        moduleNumber: 'Module 02',
        title: '[Dissertation Chapter Critique]',
        topics: '[Rigorous defense of claims, proofs, and empirical evidence]',
      },
      {
        moduleNumber: 'Module 03',
        title: '[Fellowship & Academic Career Readiness]',
        topics: '[Grant narratives, research statements, and academic talks]',
      },
    ],
    learningOutcomes: [
      '[Defend original dissertation contributions against interdisciplinary critique.]',
      '[Articulate a cohesive multi-year independent research agenda.]',
    ],
    teachingMethodology:
      '[Oxford-style colloquium critiques, chalk talks, and mock grant review panels.]',
  },
  {
    id: 'course-phd-720',
    code: '[DEPT 720]',
    title: '[Doctoral Seminar 02: Open Science & Reproducible Lab Leadership]',
    level: 'Doctoral',
    department: '[Department Placeholder]',
    term: '[Spring Term Placeholder]',
    shortDescription:
      '[Placeholder doctoral workshop on managing collaborative research pipelines, artifact evaluation, and ethical mentorship.]',
    overview:
      '[Course Overview Placeholder: Equips senior doctoral scholars with practical frameworks for leading research teams, curating open datasets, and mentoring junior students.]',
    tags: ['[Open Science]', '[Lab Leadership]', '[Doctoral]'],
    syllabusModules: [
      {
        moduleNumber: 'Module 01',
        title: '[Reproducible Artifact Standards]',
        topics: '[Archival packaging, documentation, and verification scripts]',
      },
      {
        moduleNumber: 'Module 02',
        title: '[Ethical Research Supervision]',
        topics: '[Authorship norms, mentorship contracts, and inclusive lab culture]',
      },
    ],
    learningOutcomes: [
      '[Package research artifacts meeting international reproducibility badge standards.]',
      '[Establish transparent mentorship and authorship agreements in research teams.]',
    ],
    teachingMethodology:
      '[Hands-on artifact audits and reflective leadership roundtables.]',
  },
];

export const teachingOverview: TeachingOverview = {
  philosophyTitle: 'Research-Integrated & Inquiry-Driven Pedagogy',
  philosophyDescription:
    '[Teaching Philosophy Placeholder: Describe how your classroom bridges foundational theory with live studio inquiry—empowering students to think critically, test assumptions rigorously, and communicate with clarity.]',
  academicPrograms: [
    {
      level: 'Undergraduate',
      programName: '[B.S. / B.A. Program Track Placeholder]',
      description:
        '[Placeholder: Core foundations, quantitative studio labs, and undergraduate capstone mentoring.]',
    },
    {
      level: 'Postgraduate',
      programName: '[M.S. / M.Phil. Specialization Placeholder]',
      description:
        '[Placeholder: Advanced methodological seminars, thesis research, and interdisciplinary practicums.]',
    },
    {
      level: 'Doctoral',
      programName: '[Ph.D. Research Fellowship Track Placeholder]',
      description:
        '[Placeholder: Original theoretical contributions, multi-year lab apprenticeships, and academic placement.]',
    },
  ],
  methodologyPillars: [
    {
      title: 'Studio Critique & Active Inquiry',
      description:
        '[Placeholder: Replacing passive lectures with structured analytical workshops and live problem framing.]',
    },
    {
      title: 'Reproducible Lab Tooling',
      description:
        '[Placeholder: Training students on modern versioned workflows, transparent notebooks, and open evaluation.]',
    },
    {
      title: 'Formative Peer Dialogue',
      description:
        '[Placeholder: Structured peer-review cycles that build scholarly precision and collaborative confidence.]',
    },
  ],
  learningOutcomeHighlights: [
    '[Outcome Highlight 01: Independent formulation of rigorous research hypotheses.]',
    '[Outcome Highlight 02: Fluency in translating formal models into real-world institutional insight.]',
    '[Outcome Highlight 03: Clear, publication-ready technical and scholarly communication.]',
  ],
  mentorshipAreas: [
    {
      id: 'mentor-phd',
      title: 'Doctoral & Postdoctoral Supervision',
      countPlaceholder: 'XX Scholars (Add Value)',
      description:
        '[Placeholder: Close weekly advising on dissertation framing, flagship publications, and academic career trajectories.]',
      focusPoints: [
        '[Dissertation Proposal & Defense Coaching]',
        '[Co-Authored Journal & Conference Manuscripts]',
      ],
      accent: 'teal',
    },
    {
      id: 'mentor-pg',
      title: 'Postgraduate Thesis Guidance',
      countPlaceholder: 'XX Theses (Add Value)',
      description:
        '[Placeholder: Guiding master’s researchers from literature synthesis through empirical evaluation and thesis defense.]',
      focusPoints: [
        '[Research Design & Ethics Protocols]',
        '[Applied Industry & Institutional Capstones]',
      ],
      accent: 'indigo',
    },
    {
      id: 'mentor-ug',
      title: 'Undergraduate Research Fellowships',
      countPlaceholder: 'XX Students (Add Value)',
      description:
        '[Placeholder: Integrating motivated undergraduates into ongoing laboratory investigations and summer research grants.]',
      focusPoints: [
        '[Honors Thesis Supervision]',
        '[First-Author Workshop & Poster Mentoring]',
      ],
      accent: 'amber',
    },
    {
      id: 'mentor-proj',
      title: 'Capstone & Academic Advising',
      countPlaceholder: 'XX Teams (Add Value)',
      description:
        '[Placeholder: Academic program advising, interdisciplinary project teams, and competitive fellowship endorsements.]',
      focusPoints: [
        '[Interdisciplinary Studio Teams]',
        '[Graduate School & Fellowship Letters]',
      ],
      accent: 'coral',
    },
  ],
};

export const achievements: Achievement[] = [
  {
    id: 'ach-01',
    title: '[Achievement 01 Placeholder — Distinguished Research Excellence Award]',
    organization: '[Academic Society / Institution Placeholder]',
    year: '20XX',
    category: 'Scholarly Recognition',
    description:
      '[Placeholder description recognizing sustained contributions to foundational methodology, open scientific artifacts, and interdisciplinary scholarship.]',
    accent: 'teal',
    linkedCertificationId: 'cert-01',
  },
  {
    id: 'ach-02',
    title: '[Achievement 02 Placeholder — Best Paper / Editorial Commendation]',
    organization: '[International Conference / Journal Board Placeholder]',
    year: '20XX',
    category: 'Publication Honor',
    description:
      '[Placeholder description noting peer-selected distinction for methodological rigor and scholarly clarity.]',
    accent: 'indigo',
    linkedCertificationId: 'cert-02',
  },
  {
    id: 'ach-03',
    title: '[Achievement 03 Placeholder — Excellence in Graduate Mentorship & Teaching]',
    organization: '[University Senate / Faculty Council Placeholder]',
    year: '20XX',
    category: 'Teaching Excellence',
    description:
      '[Placeholder description recognizing innovative studio curriculum design and dedication to doctoral and undergraduate advising.]',
    accent: 'amber',
    linkedCertificationId: 'cert-03',
  },
  {
    id: 'ach-04',
    title: '[Achievement 04 Placeholder — Principal Investigator Research Grant Award]',
    organization: '[National / International Funding Agency Placeholder]',
    year: '20XX',
    category: 'Research Funding',
    description:
      '[Placeholder description summarizing competitive multi-year institutional grant supporting doctoral fellows and open infrastructure.]',
    accent: 'coral',
    linkedCertificationId: 'cert-04',
  },
];

export const certifications: Certification[] = [
  {
    id: 'cert-01',
    title: '[Honorary Research Fellowship Citation Placeholder]',
    issuingOrganization: '[International Research Institute Placeholder]',
    date: '[Month 20XX]',
    category: 'Academic Honors',
    credentialId: 'CERT-HONOR-001',
    description:
      '[Placeholder details for Honorary Fellowship or Distinguished Scholar citation.]',
    accent: 'teal',
  },
  {
    id: 'cert-02',
    title: '[Best Paper & Program Committee Recognition Placeholder]',
    issuingOrganization: '[Flagship Symposium Board Placeholder]',
    date: '[Month 20XX]',
    category: 'Academic Honors',
    credentialId: 'CERT-CONF-002',
    description:
      '[Placeholder details for peer-reviewed best paper or distinguished reviewer certificate.]',
    accent: 'indigo',
  },
  {
    id: 'cert-03',
    title: '[University Teaching Innovation & Pedagogy Certificate Placeholder]',
    issuingOrganization: '[Center for Higher Education Pedagogy Placeholder]',
    date: '[Month 20XX]',
    category: 'Professional Certifications',
    credentialId: 'CERT-PED-003',
    description:
      '[Placeholder details for advanced university teaching, inclusive curriculum, and studio pedagogy certification.]',
    accent: 'amber',
  },
  {
    id: 'cert-04',
    title: '[Principal Investigator Sponsored Grant Authorization Placeholder]',
    issuingOrganization: '[National Science / Research Council Placeholder]',
    date: '[Month 20XX]',
    category: 'Research Grants',
    credentialId: 'GRANT-PI-004',
    description:
      '[Placeholder details for competitive research grant stewardship and institutional award.]',
    accent: 'coral',
  },
  {
    id: 'cert-05',
    title: '[Human Subjects & Research Ethics Compliance Credential Placeholder]',
    issuingOrganization: '[Institutional Review & Ethics Board Placeholder]',
    date: '[Month 20XX]',
    category: 'Professional Certifications',
    credentialId: 'ETHICS-IRB-005',
    description:
      '[Placeholder details for certified Principal Investigator training in ethical research governance.]',
    accent: 'teal',
  },
  {
    id: 'cert-06',
    title: '[Academic Leadership & Faculty Governance Appointment Placeholder]',
    issuingOrganization: '[University Academic Council Placeholder]',
    date: '[Month 20XX]',
    category: 'Institutional Leadership',
    credentialId: 'LEAD-GOV-006',
    description:
      '[Placeholder details for departmental committee chair or institutional research board appointment.]',
    accent: 'indigo',
  },
];

export const contactInformation: ContactInformation = {
  institutionalEmail: 'professor.name@university-placeholder.edu',
  officeLocation: '[Building Name, Room XXX Placeholder]',
  officeHours: '[Tuesdays & Thursdays, XX:XX – XX:XX (or by appointment)]',
  department: '[Department Name Placeholder]',
  institution: '[University / Research Institution Placeholder]',
  campusAddress: '[Campus Street Address, City, Postal Code Placeholder]',
  inquiryNote:
    'Prospective Ph.D. candidates, visiting scholars, and institutional collaborators are encouraged to include a brief research summary or CV link in their inquiry.',
  socialLinks: {
    googleScholar: 'https://scholar.google.com/citations?user=PLACEHOLDER',
    orcid: 'https://orcid.org/0000-0000-0000-0000',
    scopus: 'https://www.scopus.com/authid/detail.uri?authorId=PLACEHOLDER',
    linkedin: 'https://www.linkedin.com/in/professor-placeholder/',
  },
};
