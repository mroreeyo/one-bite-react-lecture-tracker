import { useState } from 'react';
import { useProgress, useCourse, useAppContext } from '../hooks/useAppContext';
import { 
  calculateProgress, 
  calculateRecommendedProgress, 
  getProgressStatus, 
  getScheduleInfo,
  getRecommendedLectureCount,
  getRecommendationMessage
} from '../utils/progress';
import { ProgressBar } from './ProgressBar';
import { ProgressSummary } from './ProgressSummary';
import styles from './ProgressTracker.module.css';

export function ProgressTracker() {
  const { dispatch } = useAppContext();
  const progress = useProgress();
  const course = useCourse();
  const [showDatePicker, setShowDatePicker] = useState(false);

  const actualProgress = calculateProgress(progress.completedLectures, course.totalLectures);
  const recommendedProgress = calculateRecommendedProgress(progress.startDate);
  const status = getProgressStatus(actualProgress, recommendedProgress);
  const scheduleInfo = getScheduleInfo(progress.startDate);
  const recommendedLectureCount = getRecommendedLectureCount(recommendedProgress, course.totalLectures);
  const recommendationMessage = getRecommendationMessage(
    progress.completedLectures.length,
    recommendedLectureCount
  );

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedDate = new Date(e.target.value);
    dispatch({ type: 'SET_START_DATE', payload: { date: selectedDate } });
    setShowDatePicker(false);
  };

  const handleSetToday = () => {
    const today = new Date();
    dispatch({ type: 'SET_START_DATE', payload: { date: today } });
    setShowDatePicker(false);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getDateInputValue = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  return (
    <div className={styles.tracker}>
      <ProgressSummary />

      <div className={styles.progressSection}>
        <ProgressBar percentage={actualProgress} label="내 진도" />
      </div>

      <div className={styles.recommendedSection}>
        <div className={styles.recommendedHeader}>
          <h3>3주 완주 목표 진도</h3>
          {!progress.startDate ? (
            <button 
              onClick={() => setShowDatePicker(!showDatePicker)} 
              className={styles.setDateButton}
            >
              시작 날짜 설정
            </button>
          ) : (
            <div className={styles.dateInfo}>
              <span className={styles.startDate}>
                시작일: {formatDate(progress.startDate)}
              </span>
              <button 
                onClick={() => setShowDatePicker(!showDatePicker)} 
                className={styles.resetDateButton}
              >
                변경
              </button>
            </div>
          )}
        </div>

        {showDatePicker && (
          <div className={styles.datePicker}>
            <div className={styles.datePickerContent}>
              <label htmlFor="startDate" className={styles.dateLabel}>
                강의 시작 날짜를 선택하세요:
              </label>
              <input
                type="date"
                id="startDate"
                className={styles.dateInput}
                defaultValue={getDateInputValue()}
                onChange={handleDateChange}
                max={getDateInputValue()}
              />
              <div className={styles.datePickerButtons}>
                <button onClick={handleSetToday} className={styles.todayButton}>
                  오늘로 설정
                </button>
                <button 
                  onClick={() => setShowDatePicker(false)} 
                  className={styles.cancelButton}
                >
                  취소
                </button>
              </div>
            </div>
          </div>
        )}

        {progress.startDate && (
          <>
            <div className={styles.scheduleInfo}>
              <div className={styles.scheduleItem}>
                <span className={styles.scheduleLabel}>목표 종료일</span>
                <span className={styles.scheduleValue}>
                  {scheduleInfo.endDate && formatDate(scheduleInfo.endDate.toISOString())}
                </span>
              </div>
              <div className={styles.scheduleItem}>
                <span className={styles.scheduleLabel}>경과 일수</span>
                <span className={styles.scheduleValue}>
                  {scheduleInfo.daysElapsed}일 / {scheduleInfo.totalDays}일
                </span>
              </div>
              <div className={styles.scheduleItem}>
                <span className={styles.scheduleLabel}>남은 일수</span>
                <span className={styles.scheduleValue}>
                  {scheduleInfo.daysRemaining}일
                </span>
              </div>
            </div>

            <div className={styles.recommendationBox}>
              <div className={styles.recommendationHeader}>
                <span className={styles.recommendationIcon}>🎯</span>
                <span className={styles.recommendationTitle}>권장 진도</span>
              </div>
              <div className={styles.recommendationContent}>
                <div className={styles.lectureCount}>
                  <span className={styles.currentCount}>{progress.completedLectures.length}</span>
                  <span className={styles.separator}>/</span>
                  <span className={styles.targetCount}>{recommendedLectureCount}</span>
                  <span className={styles.totalCount}>/ {course.totalLectures}개 강의</span>
                </div>
                <p className={styles.recommendationText}>
                  {recommendationMessage}
                </p>
              </div>
            </div>
            
            <ProgressBar
              percentage={recommendedProgress}
              label={`권장 진도율 (${recommendedProgress.toFixed(1)}%)`}
              color="#f0ad4e"
            />
            <div className={`${styles.statusMessage} ${styles[status.type]}`}>
              {status.message}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
