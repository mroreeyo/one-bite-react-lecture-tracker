import type { Lecture } from '../types';
import { getDocLink } from '../utils/docLinks';
import styles from './LectureItem.module.css';

interface LectureItemProps {
  lecture: Lecture;
  isCompleted: boolean;
  onToggle: () => void;
}

export function LectureItem({ lecture, isCompleted, onToggle }: LectureItemProps) {
  const docLink = getDocLink(lecture.id);

  return (
    <div 
      id={`lecture-${lecture.id}`}
      className={`${styles.item} ${isCompleted ? styles.completed : ''}`}
    >
      <label className={styles.label}>
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={onToggle}
          className={styles.checkbox}
        />
        <span className={styles.checkmark}></span>
        <span className={styles.content}>
          <span className={styles.number}>{lecture.number})</span>
          <span className={styles.title}>{lecture.title}</span>
          <span className={styles.duration}>{lecture.duration}</span>
        </span>
      </label>
      {docLink && (
        <a
          href={docLink}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.docLink}
          title="React 공식 문서 보기"
          onClick={(e) => e.stopPropagation()}
        >
          📚
        </a>
      )}
    </div>
  );
}
