import { useCourse } from '../hooks/useAppContext';
import styles from './Header.module.css';

export function Header() {
  const course = useCourse();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <h1 className={styles.title}>
          🎓 한 입 크기로 잘라먹는 리액트
        </h1>
        <p className={styles.subtitle}>
          강의 진도 체크 · 총 {course.totalLectures}개 강의 · {course.totalDuration}
        </p>
      </div>
    </header>
  );
}
