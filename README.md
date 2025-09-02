# Spider Highway 🕸️🚗

Neon-blue x spider-red endless highway runner for web. Three.js + Vite + TypeScript + Tailwind.

## Quickstart
```bash
# 1) install
npm i

# 2) dev
npm run dev
# Vite dev server on http://localhost:5173

# 3) build
npm run build
npm run preview
```

## Controls
Desktop: ←/→ (or A/D) to change lane, ↑ (or W) to Boost.  
Mobile: swipe left/right to steer, tap top to boost (MVP maps swipe only).

## Brand Colors
- Spider Red: #FF2B2B
- Neon Blue: #0B6CFF
- Deep Navy: #0D1220
- Soft White: #E6F0FF

## Where to customize
- `src/game/Car.ts` → body hue via `setHue(h)`
- `src/game/Road.ts` → lane width, guard rail glow
- `src/game/Traffic.ts` → density / speed
- `src/styles.css` → gradients / background
- `public/manifest.webmanifest` → PWA meta
- Replace `public/logo.jpg` with your high-res logo (same filename)

## Deploy
Push to GitHub → connect to Vercel/Netlify/Cloudflare Pages → build command `npm run build`, output `dist`.
PWA service worker caches core shell for offline.
