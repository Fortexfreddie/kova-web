# Kova Website

The Kova website is a landing experience for a student housing and campus marketplace.

## Getting Started

### Prerequisites

- Node.js
- pnpm

### Setup

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Available Commands

| Command | Purpose |
|---------|---------|
| `pnpm dev` | Start the local development server |
| `pnpm build` | Build the static site into `out/` |
| `pnpm preview` | Preview the static build at `http://localhost:4173` |
| `pnpm typecheck` | Run TypeScript checks |
| `pnpm lint` | Run ESLint |
| `pnpm check` | Run type checking and linting |
| `pnpm og:image` | Regenerate the 1200×630 social preview at `public/og.jpg` |

## Share links

Share URLs use `https://www.kovadml.com/share/<kind>/<id>` for properties,
products, agents, sellers, showrooms and invites. The site provides an
app-open landing page and Android App Links verification; Flutter integration
is still pending. See [`docs/share-links.md`](docs/share-links.md) for setup
and deployment details.

## Tech Stack

- Next.js
- React
- TypeScript

---

*Developer: Kamsiyochukwu F. Ekwem | Client: Kova | Started: April 2026*
