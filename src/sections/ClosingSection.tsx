import { motion } from 'framer-motion';
import styles from './ClosingSection.module.css';

type ClosingSectionProps = {
  onReplay: () => void;
  onInspectFuture: () => void;
};

export function ClosingSection({
  onReplay,
  onInspectFuture,
}: ClosingSectionProps) {
  return (
    <section id="closing" className={styles.section}>
      <div className={styles.inner}>
        <motion.div
          className={styles.panel}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
        >
          <p className={styles.eyebrow}>Final Transmission</p>
          <h2 className={styles.title}>Mars is not the ending. It is the first proof that humanity can design a future beyond one world.</h2>
          <p className={styles.copy}>
            The mission closes with a landing, but the story keeps expanding into habitats, power grids, crop cycles, and the next departure window.
          </p>

          <div className={styles.actions}>
            <button type="button" className={styles.primaryAction} onClick={onReplay}>
              Replay Journey
            </button>
            <button type="button" className={styles.secondaryAction} onClick={onInspectFuture}>
              Inspect Future Systems
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
