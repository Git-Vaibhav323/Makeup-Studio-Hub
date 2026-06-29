# Makeup Studio Hub

A pnpm monorepo with a React + Vite frontend for the Makeup Studio website.

## Prerequisites

- [Node.js](https://nodejs.org/) 20 or later
- [pnpm](https://pnpm.io/) 9 or later (`npm install -g pnpm`)

## Quick start

From the project root:

```bash
pnpm install
pnpm dev
```

The app runs at **http://localhost:5173** by default.

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start the Makeup Studio frontend dev server |
| `pnpm build` | Typecheck and build all packages |
| `pnpm --filter @workspace/makeup-studio build` | Build the frontend for production |
| `pnpm --filter @workspace/makeup-studio serve` | Preview the production build |

## Project structure

- `artifacts/makeup-studio/` — Main website (React, Vite, Tailwind)
- `artifacts/api-server/` — Optional Express API server
- `lib/` — Shared libraries (API client, database schema, etc.)

## Deploy on Vercel

Import [the repository](https://github.com/Git-Vaibhav323/Makeup-Studio-Hub) on [Vercel](https://vercel.com/new).

**Important:** set **Root Directory** to the repository root (leave blank) or to `artifacts/makeup-studio`. Do **not** use `artifacts/api-server` — that is a backend package, not the website.

| Root Directory | Action |
|----------------|--------|
| *(blank / repo root)* | Uses root `vercel.json` automatically |
| `artifacts/makeup-studio` | Uses `artifacts/makeup-studio/vercel.json` |

Both options build the static React site. Click **Deploy** — no extra env vars required.

## Environment variables (optional)

The dev server uses sensible defaults. Override if needed:

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `5173` | Dev server port |
| `BASE_PATH` | `/` | Base URL path for the app |

Example:

```bash
# Windows PowerShell
$env:PORT=3000; pnpm dev

# macOS / Linux
PORT=3000 pnpm dev
```
