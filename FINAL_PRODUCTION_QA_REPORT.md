# ATELIER FORME — Final Production QA & Lighthouse Report

> **Target Audited:** `https://atelier-forme-blush.vercel.app` (Live Vercel Production — **NOT localhost**)  
> **Tooling:** Real headless Google Chrome + Lighthouse CLI (`--only-categories=performance,accessibility,best-practices,seo`) + direct HTTPS endpoint checks  
> **Audit Date:** 2026-12-30  
> **Application Code Modified:** **None** (report-only commit; no redeployment triggered).

---

## Lighthouse Score Comparison

| Category | Previous Run | Final Run | Delta | Status |
| :--- | :---: | :---: | :---: | :---: |
| **Performance** | `88` | **`88`** | `0` | **VERIFIED** |
| **Accessibility** | `100` | **`100`** | `0` | **VERIFIED** |
| **Best Practices** | `96` | **`100`** | **`+4`** | **VERIFIED** |
| **SEO** | `100` | **`100`** | `0` | **VERIFIED** |

### Core Web Vitals & Timing Metrics (Simulated Mobile Throttling)

| Metric | Previous | Final |
| :--- | :---: | :---: |
| **First Contentful Paint (`FCP`)** | `1.8 s` | `1.8 s` |
| **Largest Contentful Paint (`LCP`)** | `3.5 s` | `3.6 s` |
| **Total Blocking Time (`TBT`)** | `130 ms` | `130 ms` |
| **Cumulative Layout Shift (`CLS`)** | `0` | `0` |
| **Speed Index** | `2.6 s` | `2.7 s` |
| **Browser Console Errors** | `1` (`/favicon.ico` `404`) | **`0` (`[]`)** |

### Remaining Non-Passing Performance Opportunities (Informational — No Defects)
- `render-blocking-insight` (`est. savings: 750 ms`) — external Google Fonts stylesheet (used as workaround for Next.js 15.5's `next/font/google` Linux loader bug) + CSS bundle.
- `mainthread-work-breakdown` (`3.0 s`), `largest-contentful-paint` (`3.6 s`), `max-potential-fid` (`140 ms`), `legacy-javascript-insight` (`12 KiB`), `network-dependency-tree-insight`.

---

## Live Production Endpoint Checks

| Endpoint | HTTP Status | Details | Status |
| :--- | :---: | :--- | :---: |
| `https://atelier-forme-blush.vercel.app/favicon.ico` | **`200`** | `4,286` bytes, `image/x-icon` | **VERIFIED** |
| `https://atelier-forme-blush.vercel.app/icon.svg` | **`200`** | `506` bytes, `image/svg+xml` | **VERIFIED** |
| `https://atelier-forme-blush.vercel.app/robots.txt` | **`200`** | `Sitemap: https://atelier-forme-blush.vercel.app/sitemap.xml` | **VERIFIED** |
| `https://atelier-forme-blush.vercel.app/sitemap.xml` | **`200`** | All 4 `<loc>` entries use `https://atelier-forme-blush.vercel.app` | **VERIFIED** |
| `https://atelier-forme-blush.vercel.app/` | **`200`** | `80,548` bytes, `text/html; charset=utf-8` | **VERIFIED** |
| `https://atelier-forme-blush.vercel.app/projects/the-basalt-courtyard-house` | **`200`** | `48,264` bytes, `text/html; charset=utf-8` | **VERIFIED** |
| `https://atelier-forme-blush.vercel.app/projects/villa-solitude-on-granite` | **`200`** | `47,919` bytes, `text/html; charset=utf-8` | **VERIFIED** |
| `https://atelier-forme-blush.vercel.app/projects/house-of-filtered-light` | **`200`** | `47,976` bytes, `text/html; charset=utf-8` | **VERIFIED** |

---

## Final Status Distinction

- **VERIFIED:**
  - Live Lighthouse scores: Performance **`88`**, Accessibility **`100`**, Best Practices **`100`** (`+4` from `96`), SEO **`100`**.
  - Zero console errors (`errors-in-console` cleared completely).
  - `/favicon.ico` and `/icon.svg` both return HTTP **`200`**.
  - `/robots.txt` and `/sitemap.xml` both return HTTP **`200`** and reference `https://atelier-forme-blush.vercel.app`.
  - Homepage and all three project monograph URLs return HTTP **`200`**.
- **FAILED:** **None.**
- **UNVERIFIED:**
  - Individual Lighthouse runs for the three `/projects/[slug]` sub-routes (only the homepage was audited by Lighthouse in this run).
  - Manual screen-reader testing (`NVDA` / `VoiceOver`) and runtime `prefers-reduced-motion` emulation (not part of this headless Lighthouse run).
- **BLOCKED:** **None.**
