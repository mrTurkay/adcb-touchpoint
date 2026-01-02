# ADCB TouchPoints

A Next.js application for ADCB TouchPoints rewards program with bilingual support (English/Arabic).

## Prerequisites

- Node.js 18+
- npm or yarn

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Generate runtime config

This step converts TypeScript data files to JSON for runtime loading:

```bash
npm run generate:config
```

### 3. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Project Structure

```
src/
├── app/[lang]/          # Next.js pages (en/ar routing)
├── components/          # React components
├── data/                # TypeScript data sources
├── dictionaries/        # Translation files (en.json, ar.json)
├── hooks/               # React hooks for runtime data
├── contexts/            # React contexts
├── types/               # TypeScript definitions
└── lib/                 # Utilities

scripts/
├── generate-config.js   # Converts TS data → JSON
├── create-distribution.js # Creates static distribution
└── templates/           # Documentation for distribution

public/
├── data/                # Generated JSON (gitignored)
├── banners/             # Banner images
├── partners/            # Partner logos
├── offers/              # Offer images
└── ...                  # Other assets
```

## Available Scripts

| Command                   | Description                        |
| ------------------------- | ---------------------------------- |
| `npm run dev`             | Start development server           |
| `npm run build`           | Production build                   |
| `npm run generate:config` | Generate runtime JSON from TS data |
| `npm run build:dist`      | Build static distribution package  |
| `npm run lint`            | Run ESLint                         |

## Building for Static Distribution

To create a static distribution for clients:

```bash
# Full build (generates config + builds + creates dist)
npm run build:dist
```

This creates a `/dist` folder ready for deployment. See `DEVELOPMENT_PLAN.md` for detailed workflow.

## Environment Variables

Create `.env.local` for local development:

```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

## Documentation

- `DEVELOPMENT_PLAN.md` - Development workflow and maintenance guide
- `dist/README.md` - Hosting guide (in distribution)
- `dist/CLIENT_GUIDE.md` - Client content editing guide
- `dist/DISTRIBUTION_SUMMARY.md` - Feature overview
