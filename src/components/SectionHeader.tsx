import styles from './SectionHeader.module.css';

interface SectionHeaderProps {
  title: string;
  lectureCount: number;
  duration: string;
  isExpanded: boolean;
  onToggle: () => void;
  completedCount: number;
}

export function SectionHeader({
  title,
  lectureCount,
  duration,
  isExpanded,
  onToggle,
  completedCount,
}: SectionHeaderProps) {
  const progress = (completedCount / lectureCount) * 100;

  return (
    <button className={styles.header} onClick={onToggle}>
      <div className={styles.info}>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.meta}>
          <span className={styles.count}>
            {completedCount}/{lectureCount}개 강의
          </span>
          <span className={styles.separator}>·</span>
          <span className={styles.duration}>{duration}</span>
        </div>
      </div>
      <div className={styles.right}>
        <div className={styles.progressCircle}>
          <svg width="40" height="40" viewBox="0 0 40 40">
            <circle
              cx="20"
              cy="20"
              r="16"
              fill="none"
              stroke="#e9ecef"
              strokeWidth="4"
            />
            <circle
              cx="20"
              cy="20"
              r="16"
              fill="none"
              stroke="#667eea"
              strokeWidth="4"
              strokeDasharray={`${progress * 1.005} 100.5`}
              strokeLinecap="round"
              transform="rotate(-90 20 20)"
            />
          </svg>
          <span className={styles.progressText}>{Math.round(progress)}%</span>
        </div>
        <span className={`${styles.arrow} ${isExpanded ? styles.expanded : ''}`}>
          ▼
        </span>
      </div>
    </button>
  );
}
