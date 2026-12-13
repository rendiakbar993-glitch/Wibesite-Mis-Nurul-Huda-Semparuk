export type PageId =
  | 'beranda'
  | 'literasi'
  | 'numerasi'
  | 'profil'
  | 'orang-tua';

export type GradeGroup = '1-3' | '4-6';

export type BookCategory =
  | 'Cerita Rakyat Kalbar'
  | 'Kisah Teladan Islami'
  | 'Bacaan Ringan Bergambar';

export interface StoryBook {
  id: string;
  title: string;
  author: string;
  gradeGroup: GradeGroup;
  category: BookCategory;
  readMinutes: number;
  coverImage: string;
  summary: string;
  moralLesson: string;
  paragraphs: string[];
}

export type ShowcaseType = 'Puisi' | 'Cerpen' | 'Resensi Buku';

export interface StudentWork {
  id: string;
  title: string;
  studentName: string;
  className: string;
  type: ShowcaseType;
  dateLabel: string;
  excerpt: string;
  fullText: string;
}

export interface AnnouncementItem {
  id: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  detail: string;
}

export interface CalendarEvent {
  id: string;
  day: string;
  month: string;
  weekday: string;
  title: string;
  time: string;
  location: string;
  participants: string;
  description: string;
}

export interface TeacherProfile {
  id: string;
  name: string;
  role: string;
  classLabel: string;
  focus: string;
  greeting: string;
}

export interface FacilityItem {
  id: string;
  name: string;
  description: string;
  capacityOrNote: string;
}

export interface MathQuestion {
  id: string;
  gradeGroup: GradeGroup;
  topic: string;
  contextTag: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LogicPuzzle {
  id: string;
  gradeGroup: GradeGroup;
  title: string;
  instruction: string;
  sequence: (number | null)[];
  choices: number[];
  answer: number;
  hint: string;
  explanation: string;
}

export interface ExplainerStep {
  label: string;
  narration: string;
  equation: string;
  visualType: 'groups' | 'fraction' | 'division' | 'perimeter';
  visualData: {
    groupCount?: number;
    itemsPerGroup?: number;
    shadedParts?: number;
    totalParts?: number;
    dividend?: number;
    divisor?: number;
    stepNote?: string;
    length?: number;
    width?: number;
  };
}

export interface MathExplainer {
  id: string;
  title: string;
  gradeGroup: GradeGroup;
  durationLabel: string;
  summary: string;
  steps: ExplainerStep[];
}

export interface ParentTip {
  id: string;
  gradeGroup: GradeGroup;
  pillar: 'Literasi' | 'Numerasi';
  title: string;
  description: string;
  dailyAction: string;
}
