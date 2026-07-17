# Our Story

A premium, cinematic love-story website — a digital scrapbook for milestones, memories, photos, and a private letter. Built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, GSAP-ready utilities, and Lenis smooth scrolling.

Inspired by the *philosophy* of high-end immersive web design (luxury pacing, dark atmosphere, generous typography) — entirely original in layout, branding, and implementation.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

## Tech stack

- Next.js 15 (App Router)
- React 19 + TypeScript
- Tailwind CSS v4
- Framer Motion
- Lenis smooth scroll
- Radix UI primitives (shadcn-style components)
- Lucide Icons
- canvas-confetti (anniversary celebration)

## Project structure

```text
src/
  app/                 # App Router entry (layout, page, styles)
  components/          # UI sections + effects
  data/                # Editable content (timeline, memories, etc.)
  hooks/               # Shared React hooks
  lib/                 # Utilities + date helpers
public/
  images/
    hero/              # Hero atmosphere art
    timeline/          # Timeline photos
    memories/          # Memory card photos
    gallery/           # Gallery photos
  audio/               # Background music (our-song.mp3)
```

### Key components

| Component | Purpose |
|-----------|---------|
| `Hero` | Full-screen landing with parallax + entrance motion |
| `Navigation` | Floating glass navbar |
| `Timeline` / `TimelineCard` | Scroll-animated story milestones |
| `MemoryCard` / `Memories` | Premium memory cards |
| `Gallery` / `GalleryImage` | Masonry gallery + lightbox |
| `ImportantDates` / `Countdown` | Countdowns + days together |
| `LoveLetter` | Styled letter section |
| `Quotes` | Rotating romantic quotes |
| `MusicPlayer` | Floating audio controls |
| `InteractiveHearts` | Click-to-spawn hearts |
| `BackgroundEffects` | Stars, particles, mouse glow |
| `ScrollProgress` | Top progress bar |
| `AnimatedCursor` | Custom desktop cursor |
| `LoadingScreen` | Elegant intro loader |
| `EasterEgg` | Secret nav click sequence |
| `AnniversaryConfetti` | Confetti on anniversary day |

## How to edit content (no component edits needed)

All story content lives in `src/data/`.

### Couple names, brand, music, SEO

Edit `src/data/site.ts`:

```ts
coupleNames: { you: "Yousef", partner: "My Love" }
relationshipStartDate: "2024-02-14" // used for "days together"
music: { src: "/audio/our-song.mp3", title: "...", artist: "..." }
```

### Timeline

Edit `src/data/timeline.ts` — add/remove events with `title`, `date`, `description`, optional `image`.

### Memories

Edit `src/data/memories.ts` — each memory needs `title`, `description`, `date`, `image`.

### Gallery

Edit `src/data/gallery.ts` — update `src`, `alt`, `title`, and optional `span` (`tall` | `wide` | `normal`).

### Important dates

Edit `src/data/dates.ts` — types: `meeting`, `date`, `anniversary`, `birthday`, `other`.

Countdowns and “days together” calculate automatically from these dates.

### Love letter

Edit `src/data/letter.ts`.

### Quotes

Edit `src/data/quotes.ts`.

## How to replace photos

1. Drop your images into the matching folder:
   - `public/images/hero/`
   - `public/images/timeline/`
   - `public/images/memories/`
   - `public/images/gallery/`
2. Prefer `.jpg` / `.webp` / `.png` for real photos.
3. Update the paths in the related `src/data/*.ts` file to match your filenames.

Example:

```ts
image: "/images/memories/sunset-beach.webp"
```

Placeholder SVGs are already included so the site looks complete before you add personal photos.

## How to replace music

1. Add your audio file as:

```text
public/audio/our-song.mp3
```

2. Or change the path/title in `src/data/site.ts` → `music`.

Browsers block autoplay with sound. The floating player waits for a user tap/click before playing.

## Easter egg

Click navbar sections in this order:

**Story → Gallery → Letter → Story**

A secret constellation message appears.

## Anniversary confetti

On the anniversary date from `src/data/dates.ts` (or the relationship start date in `site.ts`), soft gold confetti plays on load.

## Deploy to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new).
3. Import the `our-story` repository.
4. Framework preset: **Next.js** (auto-detected).
5. Click **Deploy**.

CLI option:

```bash
npm i -g vercel
vercel
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Local development server |
| `npm run build` | Production build |
| `npm start` | Serve production build |
| `npm run lint` | ESLint |

## Accessibility & performance notes

- Respects `prefers-reduced-motion`
- Lazy-loads gallery/memory images
- Semantic landmarks + keyboard lightbox controls
- Custom cursor disables on touch devices
- Fonts loaded via `next/font` with `display: swap`

## License

MIT — see [LICENSE](./LICENSE).

Made with devotion.
