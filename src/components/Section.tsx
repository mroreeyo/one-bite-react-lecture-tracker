import { useState } from 'react';
import type { Section as SectionType } from '../types';
import { SectionHeader } from './SectionHeader';
import { LectureList } from './LectureList';
import styles from './Section.module.css';

interface SectionProps {
  section: SectionType;
  completedLectures: Set<string>;
  onLectureToggle: (lectureId: string) => void;
}

export function Section({ section, completedLectures, onLectureToggle }: SectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const completedCount = section.lectures.filter((lecture) =>
    completedLectures.has(lecture.id)
  ).length;

  return (
    <div className={styles.section}>
      <SectionHeader
        title={section.title}
        lectureCount={section.lectureCount}
        duration={section.duration}
        isExpanded={isExpanded}
        onToggle={() => setIsExpanded(!isExpanded)}
        completedCount={completedCount}
      />
      {isExpanded && (
        <LectureList
          lectures={section.lectures}
          completedLectures={completedLectures}
          onLectureToggle={onLectureToggle}
        />
      )}
    </div>
  );
}
