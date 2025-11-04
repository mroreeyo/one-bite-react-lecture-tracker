import type { ProgressData } from '../types';

// Calculate current streak based on last study date
export function calculateStreak(
  lastStudyDate: string | null,
  currentDate: Date = new Date()
): number {
  if (!lastStudyDate) return 0;

  const last = new Date(lastStudyDate);
  const today = new Date(currentDate.toISOString().split('T')[0]);
  const lastDay = new Date(last.toISOString().split('T')[0]);

  const diffDays = Math.floor(
    (today.getTime() - lastDay.getTime()) / (1000 * 60 * 60 * 24)
  );

  // Streak continues if studied today or yesterday
  return diffDays <= 1 ? 1 : 0;
}

// Update streak when user completes a lecture
export function updateStreak(
  progress: ProgressData,
  currentDate: Date = new Date()
): ProgressData {
  const today = currentDate.toISOString().split('T')[0];
  const lastStudy = progress.lastStudyDate;

  // Already studied today, no change
  if (lastStudy === today) {
    return progress;
  }

  let newStreak = progress.streak;

  if (!lastStudy) {
    // First time studying
    newStreak = 1;
  } else {
    const last = new Date(lastStudy);
    const lastDay = new Date(last.toISOString().split('T')[0]);
    const todayDate = new Date(today);

    const diffDays = Math.floor(
      (todayDate.getTime() - lastDay.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (diffDays === 1) {
      // Consecutive day
      newStreak = progress.streak + 1;
    } else if (diffDays === 0) {
      // Same day (shouldn't happen due to check above)
      newStreak = progress.streak;
    } else {
      // Streak broken
      newStreak = 1;
    }
  }

  return {
    ...progress,
    lastStudyDate: today,
    streak: newStreak,
  };
}

// Get streak message
export function getStreakMessage(streak: number): string {
  if (streak === 0) {
    return '오늘 첫 강의를 시작해보세요!';
  } else if (streak === 1) {
    return '좋은 시작이에요! 내일도 계속해보세요!';
  } else if (streak < 7) {
    return `${streak}일 연속 학습 중! 계속 달려보세요! 🔥`;
  } else if (streak < 14) {
    return `${streak}일 연속! 대단해요! 💪`;
  } else if (streak < 21) {
    return `${streak}일 연속! 거의 다 왔어요! 🌟`;
  } else {
    return `${streak}일 연속! 완벽한 학습 습관이에요! 🏆`;
  }
}
