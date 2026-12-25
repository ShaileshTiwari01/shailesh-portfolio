# Deployment & Automation Guide

## Connected Accounts & URLs
- **GitHub Account:** `https://github.com/ShaileshTiwari01`
- **GitHub Repository:** `https://github.com/ShaileshTiwari01/shailesh-portfolio`
- **Production Branch:** `main`
- **Vercel Team / Account:** `https://vercel.com/shailesh-tiwari-s-projects`
- **Vercel Project Name:** `shailesh-portfolio` *(Pending Vercel sign-in & import)*
- **Production Website URL:** `Pending initial Vercel deployment`

---

## Build Configuration (Vercel)
- **Framework Preset:** `Vite`
- **Install Command:** `npm install`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Node Version:** `20.x` or `24.x` (local built on `v24.18.0`)
- **SPA Routing & Caching:** Configured in `vercel.json`

## Environment Variables
No secret environment variables are required for the current build.
- Contact form uses client-side validation + pre-filled **WhatsApp** redirect (`https://wa.me/919792509438?text=...`) with an Email fallback (`shailesh9565824542@gmail.com`).
- **Never commit `.env`, `.env.local`, API keys, GitHub tokens, or Vercel tokens.**

---

## Automatic Deployment Workflow
- **Production (`main`):** Every push to `main` triggers an automatic Vercel production build & deployment.
- **Preview Branches:** Any feature/development branch pushed to GitHub automatically gets an isolated Vercel Preview URL.

### Permanent Future Update Workflow (via Antigravity)
1. Request a change in chat.
2. Inspect and modify the relevant files while preserving design & functionality.
3. Run `npm run build` and verify locally (zero console errors, clean layout).
4. Review `git diff` and summarize changes.
5. Commit with a clear, descriptive message.
6. Push to `main` (or a preview branch for major redesigns — after approval).
7. Confirm Vercel deploys cleanly and verify the live URL.

---

## Troubleshooting
- **Build fails on Vercel:** Run `npm run build` locally and check Vercel deployment logs for missing imports or case-sensitive asset paths (`/assets/...`).
- **404 on direct route:** Confirm `vercel.json` is committed in the repo root.
- **Asset/PDF not updating:** Hard-refresh (`Ctrl+Shift+R`) because `vercel.json` sets immutable cache headers under `/assets/`.
- **Roll back a bad deploy:** Use Vercel Dashboard → Deployments → select the last healthy deployment → **Instant Rollback**.
