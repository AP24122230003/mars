import { useEffect, useMemo, useRef, useState } from 'react';
import styles from './EntryLandingSection.module.css';
import { SectionHeading } from '../components/SectionHeading';
import { TelemetryChecklist } from '../components/TelemetryChecklist';
import { gsap, ScrollTrigger } from '../lib/gsap';
import type { TelemetryItem } from '../types/mission';

type EntryLandingSectionProps = {
  items: TelemetryItem[];
  reducedMotion: boolean;
};

export function EntryLandingSection({
  items,
  reducedMotion,
}: EntryLandingSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(reducedMotion ? 1 : 0.05);
  const [manualFocus, setManualFocus] = useState<string | null>(null);

  const autoFocus = useMemo(() => {
    return [...items].reverse().find((item) => progress >= item.threshold)?.id ?? items[0]?.id ?? '';
  }, [items, progress]);

  const activeId = manualFocus ?? autoFocus;
  const velocity = Math.round(12800 - progress * 12799);
  const altitude = Math.max(1, Math.round(125 - progress * 124));

  useEffect(() => {
    if (!sectionRef.current) {
      return undefined;
    }

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 70%',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => setProgress(reducedMotion ? 1 : self.progress),
    });

    const context = gsap.context(() => {
      if (!reducedMotion) {
        gsap.from('[data-entry-copy]', {
          opacity: 0,
          y: 24,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        });

        gsap.to('[data-capsule]', {
          yPercent: 44,
          scale: 0.92,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => {
      context.revert();
      trigger.kill();
    };
  }, [reducedMotion]);

  return (
    <section id="entry" ref={sectionRef} className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.copy} data-entry-copy>
          <SectionHeading
            eyebrow="Mars Entry and Landing"
            title="Blue silence shifts into orange heat as the lander fights for a controlled descent."
            description="The final minutes are a chain of precise transitions. Follow the entry corridor, watch telemetry tighten, and inspect each critical landing checkpoint."
          />

          <div className={styles.stats}>
            <article>
              <p className={styles.statLabel}>Velocity</p>
              <p className={styles.statValue}>{velocity.toLocaleString()} km/h</p>
            </article>
            <article>
              <p className={styles.statLabel}>Altitude</p>
              <p className={styles.statValue}>{altitude} km</p>
            </article>
            <article>
              <p className={styles.statLabel}>Descent Progress</p>
              <p className={styles.statValue}>{Math.round(progress * 100)}%</p>
            </article>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.entryCorridor}>
            <span className={styles.heatGlow} />
            <span className={styles.speedLines} />
            <div className={styles.capsule} data-capsule aria-hidden="true">
              <span className={styles.shield} />
              <span className={styles.core} />
              <span className={styles.flare} />
            </div>
          </div>
        </div>

        <div className={styles.telemetry}>
          <TelemetryChecklist
            items={items}
            progress={progress}
            activeId={activeId}
            onSelect={setManualFocus}
          />
        </div>
      </div>
    </section>
  );
}
