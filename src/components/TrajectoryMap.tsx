import styles from './TrajectoryMap.module.css';

type TrajectoryMapProps = {
  progress: number;
};

const pathLength = 422;

export function TrajectoryMap({ progress }: TrajectoryMapProps) {
  const clamped = Math.min(1, Math.max(0, progress));
  const markerX = 8 + clamped * 74;
  const markerY = 82 - clamped * 56;

  return (
    <div className={styles.frame}>
      <svg viewBox="0 0 420 220" className={styles.svg} aria-hidden="true">
        <defs>
          <linearGradient id="trajectoryGradient" x1="0%" x2="100%" y1="50%" y2="50%">
            <stop offset="0%" stopColor="rgba(140, 211, 255, 0.25)" />
            <stop offset="50%" stopColor="rgba(87, 182, 255, 0.95)" />
            <stop offset="100%" stopColor="rgba(255, 173, 82, 0.95)" />
          </linearGradient>
        </defs>
        <path className={styles.pathBase} d="M34 176C120 36 248 38 384 70" />
        <path
          className={styles.pathGlow}
          d="M34 176C120 36 248 38 384 70"
          style={{
            strokeDasharray: pathLength,
            strokeDashoffset: pathLength - pathLength * clamped,
          }}
        />
      </svg>

      <span className={`${styles.planet} ${styles.earth}`} />
      <span className={`${styles.planet} ${styles.mars}`} />
      <span className={styles.marker} style={{ left: `${markerX}%`, top: `${markerY}%` }} />
      <span className={styles.labelEarth}>Earth</span>
      <span className={styles.labelMars}>Mars</span>
    </div>
  );
}
