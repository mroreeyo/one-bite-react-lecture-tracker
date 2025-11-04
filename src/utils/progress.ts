// Calculate overall progress percentage
export function calculateProgress(
  completedLectures: string[],
  totalLectures: number
): number {
  if (totalLectures === 0) return 0;
  return (completedLectures.length / totalLectures) * 100;
}

// Calculate recommended progress based on 3-week goal
export function calculateRecommendedProgress(
  startDate: string | null,
  currentDate: Date = new Date()
): number {
  if (!startDate) return 0;

  const start = new Date(startDate);
  const totalDays = 21; // 3 weeks
  const daysPassed = Math.floor(
    (currentDate.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (daysPassed < 0) return 0;
  if (daysPassed >= totalDays) return 100;

  return (daysPassed / totalDays) * 100;
}

// Check if user is on track
export function isOnTrack(
  actualProgress: number,
  recommendedProgress: number
): boolean {
  if (recommendedProgress === 0) return true; // No start date set
  return actualProgress >= recommendedProgress;
}

// Get status message based on progress comparison
export function getProgressStatus(
  actualProgress: number,
  recommendedProgress: number
): { message: string; type: 'success' | 'warning' | 'info' } {
  if (recommendedProgress === 0) {
    return {
      message: '시작 날짜를 설정하여 권장 진도를 확인하세요',
      type: 'info',
    };
  }

  const difference = actualProgress - recommendedProgress;

  if (difference >= 10) {
    return {
      message: '목표보다 앞서가고 있어요! 🎉',
      type: 'success',
    };
  } else if (difference >= 0) {
    return {
      message: '목표 진도를 잘 따라가고 있어요! 👍',
      type: 'success',
    };
  } else if (difference >= -10) {
    return {
      message: '조금만 더 힘내세요! 💪',
      type: 'warning',
    };
  } else {
    return {
      message: '목표 진도에 뒤처져 있어요. 화이팅! 🔥',
      type: 'warning',
    };
  }
}

// Get detailed schedule information
export function getScheduleInfo(
  startDate: string | null,
  currentDate: Date = new Date()
): {
  daysElapsed: number;
  daysRemaining: number;
  totalDays: number;
  endDate: Date | null;
} {
  if (!startDate) {
    return {
      daysElapsed: 0,
      daysRemaining: 21,
      totalDays: 21,
      endDate: null,
    };
  }

  const start = new Date(startDate);
  const totalDays = 21;
  const daysElapsed = Math.floor(
    (currentDate.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
  );
  const daysRemaining = Math.max(0, totalDays - daysElapsed);
  const endDate = new Date(start);
  endDate.setDate(endDate.getDate() + totalDays);

  return {
    daysElapsed: Math.max(0, daysElapsed),
    daysRemaining,
    totalDays,
    endDate,
  };
}

// Calculate recommended lecture count based on progress
export function getRecommendedLectureCount(
  recommendedProgress: number,
  totalLectures: number
): number {
  return Math.ceil((recommendedProgress / 100) * totalLectures);
}

// Get recommendation message
export function getRecommendationMessage(
  completedCount: number,
  recommendedCount: number
): string {
  if (recommendedCount === 0) {
    return '시작 날짜를 설정하면 권장 진도를 확인할 수 있습니다.';
  }

  const remaining = recommendedCount - completedCount;

  if (remaining <= 0) {
    return `목표 달성! 현재 진도가 권장 진도를 초과했습니다. 🎉`;
  }

  if (remaining === 1) {
    return `오늘은 1개 강의를 더 들으면 목표 진도를 달성합니다!`;
  }

  return `오늘까지 ${remaining}개 강의를 더 들으면 목표 진도를 달성합니다!`;
}
