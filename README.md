# AI Tournament Media Studio

**The Canva of Sports Tournaments** — AI-powered branding and social media automation for tournament organizers.

Upload tournament data once. Generate premium-quality posters, banners, social media posts, and branding assets automatically.

## Features

- **AI Brand Kit Engine** — Generate complete visual identities (colors, typography, effects, rules) from style preferences
- **36+ Poster Modules** — Squad, auction, fixtures, match results, awards, ceremonies, and more
- **Smart Rendering Engine** — Programmatic canvas rendering for pixel-perfect alignment
- **Template Studio** — Canva-like editor with layers, tools, and export
- **AI Caption Generator** — Instagram, Facebook, WhatsApp, Twitter, LinkedIn + Hindi/Marathi
- **Bulk Media Kit Generator** — One-click entire tournament graphics package
- **Theme Marketplace** — 20+ built-in styles (IPL, PSL, BBL, Neon, Royal, Gaming, etc.)
- **Multi-Format Export** — PNG, JPEG, PDF, SVG, WebP for all social platforms
- **LiveAuction Integration** — Seamless sync with KT Cricket Auction platform

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15, React 19, TypeScript, TailwindCSS, Framer Motion |
| Backend | NestJS, Node.js, Swagger |
| Graphics | Canvas API, Fabric.js |
| Database | Supabase (PostgreSQL) |
| Monorepo | pnpm workspaces, Turborepo |

## Project Structure

```
├── apps/
│   ├── web/          # Next.js frontend
│   └── api/          # NestJS backend
├── packages/
│   ├── shared/       # Shared types & constants
│   ├── brand-kit/    # AI brand kit generation
│   └── graphics-engine/  # Canvas poster renderer
└── supabase/
    └── migrations/   # Database schema
```

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm 9+

### Installation

```bash
pnpm install
```

### Development

```bash
# Start both frontend and API
pnpm dev

# Or individually
pnpm dev:web   # http://localhost:3000
pnpm dev:api    # http://localhost:4000
```

### Environment

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

Key variables:
- `NEXT_PUBLIC_API_URL` — API URL (default: http://localhost:4000)
- `OPENAI_API_KEY` — For AI caption generation
- `LIVE_AUCTION_API_URL` — KT Cricket Auction integration

## API Documentation

Once the API is running, visit: http://localhost:4000/api/docs

### Key Endpoints

| Endpoint | Description |
|----------|-------------|
| `POST /api/tournaments` | Create tournament |
| `POST /api/branding/generate` | Generate AI brand kit |
| `POST /api/graphics/generate` | Generate single poster |
| `POST /api/graphics/bulk-generate` | Bulk media kit generation |
| `POST /api/captions/generate` | AI social media captions |
| `POST /api/integration/import` | Import from LiveAuction |

## Supported Sports

Cricket (primary), Football, Kabaddi, Volleyball, Badminton, Tennis, Basketball

## Poster Modules

Squad, Captain, Owner, Coach, Auction, Player Sold/Retained/Unsold, Team Reveal, Fixtures, Today's/Tomorrow's/Live Match, Match Result, Player of Match/Series, Orange/Purple Cap, Best Batter/Bowler, Champion, Runner-Up, Sponsor, Countdown, Opening/Closing Ceremony, Points Table, and more.

## LiveAuction Integration

Connects with the [KT Cricket Auction platform](https://github.com/KrushnaThakare/LiveAuction) to:
- Import tournament data, teams, and players
- Auto-generate posters on auction events
- Sync match results and statistics

## License

Proprietary — All rights reserved.
