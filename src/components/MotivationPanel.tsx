import { useProgress } from '../hooks/useAppContext';
import { getStreakMessage } from '../utils/streak';
import styles from './MotivationPanel.module.css';

const MOTIVATIONAL_QUOTES = [
  '꾸준함이 재능을 이긴다 💪',
  '오늘 하루도 화이팅! 🔥',
  '한 걸음씩 나아가면 목표에 도달합니다 🎯',
  '포기하지 마세요! 거의 다 왔어요 🌟',
  '당신은 할 수 있습니다! ✨',
  '작은 진전도 진전입니다 📈',
  '매일 조금씩, 꾸준히! 🚀',
];

export function MotivationPanel() {
  const progress = useProgress();
  const streakMessage = getStreakMessage(progress.streak);
  const randomQuote = MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)];

  return (
    <div className={styles.panel}>
      <div className={styles.streak}>
        <div className={styles.streakIcon}>🔥</div>
        <div className={styles.streakContent}>
          <div className={styles.streakCount}>{progress.streak}일 연속</div>
          <div className={styles.streakMessage}>{streakMessage}</div>
        </div>
      </div>

      <div className={styles.stamps}>
        <div className={styles.stampsHeader}>
          <span>획득한 스탬프</span>
          <span className={styles.stampCount}>{progress.stamps.length}개</span>
        </div>
        <div className={styles.stampGrid}>
          {progress.stamps.slice(-10).map((stamp) => (
            <div key={stamp.id} className={styles.stamp}>
              {stamp.type === 'special' ? '🏆' : stamp.type === 'milestone' ? '⭐' : '✅'}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.quote}>
        <div className={styles.quoteIcon}>💡</div>
        <div className={styles.quoteText}>{randomQuote}</div>
      </div>
    </div>
  );
}
