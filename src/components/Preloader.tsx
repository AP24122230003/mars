import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import styles from './Preloader.module.css';

type PreloaderProps = {
  onComplete: () => void;
};

export function Preloader({ onComplete }: PreloaderProps) {
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const tickInterval = window.setInterval(() => {
      setCountdown((value) => (value > 0 ? value - 1 : value));
    }, 260);

    const completeTimer = window.setTimeout(() => {
      onComplete();
    }, 2200);

    return () => {
      window.clearInterval(tickInterval);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <motion.aside
      className={styles.overlay}
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
      aria-label="Mission preloader"
    >
      <motion.div
        className={styles.panel}
        initial={{ scale: 0.96, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className={styles.kickerRow}>
          <span className={styles.kicker}>Mission Clock</span>
          <span className={styles.kicker}>Earth to Mars Transfer</span>
        </div>

        <div className={styles.countdownBlock}>
          <p className={styles.label}>T-minus</p>
          <p className={styles.count}>{countdown}</p>
          <p className={styles.subtitle}>Initializing trajectory, telemetry, and orbital alignment.</p>
        </div>

        <div className={styles.track} aria-hidden="true">
          <svg viewBox="0 0 420 120" className={styles.trajectory}>
            <path d="M30 90C120 20 230 20 390 70" />
          </svg>
          <motion.span
            className={styles.marker}
            animate={{ left: ['6%', '84%'] }}
            transition={{ duration: 1.8, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </motion.aside>
  );
}
