# Journey to Mars

Journey to Mars is a premium frontend-only storytelling experience built for a challenge-ready presentation. It turns a Mars mission into an immersive sequence of cinematic sections, scroll-led transitions, and interactive mission systems without relying on a backend.

## Tech Stack

- React + Vite + TypeScript
- GSAP + ScrollTrigger for scroll choreography
- Framer Motion for UI transitions and microinteractions
- CSS Modules with shared design tokens
- Vitest + React Testing Library

## Highlights

- Session-based cinematic preloader with a countdown and transfer path motif
- Five-part narrative arc from Earth launch to Mars exploration
- Meaningful scroll effects: launch parallax, pinned deep-space travel, and descent-driven landing telemetry
- Interactive mission hotspots, landing checklist controls, hover-reactive milestone cards, and an Earth/Mars perspective toggle
- Responsive layouts for desktop, tablet, and mobile with reduced-motion support and keyboard-friendly controls
- Lightweight visuals built from CSS, SVG, Canvas, and component architecture for easy deployment

## Project Structure

```text
src/
  components/
  content/
  hooks/
  lib/
  sections/
  styles/
  types/
```

## Getting Started

```bash
npm install
npm run dev
```

Open the local Vite URL in your browser to explore the experience.

## Available Scripts

```bash
npm run dev
npm run build
npm run preview
npm run test
```

## Deployment

This project builds to a static bundle, so it can be deployed directly to:

- Vercel
- Netlify
- GitHub Pages

Use `npm run build` and deploy the generated `dist/` directory.

## Accessibility and Performance Notes

- Honors `prefers-reduced-motion`
- Uses semantic buttons and visible focus states for all custom interactions
- Keeps major animation work on transforms and opacity
- Avoids heavy video and 3D assets in favor of efficient code-driven visuals
