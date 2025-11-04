import { useState, useEffect } from 'react';
import { useProgress } from '../hooks/useAppContext';
import styles from './DailyGoal.module.css';

export function DailyGoal() {
  const progress = useProgress();
  const [dailyGoal, setDailyGoal] = useState(3); // Default: 3 lectures per day
  const [todayCompleted, setTodayCompleted] = useState(0);

  useEffect(() => {
    // Load daily goal from localStorage
    const savedGoal = localStorage.getItem('dailyGoal');
    if (savedGoal) {
      setDailyGoal(parseInt(savedGoal));
    }

    // Calculate today's completed lectures
    const today = new Date().toISOString().split('T')[0];
    const todayStamps = progress.stamps.filter(stamp => {
      const stampDate = new Date(stamp.timestamp).toISOString().split('T')[0];
      return stampDate === today;
    });
    setTodayCompleted(todayStamps.length);
  }, [progress.stamps]);

  const handleGoalChange = (newGoal: number) => {
    setDailyGoal(newGoal);
    localStorage.setItem('dailyGoal', newGoal.toString());
  };

  const percentage = Math.min(100, (todayCompleted / dailyGoal) * 100);
  const isGoalMet = todayCompleted >= dailyGoal;

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.titleSection}>
          <span className={styles.icon}>📅</span>
          <h3>오늘의 목표</h3>
        </div>
        <select 
          value={dailyGoal} 
          onChange={(e) => handleGoalChange(parseInt(e.target.value))}
          className={styles.goalSelect}
        >
          <option value={1}>1개/일</option>
          <option value={2}>2개/일</option>
          <option value={3}>3개/일</option>
          <option value={4}>4개/일</option>
          <option value={5}>5개/일</option>
          <option value={10}>10개/일</option>
        </select>
      </div>

      <div className={styles.progress}>
        <div className={styles.progressInfo}>
          <span className={styles.count}>
            {todayCompleted} / {dailyGoal}개 완료
          </span>
          <span className={styles.percentage}>{percentage.toFixed(0)}%</span>
        </div>
        <div className={styles.progressBar}>
          <div 
            className={`${styles.progressFill} ${isGoalMet ? styles.goalMet : ''}`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {isGoalMet ? (
        <div className={styles.goalMetMessage}>
          🎉 오늘의 목표를 달성했습니다!
        </div>
      ) : (
        <div className={styles.remainingMessage}>
          {dailyGoal - todayCompleted}개 더 들으면 목표 달성!
        </div>
      )}
    </div>
  );
}
