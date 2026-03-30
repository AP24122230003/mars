import { motion } from 'framer-motion';
import styles from './HeroSection.module.css';
import { StarfieldCanvas } from '../components/StarfieldCanvas';
import type { MissionMetric } from '../types/mission';

type HeroSectionProps = {
  metrics: MissionMetric[];
  onBeginMission: () => void;
  reducedMotion: boolean;
};

export function HeroSection({
  metrics,
  onBeginMission,
  reducedMotion,
}: HeroSectionProps) {
  const transition = reducedMotion
    ? { duration: 0 }
    : { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <section id="hero" className={styles.section}>
      <StarfieldCanvas reducedMotion={reducedMotion} />

      <div className={styles.backdrop} aria-hidden="true">
        <span className={styles.ringOne} />
        <span className={styles.ringTwo} />
        <span className={styles.glow} />
      </div>

      <div className={styles.inner}>
        <motion.div
          className={styles.copy}
          initial={{ opacity: 0, y: reducedMotion ? 0 : 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transition}
        >
          <p className={styles.eyebrow}>A cinematic mission experience</p>
          <h1 className={styles.title}>Journey to Mars</h1>
          <p className={styles.description}>
            Scroll from the last glow of Earth to the first dust plume on Mars.
            Each chapter turns mission systems, travel physics, and future habitats
            into an immersive digital voyage.
          </p>

          <div className={styles.actions}>
            <button className={styles.primaryAction} type="button" onClick={onBeginMission}>
              Begin Mission
            </button>
            <span className={styles.secondaryMeta}>Frontend-only. Scroll-powered. Presentation-ready.</span>
          </div>
        </motion.div>

        <motion.aside
          className={styles.panel}
          initial={{ opacity: 0, x: reducedMotion ? 0 : 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ ...transition, delay: reducedMotion ? 0 : 0.18 }}
        >
          <p className={styles.panelKicker}>Mission Brief</p>
          <div className={styles.panelGrid}>
            {metrics.map((metric) => (
              <article key={metric.label} className={styles.metricCard}>
                <p className={styles.metricLabel}>{metric.label}</p>
                <p className={styles.metricValue}>{metric.value}</p>
                <p className={styles.metricDetail}>{metric.detail}</p>
              </article>
            ))}
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
