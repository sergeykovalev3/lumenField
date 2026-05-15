<div align="center">

# Lumen Field

<p align="center">Built by <a href="https://skovalev.com">Sergey Kovalev</a></p>

**A membership & treasury coordination landing** — premium dark UI, abstract **Three.js** hero, **GSAP** reveals, and **live** crypto spot prices for real data integration.

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL-000000?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)

<br />

![Stack](https://skillicons.dev/icons?i=nextjs,react,ts,sass,threejs,vercel,eslint&perline=7)

<p align="center">
  <sub><strong>Also in use:</strong> GSAP · ScrollTrigger · @react-three/fiber · @react-three/drei · IBM Plex Mono · Sora</sub>
</p>

---

[Repository](#repository) · [Preview](#preview) · [Features](#features) · [Tech stack](#tech-stack) · [Getting started](#getting-started) · [Environment](#environment) · [Scope](#scope)

</div>

<br />

## Preview

<p align="center">
  <img src="public/opengraph.jpg" alt="Lumen Field — landing preview and OG image" width="920" />
</p>

<br />

## Features

| | |
| :--- | :--- |
| **Marketing surface** | Single-page narrative: manifesto, membership tiers, treasury teaser, roadmap epochs, community CTA — copy in **English**, web3‑infra tone without meme hype. |
| **Visual system** | **SCSS Modules** + design tokens (no Tailwind), glass panels, neon rim accents, responsive grid, accessible focus states. |
| **Hero** | **React Three Fiber** scene (dynamic import): abstract luminous field, pointer‑aware, tuned for LCP (DPR cap, unmount when off‑screen on capable viewports). |
| **Motion** | **GSAP** + **ScrollTrigger** for section reveals and staged UI; scroll is **native** for predictable behavior across browsers. |
| **Market Field** | Server-side fetch of spot prices from **CoinGecko** public API (`/coins/markets`), **60s** ISR-style revalidation, loading skeleton via **Suspense**. |

<br />

## Tech stack

| Layer | Tools |
| :--- | :--- |
| Framework | **Next.js 16** (App Router) |
| UI | **React 19**, **SCSS** / `*.module.scss` |
| Types | **TypeScript** |
| 3D | **three**, **@react-three/fiber**, **@react-three/drei** |
| Animation | **gsap**, **ScrollTrigger** |
| Fonts | **Sora**, **IBM Plex Mono** (next/font) |
| Quality | **ESLint** (next/core-web-vitals) |

<p align="center">
  <img src="https://img.shields.io/badge/Animations-GSAP-88CE02?style=flat-square&logo=greensock&logoColor=white" alt="GSAP" />
  <img src="https://img.shields.io/badge/3D-R3F-000000?style=flat-square&logo=react&logoColor=61DAFB" alt="R3F" />
</p>

<br />

## Repository

[github.com/sergeykovalev3/Lumen-Field](https://github.com/sergeykovalev3/Lumen-Field)

## Getting started

```bash
git clone https://github.com/sergeykovalev3/Lumen-Field.git
cd Lumen-Field
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve production build locally |
| `npm run lint` | ESLint |

<br />

## Environment

**No API keys** are required — CoinGecko public endpoints work out of the box.

Optional, for correct absolute URLs in metadata when deploying:

```env
NEXT_PUBLIC_SITE_URL=https://lumen-field.vercel.app
```

Use your production domain instead if it differs. On **Vercel**, `VERCEL_URL` is used as a fallback when this is unset.

<br />

## Project layout (high level)

```
app/                  # App Router — layout, pages, global SCSS
components/
  header/             # Fixed nav, mobile drawer
  hero/               # Canvas / R3F entry
  sections/           # Landing sections + reveals
  shell/              # Page frame, scroll bridge, parallax root
  ui/                 # Buttons
  visual/             # Shared visuals, atmosphere
lib/                  # Markets fetch, scroll lock, GSAP helpers
public/               # Favicons, opengraph image
```

<br />

## Scope

- **Live data**: **Market Field** prices come from a public market API.
- **Interface only**: wallet linking, minting, on-chain voting, treasury movements and custody have no blockchain logic behind them.

<br />

<div align="center">

[![Deploy with Vercel](https://vercel.com/static/button/deploy-button.svg)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fsergeykovalev3%2FLumen-Field)

</div>
