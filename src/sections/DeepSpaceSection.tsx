import { useEffect, useMemo, useRef, useState } from 'react';
import styles from './DeepSpaceSection.module.css';
import { SectionHeading } from '../components/SectionHeading';
import { TrajectoryMap } from '../components/TrajectoryMap';
import { gsap, ScrollTrigger } from '../lib/gsap';
import type { Hotspot } from '../types/mission';

type DeepSpaceSectionProps = {
  hotspots: Hotspot[];
  selectedHotspot: string;
  onSelectHotspot: (id: string) => void;
  reducedMotion: boolean;
};

export function DeepSpaceSection({
  hotspots,
  selectedHotspot,
  onSelectHotspot,
  reducedMotion,
}: DeepSpaceSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const [travelProgress, setTravelProgress] = useState(reducedMotion ? 1 : 0.12);

  const activeHotspot = useMemo(
    () => hotspots.find((item) => item.id === selectedHotspot) ?? hotspots[0],
    [hotspots, selectedHotspot],
  );

  useEffect(() => {
    if (!sectionRef.current || !pinRef.current) {
      return undefined;
    }

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: '(min-width: 960px)',
      },
      (context) => {
        const isDesktop = Boolean(context.conditions?.desktop) && !reducedMotion;

        const trigger = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top top',
          end: isDesktop ? '+=220%' : 'bottom bottom',
          pin: isDesktop ? pinRef.current : false,
          scrub: true,
          anticipatePin: 1,
          onUpdate: (self) => setTravelProgress(reducedMotion ? 1 : self.progress),
        });

        if (!reducedMotion) {
          gsap.from('[data-deep-copy]', {
            opacity: 0,
            y: 24,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 68%',
            },
          });

          gsap.to('[data-star-layer]', {
            backgroundPosition: '0 240px',
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: true,
            },
          });

          gsap.to('[data-ship]', {
            xPercent: 8,
            yPercent: -10,
            rotate: 2,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: true,
            },
          });

          gsap.from('[data-hotspot]', {
            opacity: 0,
            scale: 0.72,
            stagger: 0.08,
            duration: 0.45,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 62%',
            },
          });
        }

        return () => trigger.kill();
      },
    );

    return () => mm.revert();
  }, [reducedMotion]);

  return (
    <section id="deep-space" ref={sectionRef} className={styles.section}>
      <div ref={pinRef} className={styles.pin}>
        <div className={styles.inner} data-star-layer>
          <div className={styles.copy} data-deep-copy>
            <SectionHeading
              eyebrow="Deep Space Travel"
              title="The longest part of the mission is quiet, technical, and alive with invisible systems."
              description="Scroll through the cruise phase to move the ship farther from Earth, draw the transfer path toward Mars, and inspect the systems that make the journey survivable."
            />

            <div className={styles.progressHud}>
              <div>
                <p className={styles.hudLabel}>Journey Progress</p>
                <p className={styles.hudValue}>{Math.round(travelProgress * 100)}%</p>
              </div>
              <div>
                <p className={styles.hudLabel}>Distance Covered</p>
                <p className={styles.hudValue}>{Math.round(140 * travelProgress)}M mi</p>
              </div>
              <div>
                <p className={styles.hudLabel}>Signal Delay</p>
                <p className={styles.hudValue}>{Math.round(4 + travelProgress * 18)} min</p>
              </div>
            </div>
          </div>

          <div className={styles.visual}>
            <TrajectoryMap progress={travelProgress} />

            <div className={styles.spacecraft} data-ship aria-hidden="true">
              <span className={styles.core} />
              <span className={styles.panelLeft} />
              <span className={styles.panelRight} />
              <span className={styles.nozzle} />
            </div>

            {hotspots.map((hotspot) => (
              <button
                key={hotspot.id}
                type="button"
                className={`${styles.hotspot} ${hotspot.id === activeHotspot.id ? styles.hotspotActive : ''}`}
                style={hotspot.position}
                onClick={() => onSelectHotspot(hotspot.id)}
                aria-pressed={hotspot.id === activeHotspot.id}
                data-hotspot
              >
                <span className={styles.hotspotPulse} aria-hidden="true" />
                <span className={styles.hotspotLabel}>{hotspot.label}</span>
              </button>
            ))}
          </div>

          <aside className={styles.panel}>
            <p className={styles.panelKicker}>Systems Focus</p>
            <h3 className={styles.panelTitle}>{activeHotspot.title}</h3>
            <p className={styles.panelCopy}>{activeHotspot.description}</p>
            <p className={styles.panelMetric}>{activeHotspot.metric}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
