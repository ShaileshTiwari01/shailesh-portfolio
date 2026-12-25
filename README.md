# Shailesh Tiwari — Personal Portfolio Website

Personal brand portfolio built with **React 18 + Vite**, inspired by the layout, typography, dashed-border card language, sticky sidebar navigation, dark/light mode, and fixed full-viewport Swiper fade background slider of `https://background-img-slider.aryastark.up2client.com/`.

## Project Structure

- `/research/` — Stage 1 reference site reverse-engineering audit, design system, animation inventory, asset inventory, and verification screenshots.
- `/docs/` — `PORTFOLIO_CONTENT.md` (single source of truth), `pending-information.md`, `content-approval.md`, and `development-progress.md`.
- `/public/assets/` — Static assets (profile photo, hero backdrops, project screenshots, certificates, approved PDF resume).
- `/src/` — Modular React components, section cards, CSS tokens, and `portfolioData.js`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## GitHub & Vercel Deployment

1. Initialize Git (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio scaffold"
   ```
2. Create a GitHub repository and push:
   ```bash
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git branch -M main
   git push -u origin main
   ```
3. Import the repository on **Vercel**:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - `vercel.json` is already configured for SPA routing and asset caching.

> **Important:** Do not deploy publicly until all pending placeholders in `docs/pending-information.md` are replaced with approved content and assets.
