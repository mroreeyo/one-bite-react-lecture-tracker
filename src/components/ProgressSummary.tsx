import { useProgress, useCourse } from '../hooks/useAppContext';
import { calculateProgress } from '../utils/progress';
import styles from './ProgressSummary.module.css';

export function ProgressSummary() {
  const progress = useProgress();
  const course = useCourse();
  const percentage = calculateProgress(progress.completedLectures, course.totalLectures);

  return (
    <div className={styles.summary}>
      <div className={styles.stats}>
        <span className={styles.completed}>{progress.completedLectures.length}</span>
        <span className={styles.separator}>/</span>
        <span className={styles.total}>{course.totalLectures}</span>
        <span className={styles.label}>강의 완료</span>
      </div>
      <div className={styles.percentage}>
        {percentage.toFixed(1)}%
      </div>
    </div>
  );
}
