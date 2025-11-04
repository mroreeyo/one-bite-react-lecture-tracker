import { useEffect } from 'react';
import { useUI, useProgress, useAppContext } from '../hooks/useAppContext';
import { getStampEmoji, getStampMessage } from '../utils/stamps';
import styles from './StampModal.module.css';

export function StampModal() {
  const { dispatch } = useAppContext();
  const ui = useUI();
  const progress = useProgress();

  useEffect(() => {
    if (ui.showStampModal) {
      const timer = setTimeout(() => {
        dispatch({ type: 'HIDE_STAMP' });
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [ui.showStampModal, dispatch]);

  if (!ui.showStampModal || !ui.currentStamp) {
    return null;
  }

  const emoji = getStampEmoji(ui.currentStamp.type);
  const message = getStampMessage(ui.currentStamp, progress.completedLectures.length);

  return (
    <div className={styles.overlay} onClick={() => dispatch({ type: 'HIDE_STAMP' })}>
      <div className={styles.modal}>
        <div className={styles.stamp}>{emoji}</div>
        <div className={styles.message}>{message}</div>
      </div>
    </div>
  );
}
