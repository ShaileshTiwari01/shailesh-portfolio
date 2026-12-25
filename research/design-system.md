# Design System (Reverse-Engineered from Reference)

Source: `https://background-img-slider.aryastark.up2client.com/` (`/assets/index-C-rUFgM2.css`)

## Color Tokens

| CSS Variable | Light Mode (`:root`) | Dark Mode (`body.dark-mode`) | Usage |
|---|---|---|---|
| `--primary-color` | `#EDF0F4` | `#000000` | Dashed inner card borders, pill tracks, subtle panels |
| `--side-menu-color` | `#000000` | `#1E1F21` | Sticky left sidebar cards & mobile drawer |
| `--section-background` | `#FFFFFF` | `#1E1F21` | Header, section cards, footer |
| `--card-background` | `#FFFFFF` | `#1E1F21` | Inner cards |
| `--icons-background` | `#1E1F21` | `#000000` | Social icon circles |
| `--main-text` | `#000000` | `#FFFFFF` | Headings, active labels, hover borders |
| `--sub-text` | `#838485` | `#838485` | Paragraphs, subtitles, metadata |
| `--btn-border` | `#000000` | `#FFFFFF` | Neo-brutalist offset button border |

### Category & Tool Accents (Preserved without Fake Percentages)
- Lime: `#bce70c`
- Pink: `#ff759c`
- Mint: `#00cc97` (10% tint: `rgba(0, 204, 151, 0.1)`)
- Yellow: `#ffdb59` (10% tint: `rgba(255, 219, 89, 0.1)`)
- Purple: `#6f39fd`
- Blue: `#31a8ff` (10% tint: `rgba(49, 168, 255, 0.1)`)
- Magenta: `#ff61f6` (10% tint: `rgba(255, 97, 246, 0.1)`)

## Typography

- **Font Family:** `'Space Grotesk', sans-serif` (weights `300–700`)
- **Hero / Section Heading:** `48px` (`clamp(2rem, 3.8vw, 3rem)`), weight `700`, line-height `1.25–1.33`
- **Subheadings / Body:** `18px` (`clamp(1rem, 1.25vw, 1.125rem)`), weight `400`, line-height `1.56` (`28px`)
- **Card Titles:** `24px` (`clamp(1.2rem, 1.7vw, 1.5rem)`), weight `500`, line-height `1.33–1.5`
- **Small Labels / Meta:** `14px–16px`, weights `400–600`, `letter-spacing: 0.04em` on uppercase labels

## Geometry & Signature Surfaces

- **Outer Section / Header / Sidebar / Footer Cards:** `border-radius: 30px`, `padding: 60px` desktop (`40px` `<=991px`, `30px 18px` `<=767px`), `margin-bottom: 30px`.
- **Inner Cards:** `2px dashed var(--primary-color)`, `border-radius: 15px–30px`; hover transitions to `border-radius: 0` + `border-color: var(--main-text)` (`0.3s ease-in-out`).
- **Primary Button (`.aryaBtn`):** `18px`, weight `700`, `border-radius: 20px`, `padding: 12px 24px`, asymmetric offset border (`2px top/left`, `4px right/bottom solid var(--btn-border)`). On `:hover`, fills `--main-text`, text flips to `--section-background`, `border-radius: 0`.
- **Active Nav Pill:** `#FFFFFF` background, `#000000` text, `border-radius: 10px` (adapts cleanly in dark mode).

## Breakpoints

- `>=1650px`: container `max-width: 1290px`
- `<=1399px`: tighter sidebar padding & responsive card grids
- `<=1199px`: sticky frosted-glass header (`backdrop-filter: blur(8px)`) + off-canvas `300px` left drawer
- `<=991px`: `40px` section padding, stacked columns
- `<=767px`: `30px 18px` section padding, `.hire-me-btn` hidden in header, 1-column masonry & form
- `<=480px`: compact typography & spacing
