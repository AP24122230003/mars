import type {
  ExplorationTopic,
  Hotspot,
  MilestoneCard,
  MissionMetric,
  MissionStage,
  TelemetryItem,
} from '../types/mission';

export const missionStages: MissionStage[] = [
  {
    id: 'hero',
    label: 'Mission Start',
    eyebrow: 'Chapter 01',
    title: 'Mission Start',
    summary: 'Earth fades to blue light as the mission briefing opens the route to Mars.',
  },
  {
    id: 'launch',
    label: 'Launch',
    eyebrow: 'Chapter 02',
    title: 'Launch from Earth',
    summary: 'Crew, fuel, weather, and timing align for a precise escape burn.',
  },
  {
    id: 'deep-space',
    label: 'Cruise',
    eyebrow: 'Chapter 03',
    title: 'Deep Space Travel',
    summary: 'Navigation, life support, and communication keep the spacecraft alive between worlds.',
  },
  {
    id: 'entry',
    label: 'Entry',
    eyebrow: 'Chapter 04',
    title: 'Mars Entry and Landing',
    summary: 'The calm of cruise gives way to heat, drag, descent, and touchdown.',
  },
  {
    id: 'exploration',
    label: 'Future',
    eyebrow: 'Chapter 05',
    title: 'Mars Exploration',
    summary: 'The landing site becomes a preview of how humanity might live beyond Earth.',
  },
];

export const heroMetrics: MissionMetric[] = [
  {
    label: 'Transit Window',
    value: '7 Months',
    detail: 'Optimal launch corridor from Earth to Mars.',
  },
  {
    label: 'Crew Sync',
    value: '99.98%',
    detail: 'Integrated systems, habitat, and mission readiness.',
  },
  {
    label: 'Signal Delay',
    value: '22 Min',
    detail: 'Peak one-way communications delay at range.',
  },
];

export const launchMilestones: MilestoneCard[] = [
  {
    title: 'Launch Window',
    detail: 'A narrow atmospheric corridor gives the mission its cleanest push toward interplanetary transfer.',
    stat: 'T-00:72',
    accent: 'var(--cyan-300)',
  },
  {
    title: 'Fuel Integrity',
    detail: 'Cryogenic tanks stay within thermal tolerance while the booster stages synchronize ignition timing.',
    stat: '98.7%',
    accent: 'var(--cyan-500)',
  },
  {
    title: 'Crew Readiness',
    detail: 'Cabin pressure, biomedical streams, and onboard autonomy systems remain green across the stack.',
    stat: '4/4 Green',
    accent: 'var(--amber-300)',
  },
  {
    title: 'Escape Burn',
    detail: 'After liftoff, a second timed burn stretches the trajectory from low orbit into deep space.',
    stat: '11.2 km/s',
    accent: 'var(--amber-500)',
  },
];

export const spaceHotspots: Hotspot[] = [
  {
    id: 'navigation',
    label: 'NAV',
    title: 'Autonomous Navigation',
    description: 'Star tracking, inertial guidance, and course correction keep the ship centered on the transfer ellipse.',
    metric: 'Course drift: 0.02 deg',
    position: { top: '26%', left: '26%' },
  },
  {
    id: 'comms',
    label: 'COMMS',
    title: 'Deep Space Communications',
    description: 'A high-gain antenna compresses crew updates, telemetry bursts, and delayed mission control responses.',
    metric: 'Latency: 18m 34s',
    position: { top: '22%', left: '70%' },
  },
  {
    id: 'life-support',
    label: 'ECLSS',
    title: 'Life Support Loop',
    description: 'Closed-loop water recovery, oxygen cycling, and thermal balance preserve every onboard resource.',
    metric: 'Habitat pressure: 14.7 psi',
    position: { top: '62%', left: '33%' },
  },
  {
    id: 'shielding',
    label: 'RAD',
    title: 'Radiation Shielding',
    description: 'Layered tanks and storm shelter zones reduce exposure when solar conditions become unpredictable.',
    metric: 'Storm shelter ready',
    position: { top: '68%', left: '72%' },
  },
];

export const telemetryItems: TelemetryItem[] = [
  {
    id: 'heat-shield',
    label: 'Heat Shield Lock',
    value: '1,540 C',
    description: 'The aeroshell absorbs the first blunt shock as the vehicle collides with Mars atmosphere.',
    threshold: 0.14,
  },
  {
    id: 'guidance',
    label: 'Guidance Trim',
    value: '0.8 deg',
    description: 'Tiny vector changes keep the craft inside the landing corridor while velocity drops aggressively.',
    threshold: 0.36,
  },
  {
    id: 'parachute',
    label: 'Supersonic Chute',
    value: 'Mach 1.7',
    description: 'The parachute blooms into the orange haze and buys the lander the seconds it needs to stabilize.',
    threshold: 0.58,
  },
  {
    id: 'retro',
    label: 'Retro Thrusters',
    value: '31 m/s',
    description: 'Powered descent takes over for the final approach, trading raw speed for controlled placement.',
    threshold: 0.8,
  },
  {
    id: 'touchdown',
    label: 'Touchdown Confirmed',
    value: '0.7 m/s',
    description: 'The final dust plume settles and the lander locks into a stable, habitable operations state.',
    threshold: 0.96,
  },
];

export const explorationTopics: ExplorationTopic[] = [
  {
    id: 'habitat',
    title: 'Modular Habitat',
    eyebrow: 'Living Systems',
    description: 'A layered habitat network turns the landing site into a resilient frontier base.',
    earth: 'Prototype habitation modules can be rehearsed in Earth analog deserts and closed-loop urban labs.',
    mars: 'Inflatable shells, regolith shielding, and modular docking nodes create the first long-stay neighborhood.',
    stat: '96 hrs setup',
    accent: 'var(--cyan-400)',
  },
  {
    id: 'water',
    title: 'Water Recovery',
    eyebrow: 'Resource Loop',
    description: 'The search for ice becomes the foundation for fuel, agriculture, and human survival.',
    earth: 'Subsurface sensing, extraction robotics, and purification systems can be tested in remote polar terrain.',
    mars: 'Ice mining and atmospheric capture build a water loop that feeds life support and propellant production.',
    stat: '38 L / sol',
    accent: 'var(--cyan-300)',
  },
  {
    id: 'energy',
    title: 'Energy Field',
    eyebrow: 'Power Grid',
    description: 'Distributed energy systems keep the site resilient through dust, distance, and long Martian nights.',
    earth: 'Hybrid solar and battery fields provide a rehearsal for off-grid resilience and power balancing.',
    mars: 'Solar sails, storage packs, and compact reactors create a flexible microgrid for exploration crews.',
    stat: '4.8 MW peak',
    accent: 'var(--amber-300)',
  },
  {
    id: 'biosphere',
    title: 'Survival Biosphere',
    eyebrow: 'Future Colony',
    description: 'Food, oxygen, and psychological comfort depend on designing systems that feel alive, not improvised.',
    earth: 'Controlled farming stacks validate crop cycles, lighting recipes, and maintenance rhythms before departure.',
    mars: 'Pressurized greenhouses turn the outpost from a survival machine into the beginning of a living settlement.',
    stat: '14 crop strains',
    accent: 'var(--amber-500)',
  },
];
