import { useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import styles from './App.module.css';
import { explorationTopics, heroMetrics, launchMilestones, missionStages, spaceHotspots, telemetryItems } from './content/mission';
import { MissionProgress } from './components/MissionProgress';
import { Preloader } from './components/Preloader';
import { useMissionScroll } from './hooks/useMissionScroll';
import { useReducedMotionPreference } from './hooks/useReducedMotionPreference';
import { useSessionPreloader } from './hooks/useSessionPreloader';
import { ClosingSection } from './sections/ClosingSection';
import { DeepSpaceSection } from './sections/DeepSpaceSection';
import { EntryLandingSection } from './sections/EntryLandingSection';
import { ExplorationSection } from './sections/ExplorationSection';
import { HeroSection } from './sections/HeroSection';
import { LaunchSection } from './sections/LaunchSection';
import type { ViewMode } from './types/mission';

const navigableIds = missionStages.map((stage) => stage.id);
const observedIds = [...navigableIds, 'closing'];

function App() {
  const prefersReducedMotion = useReducedMotionPreference();
  const { showPreloader, dismissPreloader } = useSessionPreloader();
  const { activeSection, progress } = useMissionScroll(observedIds);
  const [selectedHotspot, setSelectedHotspot] = useState(spaceHotspots[0]?.id ?? '');
  const [viewMode, setViewMode] = useState<ViewMode>('mars');

  const activeProgressSection = useMemo(() => {
    return navigableIds.includes(activeSection) ? activeSection : 'exploration';
  }, [activeSection]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <>
      <a className={styles.skipLink} href="#mission-main">
        Skip to story
      </a>

      <div className={styles.shell}>
        <AnimatePresence>
          {showPreloader ? <Preloader onComplete={dismissPreloader} /> : null}
        </AnimatePresence>

        <MissionProgress
          activeId={activeProgressSection}
          stages={missionStages}
          progress={progress}
          onSelect={scrollToSection}
        />

        <main id="mission-main" className={styles.main}>
          <HeroSection
            reducedMotion={prefersReducedMotion}
            metrics={heroMetrics}
            onBeginMission={() => scrollToSection('launch')}
          />

          <LaunchSection milestones={launchMilestones} reducedMotion={prefersReducedMotion} />

          <DeepSpaceSection
            reducedMotion={prefersReducedMotion}
            hotspots={spaceHotspots}
            selectedHotspot={selectedHotspot}
            onSelectHotspot={setSelectedHotspot}
          />

          <EntryLandingSection items={telemetryItems} reducedMotion={prefersReducedMotion} />

          <ExplorationSection
            topics={explorationTopics}
            reducedMotion={prefersReducedMotion}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
          />

          <ClosingSection
            onReplay={() => scrollToSection('hero')}
            onInspectFuture={() => scrollToSection('exploration')}
          />
        </main>
      </div>
    </>
  );
}

export default App;
