export type MissionStage = {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  summary: string;
};

export type MilestoneCard = {
  title: string;
  detail: string;
  stat: string;
  accent: string;
};

export type Hotspot = {
  id: string;
  label: string;
  title: string;
  description: string;
  metric: string;
  position: {
    top: string;
    left: string;
  };
};

export type TelemetryItem = {
  id: string;
  label: string;
  value: string;
  description: string;
  threshold: number;
};

export type ExplorationTopic = {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  earth: string;
  mars: string;
  stat: string;
  accent: string;
};

export type ViewMode = 'earth' | 'mars';

export type MissionMetric = {
  label: string;
  value: string;
  detail: string;
};
