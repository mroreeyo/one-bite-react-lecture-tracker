import React, { createContext, useReducer, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { AppState, AppAction, ProgressData } from '../types';
import { courseData } from '../data/courseData';
import { storageService } from '../utils/storage';
import { updateStreak } from '../utils/streak';
import { generateStamp } from '../utils/stamps';
import { checkAchievements } from '../utils/achievements';

// Initial progress data
const initialProgress: ProgressData = {
  completedLectures: [],
  startDate: null,
  lastStudyDate: null,
  streak: 0,
  stamps: [],
  achievements: [],
};

// Initial state
const initialState: AppState = {
  course: courseData,
  progress: initialProgress,
  filters: {
    searchTerm: '',
    showCompleted: true,
    showIncomplete: true,
    selectedSections: [],
  },
  ui: {
    showStampModal: false,
    currentStamp: null,
    showExportModal: false,
  },
};

// Reducer function
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'TOGGLE_LECTURE': {
      const { lectureId } = action.payload;
      const isCompleted = state.progress.completedLectures.includes(lectureId);

      if (isCompleted) {
        // Remove lecture from completed
        return {
          ...state,
          progress: {
            ...state.progress,
            completedLectures: state.progress.completedLectures.filter(
              (id) => id !== lectureId
            ),
            stamps: state.progress.stamps.filter(
              (stamp) => stamp.lectureId !== lectureId
            ),
          },
        };
      } else {
        // Add lecture to completed
        const updatedProgress = updateStreak(state.progress);
        const newStamp = generateStamp(lectureId, updatedProgress, state.course);
        const newCompletedLectures = [...updatedProgress.completedLectures, lectureId];

        const progressWithLecture = {
          ...updatedProgress,
          completedLectures: newCompletedLectures,
          stamps: [...updatedProgress.stamps, newStamp],
        };

        // Check for new achievements
        const newAchievements = checkAchievements(progressWithLecture, state.course);
        const achievementIds = newAchievements.map((a) => a.id);

        return {
          ...state,
          progress: {
            ...progressWithLecture,
            achievements: [...progressWithLecture.achievements, ...achievementIds],
          },
          ui: {
            ...state.ui,
            showStampModal: true,
            currentStamp: newStamp,
          },
        };
      }
    }

    case 'SET_START_DATE': {
      return {
        ...state,
        progress: {
          ...state.progress,
          startDate: action.payload.date.toISOString(),
        },
      };
    }

    case 'SET_SEARCH_TERM': {
      return {
        ...state,
        filters: {
          ...state.filters,
          searchTerm: action.payload.term,
        },
      };
    }

    case 'TOGGLE_FILTER': {
      const { filter } = action.payload;
      if (filter === 'completed') {
        return {
          ...state,
          filters: {
            ...state.filters,
            showCompleted: !state.filters.showCompleted,
          },
        };
      } else {
        return {
          ...state,
          filters: {
            ...state.filters,
            showIncomplete: !state.filters.showIncomplete,
          },
        };
      }
    }

    case 'SET_SECTION_FILTER': {
      return {
        ...state,
        filters: {
          ...state.filters,
          selectedSections: action.payload.sectionIds,
        },
      };
    }

    case 'SHOW_STAMP': {
      return {
        ...state,
        ui: {
          ...state.ui,
          showStampModal: true,
          currentStamp: action.payload.stamp,
        },
      };
    }

    case 'HIDE_STAMP': {
      return {
        ...state,
        ui: {
          ...state.ui,
          showStampModal: false,
          currentStamp: null,
        },
      };
    }

    case 'IMPORT_DATA': {
      return {
        ...state,
        progress: action.payload.data,
      };
    }

    case 'RESET_PROGRESS': {
      return {
        ...state,
        progress: initialProgress,
      };
    }

    case 'UPDATE_STREAK': {
      return {
        ...state,
        progress: updateStreak(state.progress),
      };
    }

    case 'UNLOCK_ACHIEVEMENT': {
      if (state.progress.achievements.includes(action.payload.achievementId)) {
        return state;
      }
      return {
        ...state,
        progress: {
          ...state.progress,
          achievements: [...state.progress.achievements, action.payload.achievementId],
        },
      };
    }

    default:
      return state;
  }
}

// Context
interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider component
interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  const [state, dispatch] = useReducer(appReducer, initialState, (initial) => {
    // Load saved progress from storage
    const savedProgress = storageService.load();
    if (savedProgress) {
      return {
        ...initial,
        progress: savedProgress,
      };
    }
    return initial;
  });

  // Auto-save progress to storage
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      storageService.save(state.progress);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [state.progress]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}
