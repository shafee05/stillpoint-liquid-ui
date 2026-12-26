# Stillpoint — Liquid Focus UI

A calm, liquid soft-UI focus companion built with **React, TypeScript and Vite**.
Stillpoint turns a focus session into something tactile: a melting clock timer,
a liquid level tube, a breathing orb, ambient sound and a streak — all in one
phone-shaped surface with soft shadows and gooey micro-interactions.

![Stillpoint liquid focus UI](docs/screenshot.png)

## Features

- **Focus timer** — analog clock ring with 15 / 25 / 50 minute session picker,
  editable task label, and a completion chime with a droplet burst.
- **Liquid widgets** — draggable liquid tube, breathing orb, gooey
  do-not-disturb toggle and a tap-to-grow streak counter.
- **Ambience player** — generated ambient sound (Web Audio, no audio files)
  with a melting album blob.
- **Session history** — completed sessions are kept and shown as a dot trail
  with the most recent finishes.
- **Persistence** — duration, task, level, streak and history survive reloads
  via `localStorage`.
- **Keyboard shortcuts** — `Space` start/pause, `R` reset, `D` do not disturb.
  Press-and-hold reset button for touch.
- **Accessible touches** — ARIA labels, `prefers-reduced-motion` respect,
  PWA manifest and service worker for installability.

## Tech stack

- React 19 + TypeScript
- Vite 8
- Plain CSS (soft-UI / liquid glass styling, no CSS framework)
- Web Audio API for ambience and the completion chime

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

The production build is fully static (relative asset paths), so the `dist/`
output can be hosted on GitHub Pages or any static host.

## Project structure

```
src/
  App.tsx                  session state, layout, shortcuts, history
  main.tsx                 entry point
  styles.css               liquid soft-UI styling
  components/
    ClockTimer.tsx         analog focus ring
    AmbiencePlayer.tsx     generated ambient sound + melting blob
    LiquidTube.tsx         liquid level widget
    BreatheOrb.tsx         breathing orb
    GooToggle.tsx          do-not-disturb goo toggle
    Streak.tsx             streak counter
public/
  icon.svg                 app icon
  manifest.webmanifest     PWA manifest
  sw.js                    service worker
```

## License

Copyright © 2026 Mohammad Shafee. All rights reserved — see [LICENSE](LICENSE).
