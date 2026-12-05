# Portfolio

My personal portfolio: projects, experience and skills, with a sunset / neon open-world game look.

**Live:** https://gabriellopeslemos.github.io/portfolio/

## Stack

- React 19 + TypeScript + Vite
- Hand-built SVG scene (sky, sun, skyline, ferris wheel, palms), no image assets
- EN / PT language toggle
- Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173/portfolio/.

## Editing content

All copy (projects, experience, stats, skills, links) lives in [`src/content.ts`](src/content.ts), in English and Portuguese.
The CV served by the "Download CV" button is `public/Gabriel_Lemos_Resume.pdf`.
