# Fireblaze — Ignite the Future

An **independent mobile-first UI/UX redesign concept** for the Fireblaze learning
ecosystem, built as a functional, interactive prototype for a presentation to
Fireblaze Technologies leadership.

> **This is an independent, unofficial concept.** It is not affiliated with or
> endorsed by Fireblaze Technologies. All figures marked *sample* or *proposed*
> are illustrative and are **not** official Fireblaze claims. No statistics,
> testimonials, or placement guarantees have been invented.

Created by **Abhishek Jha** — Creative Developer · UI/UX Designer · Product Builder.

---

## What it is

A cinematic, mobile-first product experience that maps the full imagined
Fireblaze journey — **Learn → Build → Compete → Connect → Grow** — onto a
five-block "F" brand system derived from the supplied logo.

Highlights:

- **Cinematic logo-assembly splash** built from the five brand blocks.
- **Floating glass dock** navigation for mobile, side rail on desktop.
- **The Ignition Dashboard** — progress, streaks, XP and the reward ladder.
- **The Skill Universe** — a 3D constellation of skills.
- **Hackathon Arena / Tech League** with team workspaces and countdowns.
- **Daily challenges** and a **Blaze Reward System** (Spark → Fireblaze Elite).
- **CampusX Command Center** for ambassadors and campus events.
- **Community feed**, **BLAZE AI assistant**, **Career Hub** and company ecosystem.
- **Dual themes** (Obsidian / Crystal), reduced-motion support, and a global
  cinematic background.
- **Executive Presentation Mode** with a cross-route guided product tour.
- **PWA** — installable, offline-capable, with generated app icons.

## Tech stack

- **Vite 8** + **React 19** + **TypeScript**
- **Tailwind CSS v3** with a CSS-variable theme system
- **three.js** + **@react-three/fiber** + **@react-three/drei** for 3D scenes
- **framer-motion** for animation
- **zustand** (+ `persist`) for theme / app / tour state
- **react-router-dom** with per-route `lazy()` code splitting
- **vite-plugin-pwa** for the service worker and manifest
- **oxlint** for linting

## Run locally

```bash
npm install
npm run dev      # development server
npm run build    # type-check + production build (emits PWA service worker)
npm run preview  # preview the production build
npm run lint     # oxlint
```

## Honesty & scope

- Every fabricated-data-looking element is labelled **SAMPLE** or **PROPOSED**.
- The BLAZE assistant is a **scripted demo** — no API keys, live model, or real
  Fireblaze data are used.
- Public figures are sourced from Fireblaze's public sites and clearly cited.
- This project lives in its own repository and does **not** modify any of the
  creator's other repositories.

## Official references

- [fireblaze.in](https://fireblaze.in/)
- [fireblazeaischool.in](https://fireblazeaischool.in/)
- [CampusX Ambassadors](https://fireblazeaischool.in/campusx-ambassadors/)
- [Tech League](https://fireblazeaischool.in/tech-league/)
