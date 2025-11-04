import { useCourse, useProgress } from '../hooks/useAppContext';
import styles from './NextLectureCard.module.css';

export function NextLectureCard() {
  const course = useCourse();
  const progress = useProgress();

  // Find the next uncompleted lecture
  const completedSet = new Set(progress.completedLectures);
  let nextLecture = null;
  let nextSection = null;

  for (const section of course.sections) {
    for (const lecture of section.lectures) {
      if (!completedSet.has(lecture.id)) {
        nextLecture = lecture;
        nextSection = section;
        break;
      }
    }
    if (nextLecture) break;
  }

  if (!nextLecture || !nextSection) {
    return (
      <div className={styles.card}>
        <div className={styles.completed}>
          <div className={styles.icon}>🎉</div>
          <h3>모든 강의를 완료했습니다!</h3>
          <p>축하합니다! 완주를 달성하셨습니다!</p>
        </div>
      </div>
    );
  }

  const handleStartLecture = () => {
    // Scroll to the lecture in the list
    const lectureElement = document.getElementById(`lecture-${nextLecture.id}`);
    if (lectureElement) {
      lectureElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Highlight the lecture briefly
      lectureElement.classList.add('highlight');
      setTimeout(() => {
        lectureElement.classList.remove('highlight');
      }, 2000);
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.icon}>🎯</span>
        <h3>다음 강의</h3>
      </div>
      <div className={styles.content}>
        <div className={styles.sectionName}>{nextSection.title}</div>
        <div className={styles.lectureInfo}>
          <span className={styles.lectureNumber}>{nextLecture.number})</span>
          <span className={styles.lectureTitle}>{nextLecture.title}</span>
        </div>
        <div className={styles.duration}>⏱️ {nextLecture.duration}</div>
      </div>
      <button onClick={handleStartLecture} className={styles.startButton}>
        강의 시작하기 →
      </button>
    </div>
  );
}
