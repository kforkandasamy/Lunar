# Lunar

A quiet, scroll-driven daily horoscope web application built with **React**, **Three.js**, **Lenis**, and **GSAP**.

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

Deploy `dist/` directly to **Vercel** or **Netlify** (framework preset: `Vite`, build command: `npm run build`, output directory: `dist`).

## Architecture

```
public/
  textures/
    moon_2k.jpg                 # 2K lunar surface albedo texture
src/
  components/
    CharacteristicsPage.jsx     # Natal Sun & Rising character study
    FriendsPage.jsx             # Friends' daily tones and Sun-element synastry
    LoadingScreen.jsx           # Pulsing moon loader while WebGL textures initialize
    MoonCanvas.jsx              # Three.js lunar sphere, Sobel normal map, Fresnel glow, space shader & sparkles
    OnboardingForm.jsx          # Minimal underlined birth-details form on #000
    ProPage.jsx                 # Lunar Pro upgrade checkout & chart-aware Celestial Chat
    ProgressIndicator.jsx       # Subtle clickable section progress rail
    ReadingStage.jsx            # Moon-scoped Lenis scroll, soft snapping & GSAP text transitions
    TopNav.jsx                  # Persistent editorial navigation across Today, Friends, Characteristics & Pro
    ZodiacGlyph.jsx             # Monochrome stroke SVG zodiac symbols
  content/
    characteristicsBank.js      # Natal sign descriptions and element synastry notes
    horoscopeBank.js            # Editorial copy pools per section, element, and modality
  lib/
    horoscopeService.js         # Clean service boundary (swappable for a live astrology API)
    lunarTextures.js            # Texture loader + seamless Sobel tangent-space normal generator
    prng.js                     # FNV-1a hash & Mulberry32 deterministic PRNG
    zodiac.js                   # Sun sign, rising sign approximation, and lunar phase math
  styles/
    lunar.css                   # Pure #000 editorial layout, typography & responsive rules
```

## Design & Technical Decisions

- **Moon-Scoped Scroll-to-Rotation**: On the Today view, Lenis is bound exclusively to a circular hit-zone projected directly over the 3D moon (`eventsTarget` + circular `virtualScroll` check). Rather than tying mesh rotation to raw `scrollY`, normalized scroll progress (`0..5`) feeds a mutable ref that the Three.js `requestAnimationFrame` loop damps toward every frame (`~0.06` per 60fps step), layered over a slow idle rotation and subtle cursor parallax.
- **Soft Snapping**: When scrolling settles (`~170ms` after user input with low inertial velocity), Lenis eases to the nearest section stop without fighting mid-gesture input.
- **Zero-Box Editorial Layout**: Pure `#000` background layered with a procedural deep-space dust shader and occasional subtle star glints, paired with `Cormorant Garamond` and `Inter` typography and a muted gold accent (`#cbb994`).
- **Deterministic Daily Readings**: `zodiac.js` derives Sun sign from birth date and approximates Rising sign from birth time (with an optional birth-city offset), seeding Mulberry32 with today's local date key so readings remain identical all day and refresh at midnight.
- **Accessibility & Motion**: Full keyboard navigation (`ArrowUp`/`ArrowDown`/`ArrowLeft`/`ArrowRight`/`PageUp`/`PageDown`/`Home`/`End`), semantic landmarks, WCAG-checked contrast, and `prefers-reduced-motion` support.
