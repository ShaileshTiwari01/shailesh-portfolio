# Reference Website Audit

- **URL:** `https://background-img-slider.aryastark.up2client.com/`
- **Document Title:** `Arya Stone`
- **Framework Observed:** React + Vite SPA, Bootstrap 5 grid utilities (bundled in `/assets/index-C-rUFgM2.css`), Swiper (`swiper-fade` + horizontal testimonial carousel).
- **Inspection Status:** Complete DOM, CSS custom property, responsive breakpoint, slider timing, and animation audit completed on `2026-12-25`.

> **Important Live-Site Limitation (Honest Disclosure):**
> The deployed demo has a stuck `.preloader` (`position: fixed; inset: 0; z-index: 99999`) with SVG `#loade-svg` and `L O A D I N G` text that never finishes its exit animation across reloads, fresh tabs, or scroll events. Because our browser sandbox cannot inject DOM styles to remove `.preloader`, unoccluded screenshots and direct pointer clicks on non-focusable `<div>` cards (`.gallery-item`, `.blog-box`) could not be performed. Items not directly observable are marked **`unknown`**.

---

## Overall Layout & Architecture

1. **Fixed Full-Viewport Background Slider** (`.background-img-slider-SecOne`):
   - `position: fixed; top: 0; width: 100%; height: 100vh; overflow: hidden;`
   - Continues behind all content cards.
   - Swiper fade transition (`700ms` opacity), 4 slides (`slider-0` to `slider-3`), auto-advance cadence observed at **`~3.0s–3.7s` per slide** (`slider-0 -> slider-1` `2.70s`, `-> slider-2` `+3.04s`, `-> slider-3` `+3.77s`, `-> slider-0` `+4.20s`, `-> slider-1` `+3.19s`). Pauses on pointer interaction.
   - No arrows, no pagination dots, no text synced to slides, no dark overlay element on the slider itself.
   - Mobile behavior: identical fixed full-bleed `object-fit: cover` backdrop.
2. **Main Container** (`.site-containe`, `max-width: 1290px` at `>=1650px`).
3. **Top Header** (`#mainHeader > header`): Rounded card (`border-radius: 30px; padding: 10px 30px; margin: 30px 0`), brand logo left, `Hire Me` neo-brutalist CTA right, circular mobile hamburger toggle (`.menu-toggle-button` / `#hamburger-1`) visible at `<=1199px`.
4. **Two-Column Body** (`.row.main-row`):
   - **Left Sticky Sidebar** (`position: sticky; top: 30px; ~298.5px`): Two rounded dark cards:
     - Card 1: 9 vertical nav buttons (active item gets solid white pill `#fff`, black text `#000`, `border-radius: 10px`).
     - Card 2: `PHONE:`, `EMAIL:`, and 6 circular social icon links.
   - **Right Scrolling Column**: 9 stacked rounded section cards (`border-radius: 30px`, `padding: 60px`, `margin-bottom: 30px`) + `<footer>` (`padding: 18px 30px`).
5. **Floating Controls**:
   - Dark/Light theme toggle (`right: 20px; bottom: 90px; 50×50px; border: 2px dashed var(--main-text)`).
   - Scroll-to-top button (`right: 20px; bottom: 20px`).

---

## Section-by-Section Sequence (Reference)

1. **`#home` (Hero)**: Greeting + animated waving hand, `48px` bold H1, `18px` sub-bio, `Download CV` button, circular `300×300px` portrait with frosted-glass typing pill badge (`.girl-name`, `ityped`).
2. **`#about` (About Me)**: Left column name/role + 3 dashed stat counter cards (`07+`, `26k+`, `99+`); right column bio + 8-row key-value details list (`Name`, `Nationality`, `Phone`, `Email`, `Experience`, `Freelance`, `Skype`, `Language`).
3. **`#services` (Services)**: Heading/subtitle + 5 stacked cards (`.services-box`) with animated dashed border on hover and SVG icon (`36×36`).
4. **`#portfolio` (Portfolio)**: 5 filter tabs (`Show All`, `Content`, `Gallery`, `YT Video`, `Vimeo Video`) + 2-column masonry grid (`column-count: 2`) of 8 `.gallery-item` cards. Modal CSS defined for `.popup-overlay`, `.popup-box` (`max-width: 700px`), `.plumbing-grid`, `.corporate_main`, `.gallery-main-card`; live modal click blocked by stuck `.preloader` (`unknown` live JS behavior).
5. **`#testimonial` (Testimonials & Clients)**: Swiper horizontal slider (5 bullets, no arrows) + infinite CSS marquee of client logos (`20s linear infinite`).
6. **`#resume` (Resume, Skills & Awards)**:
   - 2-column vertical timelines (`Education` & `Experience`) with circular ring markers.
   - 5-column circular `conic-gradient` progress rings (`#progress`: `79%`, `92%`, `85%`, `80%`, `76%`).
   - 4-column colored tool pill cards (`Figma/HTML,CSS`, `Photoshop`, `Adobe XD`, `Sketch`).
   - 2×2 grid of 3D CSS flip cards (`Awards`).
7. **`#pricingPlan` (Pricing Plan)**: 3 horizontal split cards (`Basic`, `Standard`, `Gold`), 5 features, `Choose Plan` button + tax note. Live modal unwired.
8. **`#blog` (Latest Blog)**: 2-column grid, 2 posts initially + `Load More` button revealing 2 more (4 total). `blog-img3.jpg` and `blog-img4.jpg` failed with `net::ERR_CONNECTION_RESET`. Live modal click blocked by `.preloader`.
9. **`#contact` (Contact) & Footer**: 3 info cards (`Call Us`, `Chat to Us`, `Visit Us`), embedded Google Maps `<iframe>` (`400px` height), 4 floating-label text inputs (`NAME*`, `EMAIL*`, `SUBJECT*`, `MESSAGE*`) + `Send Message`. Live `<form>` lacked `action`/`method` and validation (reloaded via GET). Footer: attribution + `Terms & Conditions` / `Privacy Policy`.

---

## Navigation & Responsive Audit

- **Desktop (`>=1200px`)**: Static top header, sticky left sidebar (`~298.5px`), right content column.
- **Tablet / Compact (`<=1199px`)**: `#mainHeader` becomes sticky frosted glass (`backdrop-filter: blur(5px)`, `border-radius: 20px`); `.menu-toggle-button` (`50×50px`) appears; `.side-menu-main` becomes fixed off-canvas drawer (`left: -300px -> 0`).
- **`<=991px`**: Section padding `60px -> 40px`; center-aligned headings; pricing cards stack; grids shift to 2–3 cols.
- **`<=767px`**: Section padding `30px 15px`; `.hire-me-btn` hidden; masonry `2 -> 1` col; form fields stack; contact grid `1` col.
- **`<=575px / 420px`**: Sub-grids collapse cleanly to 1–2 cols.

---

## Bugs Found on Reference Demo (Fixed in Our Build)

1. Stuck `.preloader` overlay blocking viewport & clicks → Fixed with clean instant-exit preloader (max `0.55s`, skipped on `prefers-reduced-motion`).
2. `Download CV`, `Hire Me`, `Choose Plan` unwired → Fixed with real scroll/modal/conditional download behavior.
3. Non-focusable `<div>` cards → Fixed using semantic `<button>` / keyboard-accessible modal triggers.
4. Broken `blog-img3.jpg`/`blog-img4.jpg` → Prevented by local asset check.
5. Contact form raw GET reload & missing validation → Fixed with proper validation, `type="email"`, `required`, and client/provider-ready submission flow.
6. Email inconsistency (`hello@biogi.com` vs `hello@aryaStone.com`) → Single source of truth in `docs/PORTFOLIO_CONTENT.md` + `src/data/portfolioData.js`.
