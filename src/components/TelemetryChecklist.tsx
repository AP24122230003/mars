import { AnimatePresence, motion } from 'framer-motion';
import styles from './TelemetryChecklist.module.css';
import type { TelemetryItem } from '../types/mission';

type TelemetryChecklistProps = {
  items: TelemetryItem[];
  progress: number;
  activeId: string;
  onSelect: (id: string) => void;
};

export function TelemetryChecklist({
  items,
  progress,
  activeId,
  onSelect,
}: TelemetryChecklistProps) {
  const activeItem = items.find((item) => item.id === activeId) ?? items[0];

  return (
    <div className={styles.panel}>
      <div className={styles.list}>
        {items.map((item) => {
          const isActive = item.id === activeId;
          const isComplete = progress >= item.threshold;

          return (
            <button
              key={item.id}
              className={`${styles.item} ${isActive ? styles.active : ''}`}
              type="button"
              onClick={() => onSelect(item.id)}
              aria-pressed={isActive}
            >
              <span className={`${styles.badge} ${isComplete ? styles.complete : ''}`} />
              <span className={styles.itemBody}>
                <span className={styles.itemLabel}>{item.label}</span>
                <span className={styles.itemValue}>{item.value}</span>
              </span>
              <span className={styles.itemState}>{isComplete ? 'Complete' : 'Tracking'}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeItem.id}
          className={styles.detail}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.25 }}
        >
          <p className={styles.detailKicker}>Focused Telemetry</p>
          <h3 className={styles.detailTitle}>{activeItem.label}</h3>
          <p className={styles.detailCopy}>{activeItem.description}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
