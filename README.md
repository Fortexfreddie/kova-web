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
| `pnpm build` | Build the server-rendered site |
| `pnpm start` | Serve the production build at `http://localhost:4173` |
| `pnpm preview` | Alias for `pnpm start` |
| `pnpm typecheck` | Run TypeScript checks |
| `pnpm lint` | Run ESLint |
| `pnpm check` | Run type checking and linting |
| `pnpm og:image` | Regenerate the 1200×630 social preview at `public/og.jpg` |

## Share links

Share URLs use `https://www.kovadml.com/share/<kind>/<id>` for properties,
products, web-side posts, agents, sellers, showrooms and invites. Each link is
resolved on the server, rendered as a browser landing page, and given
content-aware Open Graph/Twitter metadata plus a 1200×630 generated preview.
When a link cannot resolve, or a post has no usable image, the static
`public/og.jpg` is used instead. The site must run on a server runtime (Vercel
or another Next.js server host), not as a static export.

See [`docs/share-links.md`](docs/share-links.md) for the URL contract, backend
endpoints, media rules, fallbacks and Android App Links verification.

## Tech Stack

- Next.js
- React
- TypeScript

---

*Developer: Kamsiyochukwu F. Ekwem | Client: Kova | Started: April 2026*
