import { useCourse, useProgress, useAppContext } from '../hooks/useAppContext';
import { SectionList } from './SectionList';

export function CourseContent() {
  const { dispatch } = useAppContext();
  const course = useCourse();
  const progress = useProgress();

  const completedLectures = new Set(progress.completedLectures);

  const handleLectureToggle = (lectureId: string) => {
    dispatch({ type: 'TOGGLE_LECTURE', payload: { lectureId } });
  };

  return (
    <SectionList
      sections={course.sections}
      completedLectures={completedLectures}
      onLectureToggle={handleLectureToggle}
    />
  );
}
