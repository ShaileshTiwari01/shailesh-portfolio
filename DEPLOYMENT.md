# Deployment & Automation Guide

## Connected Accounts & URLs
- **GitHub Account:** `https://github.com/ShaileshTiwari01`
- **GitHub Repository:** `https://github.com/ShaileshTiwari01/shailesh-portfolio`
- **Production Branch:** `main`
- **Vercel Team / Scope:** `https://vercel.com/shailesh-tiwari-s-projects` (`team_AAK1lX5gCe9A5Cx8dz1knsOd`)
- **Vercel Project Name:** `shailesh-portfolio` (`prj_PehOizJooRPUFc51By6JcusR1NUS`)
- **Production Website URL:** `https://shailesh-portfolio-puce.vercel.app`
- **Branch Alias (`main`):** `https://shailesh-portfolio-git-main-shailesh-tiwari-s-projects.vercel.app`
- **Deployment Protection:** Production is **public**; Preview deployments require Vercel login (`ssoProtection: preview`).

---

## Build Configuration (Vercel)
- **Framework Preset:** `Vite`
- **Install Command:** `npm install`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **SPA Routing & Caching:** Configured in `vercel.json`

## Environment Variables
No secret environment variables are required for the current build.
- Contact form uses client-side validation + pre-filled **WhatsApp** redirect (`https://wa.me/919792509438?text=...`) with an Email fallback (`shailesh9565824542@gmail.com`).
- **Never commit `.env`, `.env.local`, API keys, GitHub tokens, or Vercel tokens.**

---

## Automatic Deployment Workflow
- **Production (`main`):** Every push to `main` triggers an automatic Vercel production build & deployment.
- **Preview Branches:** Any feature/development branch pushed to GitHub automatically gets an isolated Vercel Preview URL (protected by Vercel SSO).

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
- **Build fails on Vercel:** Run `npm run build` locally and inspect Vercel deployment logs for missing imports or case-sensitive asset paths (`/assets/...`).
- **404 on direct route:** Confirm `vercel.json` is committed in the repo root.
- **Asset/PDF not updating:** Hard-refresh (`Ctrl+Shift+R`) because `vercel.json` sets immutable cache headers under `/assets/`.
- **Roll back a bad deploy:** Use Vercel Dashboard → Deployments → select the last healthy deployment → **Instant Rollback**.
