# Kurt USA — Next.js App

Bite protection & K9 training gear storefront migrated to **Next.js (App Router + TypeScript)** with **GSAP 3 (ScrollTrigger + Flip)**, ready to deploy on **Vercel**.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build & lint

```bash
npm run lint
npm run build
npm run start
```

## Deploy to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket and import it in [vercel.com/new](https://vercel.com/new) (Vercel detects Next.js automatically).
2. Or deploy directly from the CLI:
   ```bash
   npx vercel
   ```

## Assets

- `public/assets/products/` — product cutouts (transparent WebP).
- `public/assets/photos/` — field photos.
- `public/assets/seq/` — 91 frames for the scroll-driven "Impact study" sequence.
- Bite-suit images in the horizontal lineup load from `kurtusa.com`; if they fail, a local fallback photo is shown.
