// Course Data Types
export interface Course {
  sections: Section[];
  totalLectures: number;
  totalDuration: string;
}

export interface Section {
  id: string;
  title: string;
  lectureCount: number;
  duration: string;
  lectures: Lecture[];
}

export interface Lecture {
  id: string;
  sectionId: string;
  number: string;
  title: string;
  duration: string;
  docLink?: string; // Optional React docs link
}

// Progress Data Types
export interface ProgressData {
  completedLectures: string[]; // Array of lecture IDs
  startDate: string | null; // ISO date string
  lastStudyDate: string | null; // ISO date string
  streak: number;
  stamps: Stamp[];
  achievements: string[]; // Array of achievement IDs
}

export interface Stamp {
  id: string;
  lectureId: string;
  timestamp: string;
  type: 'default' | 'milestone' | 'special';
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt: string | null;
  condition: (progress: ProgressData, course: Course) => boolean;
}

// Application State Types
export interface AppState {
  course: Course;
  progress: ProgressData;
  filters: FilterState;
  ui: UIState;
}

export interface FilterState {
  searchTerm: string;
  showCompleted: boolean;
  showIncomplete: boolean;
  selectedSections: string[];
}

export interface UIState {
  showStampModal: boolean;
  currentStamp: Stamp | null;
  showExportModal: boolean;
}

// Action Types
export type AppAction =
  | { type: 'TOGGLE_LECTURE'; payload: { lectureId: string } }
  | { type: 'SET_START_DATE'; payload: { date: Date } }
  | { type: 'SET_SEARCH_TERM'; payload: { term: string } }
  | { type: 'TOGGLE_FILTER'; payload: { filter: 'completed' | 'incomplete' } }
  | { type: 'SET_SECTION_FILTER'; payload: { sectionIds: string[] } }
  | { type: 'SHOW_STAMP'; payload: { stamp: Stamp } }
  | { type: 'HIDE_STAMP' }
  | { type: 'IMPORT_DATA'; payload: { data: ProgressData } }
  | { type: 'RESET_PROGRESS' }
  | { type: 'UPDATE_STREAK' }
  | { type: 'UNLOCK_ACHIEVEMENT'; payload: { achievementId: string } };
