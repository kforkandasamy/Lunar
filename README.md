# Lunar

A quiet, scroll-driven daily horoscope experience built with **React**, **Three.js**, **Lenis**, and **GSAP**.

## Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

Deploy `dist/` directly to **Vercel** or **Netlify** (framework preset: Vite, build command: `npm run build`, output directory: `dist`).

## Folder Structure

```
public/
  textures/
    moon_2k.jpg             # 2K lunar albedo texture
src/
  components/
    LoadingScreen.jsx       # Pulsing moon loader while WebGL textures initialize
    MoonCanvas.jsx          # Three.js lunar sphere, normal map, rim glow, starfield
    OnboardingForm.jsx      # Minimal underlined birth-details form on #000
    ProgressIndicator.jsx   # Clickable section ticks/dots
    ReadingStage.jsx        # Lenis scroll track, soft snapping, GSAP text transitions
  content/
    horoscopeBank.js        # Editorial copy pools per section, element, and modality
  lib/
    horoscopeService.js     # Clean service boundary (swappable for a live astrology API)
    lunarTextures.js        # Texture loader + seamless Sobel tangent-space normal generator
    prng.js                 # FNV-1a hash & Mulberry32 deterministic PRNG
    zodiac.js               # Sun sign, rising sign approximation, and lunar phase math
  styles/
    lunar.css               # Pure #000 editorial layout, typography, and responsive rules
```

## Design & Technical Decisions

- **Decoupled Scroll-to-Rotation**: Rather than binding mesh rotation directly to raw `window.scrollY`, Lenis normalizes wheel/trackpad/touch inertia across a `600vh` virtual track into a `0..5` scroll target ref. Inside Three.js's `requestAnimationFrame` loop, the moon damps toward that target every frame (`~0.06` normalized per 60fps step), layered over a slow idle rotation and subtle cursor parallax.
- **Soft Snapping**: When scrolling settles (`~170ms` after user input with low inertial velocity), Lenis eases the viewport to the nearest section stop without fighting mid-gesture input.
- **Zero-Box Editorial Layout**: Pure `#000` background, off-white typography (`Cormorant Garamond` + `Inter`), and a single muted gold accent (`#cbb994`). No cards, panels, or backdrop blur behind copy. Desktop frames the centered moon between two editorial columns; mobile places the moon in the upper half with the reading below.
- **Deterministic Daily Readings**: `zodiac.js` derives Sun sign from birth date and approximates Rising sign from birth time (plus an optional birth-city offset), seeding Mulberry32 with today's local date key so readings remain identical all day and refresh at midnight.
- **Accessibility & Motion**: Full keyboard support (`ArrowUp`/`ArrowDown`/`ArrowLeft`/`ArrowRight`/`PageUp`/`PageDown`/`Home`/`End`), semantic landmarks, WCAG-checked text contrast, and `prefers-reduced-motion` support (fade-only transitions, paused drift/parallax).
