import styles from './ProgressBar.module.css';

interface ProgressBarProps {
  percentage: number;
  label?: string;
  color?: string;
}

export function ProgressBar({ percentage, label, color = '#667eea' }: ProgressBarProps) {
  return (
    <div className={styles.container}>
      {label && <div className={styles.label}>{label}</div>}
      <div className={styles.track}>
        <div
          className={styles.fill}
          style={{
            width: `${Math.min(100, Math.max(0, percentage))}%`,
            backgroundColor: color,
          }}
        />
      </div>
    </div>
  );
}
