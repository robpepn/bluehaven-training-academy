# Blue Haven Training Academy

Internal training web app for Blue Haven Pools & Spas (SC, NC, GA).
Trains Project Managers, Construction Managers, and General Managers on
company standards, phase-by-phase construction practices, and operational tools.

## Tech stack

- React 18 + Vite
- Tailwind CSS v3
- lucide-react icons

## Current curriculum status

Four fully built modules:

1. Plan Review & Layout
2. Project Sheet Mastery
3. Permits & 811 (location-agnostic: SC/NC/GA)
4. Excavation

Plus 13 placeholder Foundation phases and a 52-topic GM Advanced track skeleton.

## Important editorial rules (keep these when editing content)

- Blue Haven operates in SC, NC, and GA. Never write curriculum as if
  Hilton Head-specific behavior is universal. Note jurisdictional variability.
- Permit timelines range from same-day to 3+ months depending on municipality.
- Documentation requirements vary by jurisdiction; teach trainees to verify
  with the specific municipality.
- "RBB" means Raised Bond Beam.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
```

Output goes to `dist/` — deployable to Cloudflare Pages, Netlify, or Lovable hosting.
