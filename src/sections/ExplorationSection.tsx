import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import styles from './ExplorationSection.module.css';
import { SectionHeading } from '../components/SectionHeading';
import { gsap } from '../lib/gsap';
import type { ExplorationTopic, ViewMode } from '../types/mission';

type ExplorationSectionProps = {
  topics: ExplorationTopic[];
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  reducedMotion: boolean;
};

export function ExplorationSection({
  topics,
  viewMode,
  onViewModeChange,
  reducedMotion,
}: ExplorationSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedTopicId, setSelectedTopicId] = useState(topics[0]?.id ?? '');

  const activeTopic = useMemo(
    () => topics.find((topic) => topic.id === selectedTopicId) ?? topics[0],
    [topics, selectedTopicId],
  );

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) {
      return undefined;
    }

    const context = gsap.context(() => {
      gsap.from('[data-explore-card]', {
        opacity: 0,
        y: 20,
        stagger: 0.1,
        duration: 0.65,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
        },
      });
    }, sectionRef);

    return () => context.revert();
  }, [reducedMotion]);

  return (
    <section id="exploration" ref={sectionRef} className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <SectionHeading
            eyebrow="Mars Exploration"
            title="Landing is only the opening scene. The real story is what humanity builds next."
            description="Switch perspective between Earth and Mars to compare how each system evolves from testing ground to living frontier."
          />

          <div className={styles.toggle} role="tablist" aria-label="Perspective toggle">
            <button
              type="button"
              className={`${styles.toggleButton} ${viewMode === 'earth' ? styles.toggleActive : ''}`}
              aria-selected={viewMode === 'earth'}
              onClick={() => onViewModeChange('earth')}
            >
              Earth View
            </button>
            <button
              type="button"
              className={`${styles.toggleButton} ${viewMode === 'mars' ? styles.toggleActive : ''}`}
              aria-selected={viewMode === 'mars'}
              onClick={() => onViewModeChange('mars')}
            >
              Mars View
            </button>
          </div>
        </div>

        <div className={styles.grid}>
          <div className={styles.cards}>
            {topics.map((topic) => (
              <motion.button
                key={topic.id}
                type="button"
                className={`${styles.card} ${topic.id === activeTopic.id ? styles.cardActive : ''}`}
                onClick={() => setSelectedTopicId(topic.id)}
                data-explore-card
                whileHover={reducedMotion ? undefined : { y: -6 }}
                transition={{ duration: 0.2 }}
                style={{ ['--accent' as '--accent']: topic.accent } as CSSProperties}
              >
                <span className={styles.cardEyebrow}>{topic.eyebrow}</span>
                <span className={styles.cardTitle}>{topic.title}</span>
                <span className={styles.cardStat}>{topic.stat}</span>
              </motion.button>
            ))}
          </div>

          <div className={styles.panel}>
            <AnimatePresence mode="wait">
              <motion.article
                key={`${activeTopic.id}-${viewMode}`}
                className={styles.panelBody}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.25 }}
              >
                <p className={styles.panelEyebrow}>{activeTopic.eyebrow}</p>
                <h3 className={styles.panelTitle}>{activeTopic.title}</h3>
                <p className={styles.panelSummary}>{activeTopic.description}</p>
                <p className={styles.panelCopy}>
                  {viewMode === 'earth' ? activeTopic.earth : activeTopic.mars}
                </p>

                <div className={styles.surface}>
                  <span className={`${styles.surfacePlanet} ${viewMode === 'earth' ? styles.earth : styles.mars}`} />
                  <div className={styles.surfaceHud}>
                    <span>{viewMode === 'earth' ? 'Prototype Lab' : 'Mars Outpost'}</span>
                    <span>{activeTopic.stat}</span>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
