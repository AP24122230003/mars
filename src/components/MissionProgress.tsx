import type { CSSProperties } from 'react';
import styles from './MissionProgress.module.css';
import type { MissionStage } from '../types/mission';

type MissionProgressProps = {
  stages: MissionStage[];
  activeId: string;
  progress: number;
  onSelect: (id: string) => void;
};

export function MissionProgress({
  stages,
  activeId,
  progress,
  onSelect,
}: MissionProgressProps) {
  return (
    <nav className={styles.nav} aria-label="Mission sections">
      <div className={styles.progressMeta}>
        <span className={styles.kicker}>Mission Progress</span>
        <span className={styles.percent}>{Math.round(progress * 100)}%</span>
      </div>

      <div className={styles.progressTrack} aria-hidden="true">
        <span
          className={styles.progressFill}
          style={{ ['--progress' as '--progress']: Math.max(progress, 0.06) } as CSSProperties}
        />
      </div>

      <div className={styles.stageList}>
        {stages.map((stage, index) => {
          const isActive = stage.id === activeId;

          return (
            <button
              key={stage.id}
              className={`${styles.stageButton} ${isActive ? styles.active : ''}`}
              type="button"
              onClick={() => onSelect(stage.id)}
              aria-current={isActive ? 'step' : undefined}
            >
              <span className={styles.index}>{String(index + 1).padStart(2, '0')}</span>
              <span className={styles.label}>{stage.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
