import type { Stamp, ProgressData, Course } from '../types';

// Generate a stamp for a completed lecture
export function generateStamp(
  lectureId: string,
  progress: ProgressData,
  course: Course
): Stamp {
  const completedCount = progress.completedLectures.length + 1; // +1 for the current lecture
  const totalCount = course.totalLectures;

  let type: Stamp['type'] = 'default';

  // Special stamp for completion
  if (completedCount === totalCount) {
    type = 'special';
  }
  // Milestone stamps for every 10 lectures
  else if (completedCount % 10 === 0) {
    type = 'milestone';
  }

  return {
    id: `stamp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    lectureId,
    timestamp: new Date().toISOString(),
    type,
  };
}

// Get stamp emoji based on type
export function getStampEmoji(type: Stamp['type']): string {
  switch (type) {
    case 'special':
      return '🏆';
    case 'milestone':
      return '⭐';
    case 'default':
      return '✅';
  }
}

// Get stamp message based on type and count
export function getStampMessage(stamp: Stamp, completedCount: number): string {
  switch (stamp.type) {
    case 'special':
      return '🎉 축하합니다! 모든 강의를 완료했습니다! 🎉';
    case 'milestone':
      return `🌟 ${completedCount}개 강의 완료! 마일스톤 달성! 🌟`;
    case 'default':
      return `✅ 강의 완료! (${completedCount}개)`;
  }
}
