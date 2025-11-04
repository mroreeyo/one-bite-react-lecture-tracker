import type { Section as SectionType } from '../types';
import { Section } from './Section';
import styles from './SectionList.module.css';

interface SectionListProps {
  sections: SectionType[];
  completedLectures: Set<string>;
  onLectureToggle: (lectureId: string) => void;
}

export function SectionList({ sections, completedLectures, onLectureToggle }: SectionListProps) {
  return (
    <div className={styles.list}>
      {sections.map((section) => (
        <Section
          key={section.id}
          section={section}
          completedLectures={completedLectures}
          onLectureToggle={onLectureToggle}
        />
      ))}
    </div>
  );
}
