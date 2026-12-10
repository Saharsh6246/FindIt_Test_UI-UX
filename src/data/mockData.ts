export interface StudentProfile {
  name: string;
  firstName: string;
  rollNo: string;
  branchCode: string;
  branchName: string;
  batchYear: string;
  currentCgpa: number;
  completedCredits: number;
  targetDegreeCredits: number;
}

export interface CourseReviewItem {
  id: string;
  authorBatch: string;
  semester: string;
  prof: string;
  comment: string;
  helpfulCount: number;
  gradeReceived: string;
}

export interface ElectiveCourse {
  id: string;
  code: string;
  title: string;
  slot: string;
  category: 'HS' | 'MG' | 'MA' | 'OE';
  prof: string;
  reviewCount: number;
  gradingScore: number; // 1-5 (5 = chill/lenient)
  workloadScore: number; // 1-5 (5 = heavy)
  attendanceStrictness: 'Low' | 'Moderate' | 'Strict';
  tags: string[];
  summary: string;
  reviews: CourseReviewItem[];
}

export interface SemesterCourse {
  id: string;
  code: string;
  title: string;
  credits: number;
  grade: 'S' | 'A' | 'B' | 'C' | 'D' | 'E';
}

export interface PlacementTrack {
  id: string;
  track: 'Non-Core' | 'Core';
  title: string;
  filesCount: number;
  updatedAgo: string;
  topics: string[];
  highlightNote: string;
}

export interface CampusEvent {
  id: string;
  dayNumber: number;
  dayLabel: string;
  category: 'Campus Life' | 'Deadline' | 'CFI & Tech' | 'Clubs';
  title: string;
  subtitle: string;
  venue: string;
  time: string;
  isUrgent?: boolean;
}

export interface BranchSemesterResource {
  id: string;
  code: string;
  title: string;
  type: 'PYQs' | 'Notes' | 'Lab Manual' | 'Slides';
  filesCount: number;
}

export const STUDENT: StudentProfile = {
  name: 'Share Saharsh Yadav',
  firstName: 'Share',
  rollNo: 'ce24b027',
  branchCode: 'CE',
  branchName: 'Civil Engineering',
  batchYear: "'24 Batch",
  currentCgpa: 8.20,
  completedCredits: 96,
  targetDegreeCredits: 180,
};

export const GRADE_POINTS: Record<SemesterCourse['grade'], number> = {
  S: 10,
  A: 9,
  B: 8,
  C: 7,
  D: 6,
  E: 4,
};

export const INITIAL_SIM_COURSES: SemesterCourse[] = [
  { id: 'c1', code: 'CE3010', title: 'Structural Analysis II', credits: 4, grade: 'A' },
  { id: 'c2', code: 'HS3002', title: 'Principles of Economics', credits: 3, grade: 'S' },
  { id: 'c3', code: 'CE3040', title: 'Geotechnical Engineering', credits: 4, grade: 'A' },
  { id: 'c4', code: 'MG4010', title: 'Marketing for Startups', credits: 3, grade: 'S' },
];

export const ELECTIVE_COURSES: ElectiveCourse[] = [
  {
    id: 'hs3002',
    code: 'HS3002',
    title: 'Principles of Economics (PoE)',
    slot: 'Slot C',
    category: 'HS',
    prof: 'Subash S',
    reviewCount: 42,
    gradingScore: 3.4,
    workloadScore: 2.2,
    attendanceStrictness: 'Moderate',
    tags: ['Chill Workload', 'Conceptual', 'HS Core'],
    summary: 'Clear lectures and intuitive real-world framing; grading leans slightly strict around the A/B cutoff.',
    reviews: [
      {
        id: 'r1',
        authorBatch: "CE '24",
        semester: 'Spring 2026',
        prof: 'Subash S',
        comment: 'Subash S teaches really well and keeps micro/macro concepts super intuitive. Grading is on the stricter side, so stay sharp on quiz numericals.',
        helpfulCount: 19,
        gradeReceived: 'A',
      },
      {
        id: 'r2',
        authorBatch: "ME '23",
        semester: 'Autumn 2025',
        prof: 'Subash S',
        comment: 'Zero surprise questions in endsems if you follow class graphs. Very manageable alongside heavy core labs.',
        helpfulCount: 11,
        gradeReceived: 'S',
      },
    ],
  },
  {
    id: 'mg4010',
    code: 'MG4010',
    title: 'Marketing for Successful Startups',
    slot: 'Slot F',
    category: 'MG',
    prof: 'Dr. Arun Menon',
    reviewCount: 31,
    gradingScore: 4.6,
    workloadScore: 2.0,
    attendanceStrictness: 'Low',
    tags: ['Chill Grading', 'Low Attendance', 'Project Based'],
    summary: 'Case-study driven, minimal rote memorization, and generous grading for active group pitches.',
    reviews: [
      {
        id: 'r3',
        authorBatch: "EE '24",
        semester: 'Spring 2026',
        prof: 'Dr. Arun Menon',
        comment: 'Best elective if you want practical startup GTM frameworks without brutal midsem cramming. Attendance is relaxed.',
        helpfulCount: 27,
        gradeReceived: 'S',
      },
    ],
  },
  {
    id: 'ma2020',
    code: 'MA2020',
    title: 'Differential Equations',
    slot: 'Slot B',
    category: 'MA',
    prof: 'Dept. Faculty',
    reviewCount: 28,
    gradingScore: 3.1,
    workloadScore: 4.3,
    attendanceStrictness: 'Moderate',
    tags: ['Heavy Content', 'Theory', 'Normal Grading'],
    summary: 'High problem-set volume and dense proofs; recommended mainly if you need rigorous math foundations.',
    reviews: [
      {
        id: 'r4',
        authorBatch: "AE '24",
        semester: 'Autumn 2025',
        prof: 'Not provided',
        comment: "Like any normal math course with normal grading, but it's a painful amount of content. Unless you're going into heavy theoretical stuff, wouldn't casually recommend.",
        helpfulCount: 34,
        gradeReceived: 'B',
      },
    ],
  },
  {
    id: 'hs5708',
    code: 'HS5708',
    title: 'Science, Technology & Society',
    slot: 'Slot E',
    category: 'HS',
    prof: 'Prof. R. Sundar',
    reviewCount: 19,
    gradingScore: 4.5,
    workloadScore: 1.7,
    attendanceStrictness: 'Low',
    tags: ['Chill Grading', 'Low Attendance', 'Essay Exams'],
    summary: 'Thoughtful seminar discussions, light weekly readings, and open-ended reflective essays.',
    reviews: [
      {
        id: 'r5',
        authorBatch: "CS '23",
        semester: 'Spring 2026',
        prof: 'Prof. R. Sundar',
        comment: 'Zero stress elective. Show up to participate occasionally and write structured arguments in exams for an easy A/S.',
        helpfulCount: 15,
        gradeReceived: 'S',
      },
    ],
  },
];

export const PLACEMENT_TRACKS: PlacementTrack[] = [
  {
    id: 'consult',
    track: 'Non-Core',
    title: 'Consult & Casebooks',
    filesCount: 24,
    updatedAgo: '3d ago',
    topics: ['BCG/Bain Casebooks', 'Guesstimates', 'Buddy Notes'],
    highlightNote: 'Includes IITM Consulting Club 2025–26 annotated deck.',
  },
  {
    id: 'analytics',
    track: 'Non-Core',
    title: 'Analytics & Data Science',
    filesCount: 31,
    updatedAgo: '1w ago',
    topics: ['SQL Patterns', 'A/B Testing', 'ML Case Prep'],
    highlightNote: 'Day-1 & Day-2 test archives from last season.',
  },
  {
    id: 'coding',
    track: 'Non-Core',
    title: 'Coding & SDE Tests',
    filesCount: 46,
    updatedAgo: '2d ago',
    topics: ['OA Archives', 'Graphs & DP', 'System Design'],
    highlightNote: 'Curated 120-problem Insti SDE sheet + company tags.',
  },
  {
    id: 'resume',
    track: 'Non-Core',
    title: 'Resume Templates',
    filesCount: 14,
    updatedAgo: '5d ago',
    topics: ['LaTeX Overleaf', 'PoR Action Verbs', '1-Page Core/Non-Core'],
    highlightNote: 'Verified IITM Placement Cell format compliant.',
  },
  {
    id: 'civil-core',
    track: 'Core',
    title: 'Civil & Structural Core',
    filesCount: 29,
    updatedAgo: '4d ago',
    topics: ['L&T / Atkins Prep', 'RCC & Steel', 'Site Design'],
    highlightNote: 'Pinned for CE seniors + internship interview transcripts.',
  },
  {
    id: 'psu-gate',
    track: 'Core',
    title: 'PSU & GATE Vault',
    filesCount: 38,
    updatedAgo: '1w ago',
    topics: ['Formula Handbooks', 'PYQ Solutions', 'Mock Sets'],
    highlightNote: 'Complete CE/ME subject-wise revision sheets.',
  },
  {
    id: 'cad-bim',
    track: 'Core',
    title: 'CAD, BIM & Design',
    filesCount: 16,
    updatedAgo: '2w ago',
    topics: ['STAAD.Pro', 'AutoCAD Civil 3D', 'Portfolio Samples'],
    highlightNote: 'Step-by-step project templates for core intern resumes.',
  },
  {
    id: 'core-intern',
    track: 'Core',
    title: 'Core Internships Archive',
    filesCount: 21,
    updatedAgo: '6d ago',
    topics: ['Technical Rounds', 'HR Questions', 'SOP Samples'],
    highlightNote: 'Real intern experiences across core engineering firms.',
  },
];

export const CE_SEMESTER_RESOURCES: Record<'Sem 3' | 'Sem 4' | 'Sem 5', BranchSemesterResource[]> = {
  'Sem 3': [
    { id: 'ce2010', code: 'CE2010', title: 'Mechanics of Materials', type: 'PYQs', filesCount: 12 },
    { id: 'ce2030', code: 'CE2030', title: 'Civil Engineering Materials', type: 'Notes', filesCount: 9 },
    { id: 'ce2050', code: 'CE2050', title: 'Surveying & Geomatics', type: 'Lab Manual', filesCount: 6 },
  ],
  'Sem 4': [
    { id: 'ce2020', code: 'CE2020', title: 'Structural Analysis I', type: 'PYQs', filesCount: 15 },
    { id: 'ce2040', code: 'CE2040', title: 'Hydraulic Engineering', type: 'Slides', filesCount: 18 },
    { id: 'ce2080', code: 'CE2080', title: 'Transportation Engineering I', type: 'Notes', filesCount: 11 },
  ],
  'Sem 5': [
    { id: 'ce3010', code: 'CE3010', title: 'Structural Analysis II', type: 'PYQs', filesCount: 14 },
    { id: 'ce3040', code: 'CE3040', title: 'Geotechnical Engineering', type: 'Lab Manual', filesCount: 8 },
    { id: 'ce3060', code: 'CE3060', title: 'Design of Reinforced Concrete', type: 'Notes', filesCount: 16 },
  ],
};

export const ALL_DEPARTMENTS = [
  { code: 'CE', name: 'Civil Engineering', courses: 'CE, CV', pinned: true },
  { code: 'AE', name: 'Aerospace', courses: 'AE, AS' },
  { code: 'AM', name: 'Applied Mechanics', courses: 'AM' },
  { code: 'BT', name: 'Biotechnology', courses: 'BT' },
  { code: 'CH', name: 'Chemical', courses: 'CA, CD, CH' },
  { code: 'CY', name: 'Chemistry', courses: 'CY' },
  { code: 'CS', name: 'Computer Science', courses: 'CS' },
  { code: 'EE', name: 'Electrical', courses: 'EE' },
  { code: 'ME', name: 'Mechanical', courses: 'ME' },
];

export const WEEK_DAYS = [
  { dayNumber: 10, label: 'THU', hasEvent: true },
  { dayNumber: 11, label: 'FRI', hasEvent: true },
  { dayNumber: 12, label: 'SAT', hasEvent: true },
  { dayNumber: 13, label: 'SUN', hasEvent: false },
  { dayNumber: 14, label: 'MON', hasEvent: true },
  { dayNumber: 15, label: 'TUE', hasEvent: false },
  { dayNumber: 16, label: 'WED', hasEvent: true },
];

export const CAMPUS_EVENTS: CampusEvent[] = [
  {
    id: 'ev1',
    dayNumber: 10,
    dayLabel: 'Today • 5:30 PM',
    category: 'Campus Life',
    title: 'Saathi Immersion Program',
    subtitle: 'Fresher intro & peer mentorship mixer',
    venue: 'OAT Amphitheatre',
    time: '17:30 – 19:00',
  },
  {
    id: 'ev2',
    dayNumber: 11,
    dayLabel: 'Tomorrow • 11:59 PM',
    category: 'Deadline',
    title: 'Course Drop / Audit Window Closes',
    subtitle: 'Workflow portal submission for Autumn Sem',
    venue: 'Academic Workflow Portal',
    time: 'Before 23:59',
    isUrgent: true,
  },
  {
    id: 'ev3',
    dayNumber: 12,
    dayLabel: 'Sat 12 • 3:00 PM',
    category: 'CFI & Tech',
    title: 'CFI Open House & Project Showcase',
    subtitle: 'Walkthrough of Abhiyaan, Avishkar & Raftar bays',
    venue: 'Sudha & Shankar Innovation Hub',
    time: '15:00 – 18:30',
  },
  {
    id: 'ev4',
    dayNumber: 14,
    dayLabel: 'Mon 14 • 6:00 PM',
    category: 'Clubs',
    title: 'Consult Club Case Workshop #2',
    subtitle: 'Profitability & market entry live solve',
    venue: 'CRC 101',
    time: '18:00 – 19:30',
  },
  {
    id: 'ev5',
    dayNumber: 16,
    dayLabel: 'Wed 16 • 5:00 PM',
    category: 'Campus Life',
    title: 'CEA Civil Alumni Fireside Chat',
    subtitle: 'Core vs Non-Core pathways after B.Tech',
    venue: 'BSB Seminar Hall',
    time: '17:00 – 18:30',
  },
];

