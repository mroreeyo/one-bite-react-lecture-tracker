import type { Lecture } from '../types';
import { LectureItem } from './LectureItem';
import styles from './LectureList.module.css';

interface LectureListProps {
  lectures: Lecture[];
  completedLectures: Set<string>;
  onLectureToggle: (lectureId: string) => void;
}

export function LectureList({ lectures, completedLectures, onLectureToggle }: LectureListProps) {
  return (
    <div className={styles.list}>
      {lectures.map((lecture) => (
        <LectureItem
          key={lecture.id}
          lecture={lecture}
          isCompleted={completedLectures.has(lecture.id)}
          onToggle={() => onLectureToggle(lecture.id)}
        />
      ))}
    </div>
  );
}
