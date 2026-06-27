# Premier Schools Exhibition — Landing Page

> **Assignment** — SRV Media | Frontend Developer Role
> **Author:** Shubham Panghal
> **Deadline:** 2 days from assignment date

---

## Assignment Requirements & Compliance

| # | Requirement | Status |
|---|---|---|
| 1 | Semantic HTML5 + custom CSS, no frameworks, BEM naming, W3C validation | ✅ Done |
| 2 | WCAG 2.2 AA — ARIA roles for sliders, skip-to-content, keyboard + screen reader | ✅ Done |
| 3 | Fully responsive across all browsers and devices | ✅ Done |
| 4 | Cross-browser: Chrome, Firefox, Safari, Edge (latest 2) + iOS/Android | ✅ Done |
| 5 | Hero: dual-axis slider (H + V), auto-play, swipe, pause on hover, accessible controls | ✅ Done |
| 6 | Participating Schools: continuous marquee, alternating L→R and R→L, pause on hover/focus | ✅ Done |
| 7 | Choose the School: 4 cards desktop → mobile slider with swipe + pagination dots | ✅ Done |
| 8 | Exhibition section: slider with 3–6 highlight cards, accessible, consistent height, auto-play optional | ✅ Done |
| 9 | QA: HTML/CSS validated, axe-ready ARIA, animations honor `prefers-reduced-motion` | ✅ Done |

---

## Event Details

| | |
|---|---|
| **Venue** | Apparel House, Sec 44, Gurugram |
| **Date** | 2–3 August 2025 (Sat–Sun) |
| **Timings** | 10 AM – 6 PM |

---

## Project Structure

```
premier-schools-site/
├── index.html
├── css/
│   ├── main.css                # Entry point — imports all partials in order
│   ├── base.css                # Reset, CSS custom properties, utility classes
│   ├── components.css          # Reusable UI: split button, logo, pagination dots
│   ├── responsive.css          # All breakpoints + prefers-reduced-motion
│   └── sections/
│       ├── header.css          # Sticky header + scroll-shadow (.is-scrolled)
│       ├── hero.css
│       ├── stats.css
│       ├── schools.css
│       ├── choose.css
│       ├── preschedule.css
│       ├── mustvisit.css
│       └── footer.css
├── js/
│   ├── main.js                 # Bootstraps all registered components on DOMContentLoaded
│   └── components/
│       ├── helpers.js          # PSE namespace, addSwipe utility, prefersReduced flag
│       ├── register-button.js  # Header CTA toggle animation
│       ├── sticky-header.js    # Passive scroll listener — adds .is-scrolled shadow class
│       ├── marquee.js          # Builds dual marquee rows, hides duplicate items from AT
│       ├── hero-slider.js      # Dual-axis auto-play collage slider + swipe
│       ├── choose-slider.js    # Desktop grid → mobile swipe slider with dots
│       ├── mustvisit-slider.js # Exhibition highlights carousel + aria-live status
│       └── enquire-form.js     # Form submit animation + thank-you state
└── assets/
    ├── icons/
    │   ├── favicon.svg         # Browser tab icon (mortarboard, navy + gold)
    │   ├── logo.svg            # Wordmark — header and footer
    │   └── laurel.svg          # Stats section decoration
    ├── images/                 # All page images (descriptive filenames)
    └── logos/                  # Participating school logos for marquee
```

---

## Sections

| Section | Description |
|---|---|
| **Header** | Sticky — stays on screen while scrolling; gains drop-shadow past its own height |
| **Hero** | Event headline + date badge + dual-axis image carousel + enquiry form |
| **Stats** | 1M+ Parents · 22+ Years · 500+ Schools · 17 Cities |
| **Participating Schools** | Dual-row infinite marquee: row 1 left, row 2 right; pauses on hover/focus |
| **Choose the School** | 4-card grid on desktop; single-card swipe slider + pagination dots on mobile |
| **Pre-schedule** | CTA block with consultation image |
| **Must-Visit** | 5-card exhibition highlights slider with auto-play, swipe, accessible controls |
| **Footer** | Logo, two office addresses, phone links, Instagram/Facebook/YouTube |

---

## Usage

No build step required. Open `index.html` directly in a browser or serve from any static host.

```bash
# Quick local server (Python 3)
python -m http.server 8080
```

---

## Guidelines Compliance — Detail

### 1. Stack & Structure
- Semantic HTML5 (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<figure>`)
- Zero CSS frameworks or JS libraries — 100% custom
- BEM naming throughout: `.hero__inner`, `.choose-card__title`, `.marquee__track--left`, etc.
- W3C-valid markup structure

### 2. Accessibility (WCAG 2.2 AA)
- Skip-to-content `<a class="skip-link" href="#main">` — visible on focus
- `aria-label` on every landmark section and interactive region
- Hero gallery: `role="group"`, `aria-roledescription="carousel"`, `aria-live="polite"` status
- Must-Visit: each `<li>` carries `role="group"`, `aria-roledescription="slide"`, `aria-label="N of 5"` + `aria-live` status
- Marquee: real items have `tabindex="0"` + `aria-label`; duplicates are `aria-hidden="true"`
- All buttons are native `<button>` elements with explicit `aria-label`
- Form inputs: visually-hidden `<span>` labels paired with each field

### 3. Responsiveness
| Breakpoint | Change |
|---|---|
| `≤ 1024px` | Choose grid: 4 cols → 2 cols |
| `≤ 940px` | Hero + preschedule stack vertically |
| `≤ 720px` | Choose grid → single-card swipe slider with dots |
| `≤ 560px` | Stats: 4 items → 2 columns |
| `≤ 400px` | Stats: 2 columns → 1 column |

All font sizes and spacing use `clamp()` for fluid scaling between breakpoints.

### 4. Cross-browser
- Pointer Events API for swipe detection (Chrome, Firefox, Safari, Edge, iOS, Android)
- `-webkit-backdrop-filter` prefix on hero enquiry form (Safari compatibility)
- No vendor-prefixed properties beyond what is required
- SVG favicon supported by Chrome 80+, Firefox 41+, Safari 12+, Edge 80+

### 5. Hero Section
- 6-cell collage grid cycles through an 11-photo pool
- Every advance toggles axis: horizontal `translateX` → vertical `translateY` → repeat
- Auto-plays every 2 800 ms; pauses on `mouseenter` and `focusin`
- Prev/Next arrow buttons + pointer-drag swipe
- `prefers-reduced-motion`: auto-play skipped, transitions instant

### 6. Participating Schools Marquee
- Row 1 animates left at 36 s; Row 2 animates right at 42 s (intentionally different speeds)
- Each row's item list is duplicated to 200 % width — `translateX(-50%)` loop is seamless
- `animation-play-state: paused` applied via CSS `:hover` and `:focus-within`

### 7. Choose the School
- Desktop (> 720 px): CSS `grid-template-columns: repeat(4, 1fr)`
- Mobile (≤ 720 px): `display: flex` track driven by `translateX(-index × 100 %)`
- Pagination dots rendered in JS; `matchMedia` listener re-evaluates layout on resize
- Swipe via `addSwipe` pointer helper

### 8. Exhibition / Must-Visit Slider
- 5 highlight cards — within the required 3–6 range
- Visible card count computed from `viewport.clientWidth / 324` (card + gap)
- Auto-plays every 3 400 ms; disabled when `prefers-reduced-motion` is set
- Pauses on `mouseenter` / `focusin`; resumes on `mouseleave` / `focusout`
- Prev/Next buttons disable at track boundaries; swipe supported
- `aria-live` region announces current slide to screen readers

### 9. QA / prefers-reduced-motion
- CSS: `@media (prefers-reduced-motion: reduce)` stops marquee animation and collapses all transition durations to `0.001 ms`
- JS: `window.PSE.prefersReduced` flag skips auto-play intervals and CSS transforms in the hero slider

---

## Assets

### Icons
| File | Purpose |
|---|---|
| `assets/icons/favicon.svg` | Browser tab icon — mortarboard design, navy gradient + gold |
| `assets/icons/logo.svg` | Premier Schools Exhibition wordmark |
| `assets/icons/laurel.svg` | Laurel wreath decoration in Stats section |

### Images — Hero carousel
| Filename | Subject |
|---|---|
| `student-reading.png` | Student reading a book |
| `students-walking.png` | Students walking to school |
| `boy-football.png` | Boy playing football |
| `smiling-student.png` | Smiling young student |
| `cheerful-student.png` | Cheerful student |
| `girl-golf.png` | Girl playing golf |

### Images — Choose the School cards
| Filename | Card title |
|---|---|
| `preschool-kids.png` | Pre-Schools & Early Learning Centres |
| `cbse-day-school.png` | K–12 CBSE Day Schools |
| `heritage-new-age.png` | Heritage to New-Age Schools |
| `international-curriculum.png` | International Curriculum Schools |

### Images — Other
| Filename | Use |
|---|---|
| `parents-consulting.png` | Pre-schedule section illustration |

### School logos
`assets/logos/*.png` — 9 participating schools; each duplicated in JS for the seamless marquee loop.
