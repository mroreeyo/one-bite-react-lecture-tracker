import type { Achievement, ProgressData, Course } from '../types';
import { ACHIEVEMENTS } from '../data/achievements';

// Check for newly unlocked achievements
export function checkAchievements(
  progress: ProgressData,
  course: Course
): Achievement[] {
  return ACHIEVEMENTS.filter(
    (achievement) =>
      !progress.achievements.includes(achievement.id) &&
      achievement.condition(progress, course)
  );
}

// Get all achievements with their unlock status
export function getAllAchievementsWithStatus(
  progress: ProgressData,
  course: Course
): Achievement[] {
  return ACHIEVEMENTS.map((achievement) => ({
    ...achievement,
    unlockedAt: progress.achievements.includes(achievement.id)
      ? achievement.unlockedAt || new Date().toISOString()
      : null,
  }));
}

// Get achievement progress percentage
export function getAchievementProgress(progress: ProgressData): number {
  return (progress.achievements.length / ACHIEVEMENTS.length) * 100;
}
