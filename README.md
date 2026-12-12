# Portfolio

The personal site of ZX Ching, a backend engineer at Rakuten in Tokyo who runs on coffee.

**Live at https://ching4098.github.io/portfolio/**

It covers where I've worked, what I build, a few side projects (one of them a live maze-solver race you can watch in the browser), the VRSight demo from CHI 2025, and my resume.

Built with React, Vite, Tailwind CSS and Framer Motion. Every push to `main` deploys to GitHub Pages.

## Run it locally

```bash
npm ci
npm run dev
```

## Libraries

The reusable parts live in `packages/` as npm workspaces. The site imports them like any other package.

| Package | What it does |
| --- | --- |
| [`@ching4098/maze`](packages/maze) | Random mazes and step-recording BFS, Dijkstra and A* solvers. |
| [`@ching4098/dither`](packages/dither) | Ordered-dither pixel patterns from any shape, with React parts for a reveal, a scroll gauge and a live favicon. |
| [`@ching4098/section-pager`](packages/section-pager) | A React hook that moves one full-screen section per gesture, behind a colour wipe. |

Run every package's tests with `npm test`.
