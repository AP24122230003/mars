import { useEffect, useRef, type CSSProperties } from 'react';
import { motion } from 'framer-motion';
import styles from './LaunchSection.module.css';
import { SectionHeading } from '../components/SectionHeading';
import { gsap } from '../lib/gsap';
import type { MilestoneCard } from '../types/mission';

type LaunchSectionProps = {
  milestones: MilestoneCard[];
  reducedMotion: boolean;
};

export function LaunchSection({ milestones, reducedMotion }: LaunchSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) {
      return undefined;
    }

    const context = gsap.context(() => {
      gsap.from('[data-launch-copy]', {
        opacity: 0,
        y: 32,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
        },
      });

      gsap.to('[data-earth-layer]', {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('[data-cloud-layer]', {
        yPercent: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('[data-rocket-layer]', {
        yPercent: -22,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.from('[data-launch-card]', {
        opacity: 0,
        y: 24,
        stagger: 0.12,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '[data-launch-cards]',
          start: 'top 80%',
        },
      });
    }, sectionRef);

    return () => context.revert();
  }, [reducedMotion]);

  return (
    <section id="launch" ref={sectionRef} className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.copy} data-launch-copy>
          <SectionHeading
            eyebrow="Launch from Earth"
            title="Escape velocity starts in the last calm seconds before ignition."
            description="Cloud decks peel away, the booster stack locks into sequence, and the mission leaves Earth with a controlled burst of force. Scroll to feel the climb."
          />
        </div>

        <div className={styles.visual}>
          <div className={styles.horizon} data-earth-layer />
          <div className={`${styles.cloud} ${styles.cloudNear}`} data-cloud-layer />
          <div className={`${styles.cloud} ${styles.cloudFar}`} data-cloud-layer />
          <div className={styles.trail} data-rocket-layer />
          <div className={styles.rocket} data-rocket-layer aria-hidden="true">
            <span className={styles.rocketBody} />
            <span className={styles.rocketWindow} />
            <span className={styles.finLeft} />
            <span className={styles.finRight} />
          </div>
        </div>

        <div className={styles.cards} data-launch-cards>
          {milestones.map((milestone) => (
            <motion.article
              key={milestone.title}
              className={styles.card}
              data-launch-card
              whileHover={reducedMotion ? undefined : { y: -8, rotateX: 4 }}
              transition={{ duration: 0.22 }}
              style={{ ['--accent' as '--accent']: milestone.accent } as CSSProperties}
            >
              <p className={styles.cardStat}>{milestone.stat}</p>
              <h3 className={styles.cardTitle}>{milestone.title}</h3>
              <p className={styles.cardDetail}>{milestone.detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
