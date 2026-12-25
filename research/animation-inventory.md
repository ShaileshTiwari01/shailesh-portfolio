# Animation & Interaction Inventory

Observed live and extracted from reference stylesheet `/assets/index-C-rUFgM2.css`.

| Element | Trigger | Effect / Keyframes | Duration & Easing | Notes / Status |
|---|---|---|---|---|
| Background Slider (`.background-img-slider-SecOne`) | Automatic loop | Swiper `swiper-fade` opacity cross-fade across 4 slides; no zoom/slide/arrows/dots | `700ms` fade, `~3.0s–3.7s` slide interval | Pauses on interaction; text does not change with slides |
| Waving Hand (`.hi-there span`) | Automatic loop | `wave-animation` rotation (`0→14→-8→14→-4→10→0deg`, origin `70% 70%`) | `2.5s infinite ease` | Subtle greeting polish |
| Typing Pill (`.girl-name .ityped`) | Automatic loop | Types & backspaces phrases + blinking cursor (`0.8s infinite`) | Typing speed `unknown` in live demo JS | Tuned naturally (`75ms` type, `45ms` delete, `1.8s` pause) |
| Primary Button (`.aryaBtn`) | Hover / Focus | Background fills `--main-text`, text inverts, `border-radius: 20px -> 0` | `0.3s ease-in-out` | Signature reference interaction |
| Experience / Info / Blog / Contact Cards | Hover | Dashed border morphs `--primary-color -> --main-text`, `border-radius -> 0` | `0.3s ease-in-out` | Signature dashed-to-sharp morph |
| Animated Dashed Border (`.services-box`) | Hover | 4 linear-gradient edges march continuously (`linearGradientMove`) | `0.3s infinite linear` | Applied to collaboration/highlight cards |
| Social Icon Circles (`.media-icons`) | Hover | `border-radius: 50% -> 10px`, color/bg invert | `0.3s ease-in-out` | Matches sidebar icons |
| Client / Keyword Marquee (`.logos-marquee`) | Automatic loop | `scroll` `translateX(0 -> -50%)` | `20s linear infinite` | Optional; used only if approved items exist |
| 3D Flip Cards (`.flip-box`) | Hover / Focus | `rotateY(0 -> -180deg)` front / `180 -> 0deg` back, `perspective: 1000px` | `0.7s cubic-bezier(.4,.2,.2,1)` (reference overrides to `0.3s`) | Used for Achievements / Awards if enabled |
| Theme Toggle (`.theme-toggle`) | Click | Sun/Moon opacity + `rotate(-90deg)` + `scale(0.6)` swap | `0.35s ease` | Persisted to `localStorage` |
| Mobile Off-Canvas Drawer | Click hamburger | `left: -300px -> 0`, hamburger 3 lines animate to `X` | `0.3s ease` / `0.3s ease-in-out` | Active at `<=1199px` |
| Scroll-to-Top | Click | Smooth scroll to `#home` | `0.2s ease-out` hover | Pulse keyframes missing on reference; kept subtle |
| Preloader (`.preloader`) | Page load | Letter flip `rotateY(-90deg -> 0)` on live demo | `5s infinite` (BUG: stuck on live demo) | Replaced with non-blocking quick fade or none |
| Counters / `.flip_up` | Scroll | JS timing `unknown` on reference | Replaced with clean CSS reveal + `IntersectionObserver` | Zero fake stats |

## Reduced Motion Support
All continuous animations (background autoplay fade switch to static first slide, waving hand, marquee, marching dashed border, typing cursor cycling) respect `@media (prefers-reduced-motion: reduce)`.
