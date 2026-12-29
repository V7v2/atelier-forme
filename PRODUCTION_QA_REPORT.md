# ATELIER FORME — Independent Production QA Report

> **Target Tested:** `https://atelier-forme-blush.vercel.app` (Live Vercel Production Deployment — **NOT localhost**)  
> **Mode:** Read-only audit (**zero** application code, config, or assets modified)  
> **Audit Date:** 2026-12-29  
> **Verification Tools:** PowerShell HTTP checks, headless Google Chrome Lighthouse CLI, and live browser QA across `390×844`, `768×1024`, `1440×900`, and `1920×1080`.

---

## Executive Summary Matrix

| # | Audit Area | Status | Key Result |
| :--- | :--- | :--- | :--- |
| 1 | Homepage HTTP response & metadata | **VERIFIED** | HTTP `200`, `79,970` bytes, `X-Vercel-Cache: HIT`, HSTS enabled, single `<h1>`, complete title/description/OG/robots meta. |
| 2 | All 3 project monograph URLs | **VERIFIED** | All 3 return HTTP `200` with `CONCEPTUAL STUDY` badge and 5-column spec ledger visible above the fold at `1440×900`. |
| 3 | Image loading (all pages) | **VERIFIED** *(with note)* | All visible images loaded HTTP `200` via `/_next/image` with non-zero bounding boxes. Direct `naturalWidth` read is `UNVERIFIED` (`page.evaluate` blocked). |
| 4 | Nav, mobile drawer, materiality, services | **VERIFIED** | All 6 anchor links, mobile drawer open/close, Materiality switcher (`01 → 02`), and Services accordion (`02`) worked cleanly. |
| 5 | Contact form validation & demo disclosure | **VERIFIED** | Empty submit triggers 3 inline errors; valid fill displays `"Validation Complete · Demo Mode"` disclosing no message was transmitted. |
| 6 | Responsive layouts (`390`, `768`, `1440`, `1920`) | **VERIFIED** | **`0px` horizontal overflow** on all 4 viewports; `1920×1080` max-width container constrained properly (`1680px`). |
| 7 | Keyboard navigation | **VERIFIED** | `Tab` order verified: `Skip to content` → `ATELIER FORME` → `Works` → `Philosophy` → `Approach` → `Studio` → `Services` → `Inquire` with visible focus ring. |
| 7b | Reduced-motion runtime emulation | **UNVERIFIED** | `page.emulateMedia()` is unsupported in the browser QA tool (CSS/React hooks exist in code, not runtime-emulated here). |
| 8 | Lighthouse scores (real run) | **VERIFIED** | Performance **`88`**, Accessibility **`100`**, Best Practices **`96`**, SEO **`100`** (`CLS: 0`, `TBT: 130ms`, `FCP: 1.8s`, `LCP: 3.5s`). |
| 9 | Missing favicon (`/favicon.ico`) | **FAILED** | HTTP `404` on `https://atelier-forme-blush.vercel.app/favicon.ico` (sole cause of Lighthouse `errors-in-console` and Best Practices `96`). |
| 10 | `robots.txt` / `sitemap.xml` canonical URL | **FAILED** | Both return HTTP `200`, but still list placeholder `https://atelierforme.concept` instead of `https://atelier-forme-blush.vercel.app`. |

---

## 1. Live HTTP, Metadata & Security Headers

### Route Responses (Unauthenticated Public Requests)
- `https://atelier-forme-blush.vercel.app/` → **HTTP `200`** (`79,970` bytes)
- `https://atelier-forme-blush.vercel.app/projects/the-basalt-courtyard-house` → **HTTP `200`** (`47,717` bytes)
- `https://atelier-forme-blush.vercel.app/projects/villa-solitude-on-granite` → **HTTP `200`** (`47,372` bytes)
- `https://atelier-forme-blush.vercel.app/projects/house-of-filtered-light` → **HTTP `200`** (`47,425` bytes)
- `https://atelier-forme-blush.vercel.app/robots.txt` → **HTTP `200`** (`74` bytes)
- `https://atelier-forme-blush.vercel.app/sitemap.xml` → **HTTP `200`** (`832` bytes)
- `https://atelier-forme-blush.vercel.app/favicon.ico` → **HTTP `404`** *(see Failed Findings)*

### Verified HTML Metadata (`/`)
- `<title>`: `ATELIER FORME — Contemporary Architecture & Interiors`
- `<meta name="description">`: present and accurate
- `<meta property="og:title">`, `<meta property="og:description">`, `<meta property="og:type" content="website">`: present
- `<meta name="robots" content="index, follow">`: present
- `<h1>` count: **`1`**
- Google Fonts stylesheet: `Cormorant Garamond` (`300/400/500`, normal + italic) and `Inter` (`300/400/500`)

### Response Headers
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
- `Cache-Control: public, max-age=0, must-revalidate`
- `Content-Type: text/html; charset=utf-8`
- `X-Vercel-Cache: HIT`
- `Server: Vercel`

---

## 2. Lighthouse Audit Results (Actual Headless Chrome Run)

Executed via `npx lighthouse https://atelier-forme-blush.vercel.app --chrome-flags="--headless=new --no-sandbox" --only-categories=performance,accessibility,best-practices,seo`:

| Category | Score | Core Metrics |
| :--- | :--- | :--- |
| **Performance** | **`88 / 100`** | `FCP: 1.8 s` · `LCP: 3.5 s` · `TBT: 130 ms` · `CLS: 0` · `Speed Index: 2.6 s` |
| **Accessibility** | **`100 / 100`** | Zero automated Lighthouse accessibility violations |
| **Best Practices** | **`96 / 100`** | Single failing audit: `errors-in-console` (`/favicon.ico` HTTP `404`) |
| **SEO** | **`100 / 100`** | Zero automated Lighthouse SEO violations |

### Actionable Performance & Best-Practices Audits Reported by Lighthouse
1. `errors-in-console` (`score: 0`): `Failed to load resource: the server responded with a status of 404 ()` for `https://atelier-forme-blush.vercel.app/favicon.ico`.
2. `render-blocking-insight` (`est. savings: 880 ms`):
   - Google Fonts stylesheet (`https://fonts.googleapis.com/css2?...`) — `912 ms`
   - Next.js CSS bundle (`/_next/static/css/1128173c2e8bea86.css`) — `172 ms`
3. `largest-contentful-paint` (`score: 0.63`, `3.5 s` under simulated mobile throttling).
4. `unused-javascript` (`est. savings: 28 KiB`).
5. `legacy-javascript-insight` (`est. savings: 12 KiB`).

---

## 3. Live Browser QA Findings (`https://atelier-forme-blush.vercel.app`)

### Interactive Flows (`VERIFIED`)
- **Homepage Sections:** Hero (`ATELIER FORME`, `HYD · INDIA / INTERNATIONAL PRACTICE`, `Architecture shaped by stillness & light`, `Scroll`), Selected Works (all 3 residences carry `CONCEPTUAL STUDY`), Philosophy, Materiality, Studio Intro, Services, Contact, and Footer all rendered cleanly.
- **Navigation Links:** `#works`, `#philosophy`, `#materials`, `#studio`, `#services`, and `#contact` all navigated to their target sections.
- **Materiality Switcher:** Clicking `02 Hand-Troweled Lime Plaster` flipped `aria-expanded` `false → true`, updated description, caption (`PLATE 02 — Hand-Troweled Lime Plaster`), and rendered `/images/materials/02-lime-plaster.jpg` (`528.82×661.02px`).
- **Services Accordion:** Clicking `02 Interior Architecture` flipped `aria-expanded` `false → true` and revealed all 4 deliverables.
- **Contact Form:**
  - Empty submit displayed 3 inline validation errors (`Please enter your name.`, `Please enter an email address.`, `Please share a brief note (at least 12 characters).`).
  - Valid fill + submit showed `"Validation Complete · Demo Mode"` disclosing `"no message was transmitted over the network"`.
- **Keyboard Navigation:** `Tab` moved sequentially with visible focus ring: `Skip to content` → `ATELIER FORME` → `Works` → `Philosophy` → `Approach` → `Studio` → `Services` → `Inquire`.

### Monograph Pages (`VERIFIED` at `1440×900`)
- `/projects/the-basalt-courtyard-house` — HTTP `200`, `CONCEPTUAL STUDY` badge, 5-column spec ledger above fold (`y = 724`), `5/5` images visible, `0` console errors.
- `/projects/villa-solitude-on-granite` — HTTP `200`, `CONCEPTUAL STUDY` badge, 5-column spec ledger above fold (`y = 724`), `5/5` images visible, `0` console errors.
- `/projects/house-of-filtered-light` — HTTP `200`, `CONCEPTUAL STUDY` badge, 5-column spec ledger above fold (`y = 724`), `5/5` images visible, `0` console errors.

### Responsive Viewports (`VERIFIED`)
| Viewport | Horizontal Overflow (`mouse.wheel(500, 0)`) | Notes |
| :--- | :--- | :--- |
| **`390×844` (Mobile)** | **`0px`** (`main` `374.67px`) | Hero clean; Mobile Menu drawer opens (`Works 01`..`Inquire 06`) and closes cleanly; Footer email stays single-line (`334.67px`). |
| **`768×1024` (Tablet)** | **`0px`** (`main` `752.67px`) | Hero clean; Footer renders in clean 3-column grid below brand lockup with single-line email (`249.21px`). |
| **`1440×900` (Desktop)** | **`0px`** (`main` `1424.67px`) | Full asymmetric editorial grid verified cleanly. |
| **`1920×1080` (Wide)** | **`0px`** (`main` `1904.67px`) | Max-width container constrained cleanly (`1680px` centered at `x = 112.33px`). |

### Console & Network Requests
- **Browser HUD console errors:** `0` across all desktop, monograph, and responsive steps.
- **Lighthouse console error catch:** `1` (`GET /favicon.ico → 404`), proving why running Lighthouse alongside browser HUD checks matters.
- **Aborted responsive image requests:** `2` transient `status=0` cancelled `/_next/image` srcset requests on resize/scroll while active requests succeeded with HTTP `200`. Zero HTTP `>= 400` image failures.

---

## 4. `FAILED`, `UNVERIFIED` & `BLOCKED` Summary

### FAILED (2 Minor Real Defects — Not Modified During Audit)
1. **Missing `/favicon.ico` (`HTTP 404`):** Triggers Lighthouse `errors-in-console` and lowers Best Practices to `96`. Fix: add a crisp `src/app/icon.svg` matching the Obsidian/Warm Ivory identity.
2. **Placeholder canonical URL in `robots.txt` & `sitemap.xml`:** Both reference `https://atelierforme.concept` instead of `https://atelier-forme-blush.vercel.app`. Fix: update `src/app/robots.ts` and `src/app/sitemap.ts` (or wire `NEXT_PUBLIC_SITE_URL`).

### UNVERIFIED
- **`prefers-reduced-motion` runtime emulation:** `page.emulateMedia()` is unsupported in the browser QA tool. Code-level `@media (prefers-reduced-motion: reduce)` and `useReducedMotion()` exist, but runtime emulation was not executed.
- **Direct JS `naturalWidth` inspection:** `page.evaluate` is blocked in the browser sandbox; image loading was verified via HTTP `200` responses, non-zero bounding boxes, and visual rendering.
- **Non-error `console.warn` logs:** Not surfaced separately in the browser HUD.
- **Manual screen-reader testing** (`NVDA` / `VoiceOver`).

### BLOCKED
- **None.** (All public routes were accessible directly via HTTPS without Vercel login protection.)
