import type { Achievement, ProgressData, Course } from '../types';

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_lecture',
    title: '첫 걸음',
    description: '첫 강의를 완료했습니다!',
    icon: '🎯',
    unlockedAt: null,
    condition: (progress: ProgressData) => progress.completedLectures.length >= 1,
  },
  {
    id: 'quarter_complete',
    title: '1/4 달성',
    description: '전체 강의의 25%를 완료했습니다!',
    icon: '🌟',
    unlockedAt: null,
    condition: (progress: ProgressData, course: Course) =>
      progress.completedLectures.length / course.totalLectures >= 0.25,
  },
  {
    id: 'half_complete',
    title: '반환점 돌파',
    description: '전체 강의의 50%를 완료했습니다!',
    icon: '🔥',
    unlockedAt: null,
    condition: (progress: ProgressData, course: Course) =>
      progress.completedLectures.length / course.totalLectures >= 0.5,
  },
  {
    id: 'three_quarter_complete',
    title: '거의 다 왔어요',
    description: '전체 강의의 75%를 완료했습니다!',
    icon: '💪',
    unlockedAt: null,
    condition: (progress: ProgressData, course: Course) =>
      progress.completedLectures.length / course.totalLectures >= 0.75,
  },
  {
    id: 'complete',
    title: '완주 성공!',
    description: '모든 강의를 완료했습니다!',
    icon: '🏆',
    unlockedAt: null,
    condition: (progress: ProgressData, course: Course) =>
      progress.completedLectures.length === course.totalLectures,
  },
  {
    id: 'week_streak',
    title: '일주일 연속',
    description: '7일 연속으로 학습했습니다!',
    icon: '📚',
    unlockedAt: null,
    condition: (progress: ProgressData) => progress.streak >= 7,
  },
  {
    id: 'two_week_streak',
    title: '2주 연속',
    description: '14일 연속으로 학습했습니다!',
    icon: '📖',
    unlockedAt: null,
    condition: (progress: ProgressData) => progress.streak >= 14,
  },
  {
    id: 'three_week_streak',
    title: '3주 연속',
    description: '21일 연속으로 학습했습니다! 완주 목표 달성!',
    icon: '🎓',
    unlockedAt: null,
    condition: (progress: ProgressData) => progress.streak >= 21,
  },
  {
    id: 'section_complete',
    title: '섹션 마스터',
    description: '첫 섹션을 완료했습니다!',
    icon: '✅',
    unlockedAt: null,
    condition: (progress: ProgressData, course: Course) => {
      return course.sections.some((section) =>
        section.lectures.every((lecture) =>
          progress.completedLectures.includes(lecture.id)
        )
      );
    },
  },
  {
    id: 'ten_lectures',
    title: '열정 가득',
    description: '10개의 강의를 완료했습니다!',
    icon: '⭐',
    unlockedAt: null,
    condition: (progress: ProgressData) => progress.completedLectures.length >= 10,
  },
  {
    id: 'thirty_lectures',
    title: '꾸준함의 힘',
    description: '30개의 강의를 완료했습니다!',
    icon: '💫',
    unlockedAt: null,
    condition: (progress: ProgressData) => progress.completedLectures.length >= 30,
  },
  {
    id: 'fifty_lectures',
    title: '반을 넘었다',
    description: '50개의 강의를 완료했습니다!',
    icon: '🌠',
    unlockedAt: null,
    condition: (progress: ProgressData) => progress.completedLectures.length >= 50,
  },
];
