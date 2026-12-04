# Careers Page Production Readiness Report (Step 07)

- **Project**: Bwise Portfolio Website (`https://www.bwise.lk/`)
- **Repository**: `https://github.com/bwise-lk/Bwise.git`
- **Development Branch**: `V1_4_2`
- **Production Base Branch**: `V1_4` (`origin/V1_4`)
- **Validation Date**: `2026-12-04`
- **Validation Environment**: Vite Production Preview (`http://localhost:4173/careers`) built via `npm run build` (`tsc -b && vite build`)

---

## SECTION A — Executive Summary

- **Overall Careers Page Condition**: Technically clean, responsive, accessible, and visually verified across all six approved editorial sections (**Find Your Seat in the Hive**, **The Editorial Recruitment Brief**, **Build Your Career With Bwise**, **The Career Filmstrip — Learn. Create. Grow.**, **Career Growth Statements & View Open Roles**, and **The Next Chapter**), three locally optimized sRGB WebP documentary photographs (`340.4 KB` combined), the byte-preserved official recruitment poster, and **The Career in Focus** motion architecture.
- **Completed Validation Coverage**: `6/6` editorial sections, `7/7` isolated vacancy-state & department-filter scenarios, `8/8` interactive links/controls, `12/12` responsive viewports (`320px`–`1920px`), `7/7` protected Careers image assets (`+ 4` About, `+ 6` Industries, `+ 13` Services preserved in `dist/`), and `6/6` cross-route regression checks.
- **Defects Identified**: `0` P0, **`1` P1 (business/availability confirmation blocker — not a code defect)**, `0` P2, `5` P3 (non-blocking baseline SEO/chunk/tooling observations).
- **Defects Corrected in Step 07**: `0` (zero in-scope technical code defects; P1 requires employer confirmation before changing recruitment status).
- **Production Build Status**: **PASS** (`tsc -b && vite build`, exit code `0`, `10.17s`).
- **Final Release Recommendation**: **`NOT READY — BLOCKING ISSUES REMAIN`** *(strictly due to P1-01: unconfirmed active publication/closing date for `fullstack-developer-intern`; once Bwise either confirms active status or authorizes flipping `status` to `'unconfirmed'` / `'closed'`, the page is ready for manual PR review with zero technical blockers).*

---

## SECTION B — Editorial Section Validation

| # | Section | Content | Typography | Layout | Accessibility | Motion | Status |
|---|---|---|---|---|---|---|---|
| 01 | **Recruitment Introduction** (`CareersPage.tsx`) | `PASS` (`CAREERS AT BWISE`, `Find Your Seat in the Hive.`) | `PASS` (1 `<h1>`, charcoal + amber) | `PASS` (Recruitment-first, `scroll-mt-28`) | `PASS` (Immediate `opacity: 1`) | `PASS` (Desktop `6px`/`4px` settle; mobile static) | **PASS** |
| 02 | **Editorial Recruitment Brief** (`EditorialRecruitmentBrief.tsx`, `CareerOpportunities.tsx`) | `PASS` (All role fields + static poster + prerequisites) | `PASS` (`<h2>`, `<h3>`, native `<ul>`) | `PASS` (Open editorial brief, 0 cards/accordions) | `PASS` (`44px`/`48px` targets, Tab order) | `PASS` (Static Part A & poster; `opacity: 1` Part B/C) | **PASS** |
| 03 | **Career Culture Introduction** (`CareerCultureSection.tsx`) | `PASS` (`GROW WITH US`, `Build Your Career With Bwise.`) | `PASS` (`<h2>`, charcoal + amber) | `PASS` (Below recruitment, 12-col offset) | `PASS` (`aria-labelledby`) | `PASS` (`8/6/4px` settle, `opacity: 1`) | **PASS** |
| 04 | **Career Filmstrip** (`CareerFilmstrip.tsx`) | `PASS` (`Learn.`, `Create.`, `Grow.` captions) | `PASS` (`<figcaption>` outside images) | `PASS` (`408×510`, `16px` gaps desktop; `4:3` mobile) | `PASS` (Neutral stock `alt`, 0 overlays) | `PASS` (`0/100/200ms` desktop; independent mobile) | **PASS** |
| 05 | **Career Growth Statements & Nav** (`CareerCultureSection.tsx`) | `PASS` (`Learn by doing.`, `Create with purpose.`, `Grow beyond boundaries.`) | `PASS` (`<h3>` rows, charcoal + amber) | `PASS` (Open hairline rows, 0 culture cards) | `PASS` (`View Open Roles` `44px`, `#open-positions`) | `PASS` (Independent per-row triggers + fine-pointer arrow) | **PASS** |
| 06 | **The Next Chapter Closing** (`CareerClosingSection.tsx`) | `PASS` (`Your next chapter starts here.`, Jaffna signature) | `PASS` (`<h2>` `clamp(2.375rem,6.2vw,6rem)`) | `PASS` (Asymmetric desktop; logical mobile stack) | `PASS` (`83.2px`/`62px` native `<a>` rows, Tab order) | `PASS` (2 independent groups, `onFocusCapture` safe) | **PASS** |

---

## SECTION C — Recruitment Accuracy and Availability

| Role ID | Title & Classification | Work Mode, Location & Compensation | Publication Date / Deadline / Timezone | Current Local Status | Verification Evidence & Discrepancies |
|---|---|---|---|---|---|
| `fullstack-developer-intern` | Fullstack Developer Intern (`Engineering` / `Internship`) | `100% Remote` · `Sri Lanka` · `LKR 25,000 / month` | `deadlineNotice`: *"Applications are open for 14 days from the original announcement date."* — **No original publication date, closing date, or `Asia/Colombo` timezone recorded.** | `active` | Visible copy, `careersData.ts`, and `fullstack-developer-intern-hiring.jpg` poster match 100%. **Discrepancy (P1-01)**: Active availability as of `2026-12-04` cannot be independently confirmed from repository records alone. Employer confirmation is required to either confirm active status/dates or set `status: 'unconfirmed'` / `'closed'`. |

---

## SECTION D — Vacancy-State and Filter Matrix

Verified via isolated React `renderToStaticMarkup` fixture runner (`scratch/verify-career-states.cjs`) without modifying production `src/data/careersData.ts`:

| Scenario | Expected Behaviour | Actual Behaviour | Test Method | Result |
|---|---|---|---|---|
| **A. Single Active Vacancy** | Direct brief render, 0 filter controls, 1 Apply CTA, poster rendered | `hasFilterGroup: false`, `applyCount: 1`, `hasPosterImg: true` | Isolated React render + live preview (`4173`) | **PASS** |
| **B. Multiple Active (1 Dept)** | Both roles rendered with own Apply URLs, 0 filter controls | `hasFilterGroup: false`, `applyCount: 2` | Isolated React render | **PASS** |
| **C. Multiple Active (Multi-Dept)** | Conditional text filter (`All` + active depts), `aria-pressed`, `aria-live="polite"` | `hasFilterGroup: true`, `hasAriaPressed: true`, `hasAriaLive: true`, `applyCount: 2` | Isolated React render | **PASS** |
| **D. Zero Active (`[]`)** | `Stay connected.`, 0 Apply CTAs, 0 filters, no runtime error | `hasStayConnected: true`, `applyCount: 0`, `hasFilterGroup: false` | Isolated React render | **PASS** |
| **E. Unknown Availability (`unconfirmed`)** | Neutral `Recruitment updates.`, 0 Apply CTAs, no leak | `hasRecruitmentUpdates: true`, `applyCount: 0`, `hasClosedLeak: false` | Isolated React render | **PASS** |
| **F. Mixed Active + Closed + Unconfirmed** | Only `active` role renders Apply CTA; closed/unconfirmed hidden | `applyCount: 1`, `hasClosedLeak: false` | Isolated React render | **PASS** |
| **G. Optional Fields (No Poster + `additionalSkills`)** | Renders cleanly without `<img>` and shows `Additional skills` plain text | `hasPosterImg: false`, `hasAdditionalSkills: true`, `applyCount: 1` | Isolated React render | **PASS** |
| **Future / Clock-Boundary Expiration** | Automatic client-clock expiration at `Asia/Colombo` boundary | Not implemented in static data model (`status` is explicit manual enum `'active' | 'closed' | 'unconfirmed'`) | Code review | **NOT APPLICABLE** *(manual status model)* |

---

## SECTION E — Functional Test Matrix (`http://localhost:4173/careers`)

| Control / Location | Actual `href` | Expected Destination | Attributes & Target Size | Keyboard / Click Result | External Profile / Form Verification |
|---|---|---|---|---|---|
| Pre-apply `LinkedIn` | `https://www.linkedin.com/company/bwiselk/` | Official Bwise LinkedIn | `_blank`, `noopener noreferrer`, `95.6 × 44px` | `Tab` focus **PASS** | `href` verified; external login/profile **NOT TESTED** |
| Pre-apply `Facebook` | `https://www.facebook.com/profile.php?id=61592147020833` | Official Bwise Facebook | `_blank`, `noopener noreferrer`, `107.1 × 44px` | `Tab` focus **PASS** | `href` verified; external login/profile **NOT TESTED** |
| Pre-apply `Instagram` | `https://www.instagram.com/bwise.lk/?hl=en` | Official Bwise Instagram | `_blank`, `noopener noreferrer`, `109.5 × 44px` | `Tab` focus **PASS** | `href` verified; external login/profile **NOT TESTED** |
| `Apply for this role` | `https://lnkd.in/gt2bASV7` | Role application form | `_blank`, `noopener noreferrer`, `216.7 × 48px` | `Tab` focus **PASS** *(not clicked/submitted)* | `href` verified; redirect/form active status **NOT TESTED** |
| `View Open Roles` | `#open-positions` | Recruitment section top | Native `<a>`, `170.8 × 44px`, `scroll-mt-28` | `Tab` focus + click scrolled `#open-positions` to `y = 109.6` **PASS** | Local hash anchor **PASS** |
| Closing `LinkedIn` | `https://www.linkedin.com/company/bwiselk/` | Official Bwise LinkedIn | `_blank`, `noopener noreferrer`, `608 × 83.2px` | `Tab` focus **PASS** | `href` verified; external login/profile **NOT TESTED** |
| Closing `Facebook` | `https://www.facebook.com/profile.php?id=61592147020833` | Official Bwise Facebook | `_blank`, `noopener noreferrer`, `608 × 83.2px` | `Tab` focus **PASS** | `href` verified; external login/profile **NOT TESTED** |
| Closing `Instagram` | `https://www.instagram.com/bwise.lk/?hl=en` | Official Bwise Instagram | `_blank`, `noopener noreferrer`, `608 × 83.2px` | `Tab` focus **PASS** | `href` verified; external login/profile **NOT TESTED** |

---

## SECTION F — Official Recruitment Poster Audit

- **File Path**: `public/assets/pages/careers/fullstack-developer-intern-hiring.jpg` (present in `dist/assets/pages/careers/`)
- **Format & Signature**: Valid JPEG (`FFD8FFE0`), decodes cleanly
- **Actual Dimensions & File Size**: `800 × 999` px (`4:5`), `110.8 KB` (`113,450` bytes)
- **Rendering**: HTTP `200`, `loading="eager"`, `object-contain`, rendered `493.7 × 616.5px` (uncropped), strictly static (zero motion wrappers, zero overlays), caption `"Official recruitment announcement."`
- **Consistency**: Matches confirmed role title, remote mode, `LKR 25,000` stipend, qualifications, and online-only application notice.
- **SHA-256 (Before & After)**: `181D421E5EDBE2A925F5F5A6B6AC2614DC074C856656E63937E0B5B4229B09E0` — **PASS (Unchanged)**

---

## SECTION G — Photograph Asset Matrix

| Filmstrip Slot | Photographer & ID | Source URL | Local Path (`public/assets/pages/careers/story/...`) | Actual Dimensions & Size | Signature & Loading | Crop & Focal Position | Before / After SHA-256 (first 16) | Result |
|---|---|---|---|---|---|---|---|---|
| 1 — `Learn.` | Mikhail Fesenko (`9553905`) | [Pexels 9553905](https://www.pexels.com/photo/man-writing-a-code-on-a-computer-and-laptop-9553905/) | `remote-workspace.webp` | `1200 × 1600` (`146.4 KB`) | `RIFF/WEBP`, `lazy` | `4:5` desktop / `4:3` mobile, `50% 50%` | `2A92EED2B7DE6EBE` / `2A92EED2B7DE6EBE` | **PASS** |
| 2 — `Create.` | Mikhail Nilov (`9301295`) | [Pexels 9301295](https://www.pexels.com/photo/colleagues-using-a-laptop-in-the-office-9301295/) | `learning-together.webp` | `1200 × 1600` (`94.0 KB`) | `RIFF/WEBP`, `lazy` | `4:5` desktop / `4:3` mobile, `50% 42%` | `C6917D4A13A3D086` / `C6917D4A13A3D086` | **PASS** |
| 3 — `Grow.` | George Milton (`7015107`) | [Pexels 7015107](https://www.pexels.com/photo/female-designer-using-graphic-tablet-7015107/) | `creative-growth.webp` | `1200 × 1600` (`100.0 KB`) | `RIFF/WEBP`, `lazy` | `4:5` desktop / `4:3` mobile, `50% 66%` | `5B7B393C11D383E8` / `5B7B393C11D383E8` | **PASS** |

- **Combined Optimized Filmstrip Size**: **`340.4 KB`** (`348,534` bytes; initial target `360–600 KB`).
- **Protected Legacy Careers Assets (All Unchanged Byte-for-Byte & Present in `dist/`)**:
  - `hive-studio-hero.jpg` (`1600×1067`, `261.9 KB`): `41726EC801A260740D88F0749D649F9DC6BCF966B3158FD7A11B6BE3E8D7A5B0` — **PASS**
  - `engineering-pairing.jpg` (`1200×800`, `100.4 KB`): `A04D3AB3297DD2E4C2CC113C944B59995D5CBF830CCD5124059CA825D3AE2F47` — **PASS**
  - `design-critique.jpg` (`1200×800`, `143.6 KB`): `D34AC05C60D80E11DFB89F16D567A9320D75429A9389907BD6583BA8D43CFEB0` — **PASS**
- **Cross-Page `dist/` Asset Counts**: `3` Careers story WebP, `4` About story WebP, `6` Industries Atlas WebP, `13` Services WebP — **PASS**.

---

## SECTION H — Source and Commercial-Use Licensing

- `docs/careers-image-sources.md` verified intact (SHA-256 `BAC32CC7096F491A0FD4C5478EAA469CFFF02ED9B55AB107FB982DE2C9AA40F5` unchanged).
- All 3 photographs acquired directly from official Pexels download URLs on `2026-12-04` under the [Pexels License](https://www.pexels.com/license/), with `0` duplicate usage across `docs/service-image-sources.md`, `docs/industry-image-sources.md`, and `docs/about-image-sources.md`.
- Explicitly designated as **illustrative stock photography**; Pinterest URLs documented strictly as art-direction inspiration (never as licensed sources). No material licensing concerns identified. — **PASS**

---

## SECTION I — Responsive Testing Matrix (`http://localhost:4173/careers`)

| Viewport (`W × H`) | Browser | Scenario | `bodyWidth` vs Viewport | Horizontal Overflow | Result |
|---|---|---|---|---:|---|
| `320 × 568` | Chromium Webview | Single active vacancy | `312px ≤ 320px` | `0px` | **PASS** |
| `360 × 800` | Chromium Webview | Single active vacancy | `352px ≤ 360px` | `0px` | **PASS** |
| `375 × 812` | Chromium Webview | Single active vacancy | `367.2px ≤ 375px` | `0px` | **PASS** |
| `390 × 844` | Chromium Webview | Single active vacancy | `382.4px ≤ 390px` | `0px` | **PASS** |
| `430 × 932` | Chromium Webview | Single active vacancy | `422.4px ≤ 430px` | `0px` | **PASS** |
| `768 × 1024` | Chromium Webview | Single active vacancy | `760px ≤ 768px` | `0px` | **PASS** |
| `820 × 1180` | Chromium Webview | Single active vacancy | `812px ≤ 820px` | `0px` | **PASS** |
| `1024 × 768` | Chromium Webview | Single active vacancy | `1016px ≤ 1024px` | `0px` | **PASS** |
| `1280 × 800` | Chromium Webview | Single active vacancy | `1272px ≤ 1280px` | `0px` | **PASS** |
| `1366 × 768` | Chromium Webview | Single active vacancy | `1358.4px ≤ 1366px` | `0px` | **PASS** |
| `1440 × 900` | Chromium Webview | Single active vacancy | `1432px ≤ 1440px` | `0px` | **PASS** |
| `1920 × 1080` | Chromium Webview | Single active vacancy | `1912px ≤ 1920px` | `0px` | **PASS** |
| `200%` Zoom / Physical Landscape | — | — | — | — | **NOT TESTED** *(manual QA)* |

---

## SECTION J — Accessibility Report

- **Semantics**: 1 `<h1>` (`Find Your Seat in the Hive.`), ordered `<h2>`/`<h3>` hierarchy, semantic `<article>`, native `<ul>`/`<li>` qualifications, `<figure>`/`<figcaption>`, native `<a>` links, unique `#open-positions` ID, `aria-hidden="true"` on all decorative arrows. — **PASS**
- **Keyboard & Focus**: Full `Tab` traversal verified across pre-apply `LinkedIn` → `Facebook` → `Instagram` → `Apply for this role` → `View Open Roles` → closing `LinkedIn` → `Facebook` → `Instagram` → `<footer>`, with visible `#B45309` focus rings and `onFocusCapture` immediate reveal. — **PASS**
- **Touch Targets**: All interactive links measure `44px`–`83.2px` in height (`>= 44px`). — **PASS**
- **Contrast**: Charcoal `#292524`, deep amber `#B45309`, walnut `#79543A`, and stone `#57534E` on warm ivory `#F7F3EB` preserve approved Bwise WCAG AA ratios. — **PASS**
- **Limitations**: Automated `axe`/Lighthouse accessibility audit and live screen-reader testing were **NOT TESTED** in this environment; manual screen-reader and `200%` zoom checks remain recommended.

---

## SECTION K — Animation Report (`The Career in Focus`)

- **Motion Identity**: Distinct from Services (horizontal curtains), Industries (vertical curtains + masked text), and About Us (panoramic scale + opposing diptych). Zero clip-path curtains, zero blur, zero scale, zero parallax.
- **Verified Behaviors**: Immediate `opacity: 1` initial render for opening `<h1>` and Editorial Recruitment Brief; strictly static official poster; coordinated `0/100/200ms` desktop Career Filmstrip focus sequence (`408×510px`, `16px` gaps) and independent mobile triggers; independent growth statement rows; two-part closing sequence with `0px` hover shift; zero stuck hidden elements after slow scroll, rapid scroll, and scroll-back. — **PASS**
- **Reduced Motion**: Explicitly implemented via `useReducedMotion()` + `motion-reduce:transition-none` (static resting state matching Step 05). Live browser `emulateMedia({ reducedMotion: 'reduce' })` is unsupported in `webview_browser` (**NOT TESTED** live; verified in code).

---

## SECTION L — Performance Report

- **Production Bundle Payloads (`npm run build`, Vite 6.4.6)**:
  - `dist/index.html`: `2.10 kB` (`1.00 kB` gzip)
  - `dist/assets/index-WnGOezDS.css`: `143.76 kB` (`19.96 kB` gzip)
  - `dist/assets/index-D-ykkYh8.js`: `513.03 kB` (`141.69 kB` gzip) *(pre-existing >500 kB Vite chunk warning)*
  - `dist/assets/vendor-motion-CqPg_f-H.js`: `139.31 kB` (`46.21 kB` gzip)
  - `dist/assets/vendor-react-B9khSEv7.js`: `51.28 kB` (`18.11 kB` gzip)
  - `dist/assets/vendor-three-Db8qHGrg.js`: `533.37 kB` (`131.96 kB` gzip)
- **Careers Image Payloads**: Official poster `110.8 KB` (`loading="eager"`), 3 Career Filmstrip WebP photos `340.4 KB` combined (`loading="lazy"`).
- **Network Health (`http://localhost:4173/careers`, `1440×900`)**: `11` total requests after full scroll, `0` failed, `0` repeated/duplicate image requests, `0` external image hotlinks.
- **Lighthouse / Core Web Vitals (LCP, INP, CLS, TBT)**: **NOT TESTED** (Lighthouse CLI / Chrome DevTools tracing unavailable in this sandbox; no scores fabricated).

---

## SECTION M — Technical SEO and JobPosting Assessment

- **Rendered Document Metadata (`/careers`)**:
  - `<title>`: `Careers at Bwise | Software Development & Digital Marketing Opportunities` — **PASS**
  - `<meta name="description">`: `Explore career and internship opportunities with Bwise, a software development and digital marketing agency based in Jaffna, Sri Lanka.` — **PASS**
  - `<html lang="en">` verified; crawlable HTML recruitment details verified; `0` obsolete claims (`Headquarters`, `12 specialist`, `On-Site & Hybrid`, `360°`, `Hiring Now`, etc.) in rendered `/careers` text.
- **Baseline Global SEO Observations (Outside Careers Scope)**:
  - `index.html` initial static fallback meta description still references `"12 specialized digital strategy, AI, SEO, design, and engineering studios"` (reported without modifying `index.html`).
  - `link[rel="canonical"]`: `0`; `meta[name="robots"]`: `0`; no `sitemap.xml` change made.
- **JobPosting Structured Data Eligibility**: **`Ineligible — general listing page`** (`0` `script[type="application/ld+json"]` tags present). `/careers` is a general multi-/zero-vacancy listing page without a dedicated individual job-detail route, and `fullstack-developer-intern` lacks confirmed `datePosted`/`validThrough`. No `JobPosting` markup was added.

---

## SECTION N — Cross-Browser and Regression Report (`http://localhost:4173/`)

- **Tested Browser**: Chromium Webview (`1440×900`). **Edge, Firefox, WebKit/Safari, and physical devices**: **NOT TESTED** (manual QA recommended).
- **Cross-Route Smoke Checks (`http://localhost:4173/`)**:
  - `/` (`THINK WISE.BUILD SMART.GROW BEYOND.`): HTTP `200`, `0` failed requests, `0` console errors — **PASS**
  - `/services` (`Software Solutions`): HTTP `200`, `0` failed requests, `0` console errors — **PASS**
  - `/industries` (`Different industries.One ambition: growth.`): HTTP `200`, `0` failed requests, `0` console errors — **PASS**
  - `/about` (`Rooted in Jaffna.Built for the world.`): HTTP `200`, `0` failed requests, `0` console errors — **PASS**
  - `/portfolio` (`Solutions Crafted in Jaffna for Real Growth.`): HTTP `200`, `0` failed requests, `0` console errors — **PASS**
  - `/contact` (`Let's Discuss Your Project.`): HTTP `200`, `0` failed requests, `0` console errors — **PASS**

---

## SECTION O — Defect Register

| ID | Severity | Component | Description & Evidence | Root Cause | Action / Status |
|---|---|---|---|---|---|
| **DEF-01** | **P1 (High)** | `src/data/careersData.ts` (`OPEN_ROLES`) | `fullstack-developer-intern` is marked `status: 'active'` with a 14-day window notice but no stored original publication date, closing date, or `Asia/Colombo` timezone. Active status as of `2026-12-04` is unconfirmed. | Historical data omitted announcement/closing timestamps. | **Escalated for Employer Confirmation** — confirm active dates or authorize changing `status` to `'unconfirmed'` / `'closed'`. |
| **DEF-02** | **P3 (Low)** | `index.html` (out of scope) | Default static fallback `<meta name="description">` still mentions `"12 specialized ... studios"`. | Pre-existing SPA shell copy outside Careers scope. | Reported only; not modified. |
| **DEF-03** | **P3 (Low)** | `index.html` (out of scope) | No `<link rel="canonical">` tag present. | Pre-existing global SEO configuration. | Reported only; not modified. |
| **DEF-04** | **P3 (Low)** | Vite build chunks | `index-*.js` (`513.03 kB`) and `vendor-three-*.js` (`533.37 kB`) trigger pre-existing Vite >500 kB warning. | Pre-existing bundle splitting configuration. | Reported only; not modified. |
| **DEF-05** | **P3 (Low)** | `CareerFilmstrip.tsx` (`390px` mobile) | In `4:3` mobile crop (`50% 66%`), Frame 3 (`creative-growth.webp`) slightly trims the very bottom edge of the graphics tablet while keeping face, sweater, laptop, hand, and stylus visible. | `3:4` portrait master inside `4:3` mobile container. | Non-blocking; documented for manual review. |
| **DEF-06** | **P3 (Low)** | QA Environment | Lighthouse, `axe`, Firefox/Safari/Edge, `200%` zoom, live `prefers-reduced-motion` emulation, and external social/form redirects could not be executed in the headless Chromium sandbox. | Sandbox tooling boundaries. | Documented for manual pre-merge QA. |

---

## SECTION P — Build Verification

- **Executed Command**: `npm.cmd run build` (`tsc -b && vite build`) — **Exit Code `0`** (`10.17s`, `2557` modules transformed, `0` TypeScript errors).
- **Lint / Test Scripts**: No `lint`, `typecheck`, or `test` scripts exist in `package.json` (`NOT APPLICABLE`).
- **Production Preview**: `npm.cmd run preview -- --port 4173` started cleanly and served `/careers` and all 6 regression routes with HTTP `200` and `0` failed requests.

---

## SECTION Q — Git and PR Readiness

- **Current Branch**: `V1_4_2` | **Base Branch**: `origin/V1_4`
- **Diff Hygiene**: `git diff --check` and `git diff --cached --check` returned `0` whitespace/conflict issues; `0` changes to `package.json` or `package-lock.json`; `0` secrets, localhost URLs, or raw JPEGs in `public/assets/pages/careers/story/`.
- **Branch Comparison (`origin/V1_4...HEAD`, committed on `V1_4_2`)**: `9` commits ahead (`630d288`–`4f234bc` covering previously approved Homepage, Services, Industries, and About Us redesigns — `53 files changed, 5343 insertions(+), 1274 deletions(-)`).
- **Unpublished Local Careers Work (Unstaged / Untracked on `V1_4_2`)**:
  - `M src/pages/CareersPage.tsx`
  - `?? src/data/careersData.ts`
  - `?? src/components/careers/CareerOpportunities.tsx`
  - `?? src/components/careers/EditorialRecruitmentBrief.tsx`
  - `?? src/components/careers/CareerCultureSection.tsx`
  - `?? src/components/careers/CareerFilmstrip.tsx`
  - `?? src/components/careers/CareerClosingSection.tsx`
  - `?? src/components/careers/careersMotion.ts`
  - `?? public/assets/pages/careers/story/remote-workspace.webp`
  - `?? public/assets/pages/careers/story/learning-together.webp`
  - `?? public/assets/pages/careers/story/creative-growth.webp`
  - `?? docs/careers-image-sources.md`
  - `?? docs/careers-production-readiness.md`
- **Mergeability & CI**: `NOT TESTED` (no real merge executed; no remote CI run triggered). Nothing has been staged, committed, pushed, merged, or deployed.

### Draft Pull Request Information (Not Submitted)

- **Title**: `feat: Redesign Careers Page with Editorial Recruitment, Career Filmstrip and Signature Motion`
- **Base**: `V1_4` ← **Compare**: `V1_4_2`
- **Description**:
  > Redesigned `/careers` on `V1_4_2` with a recruitment-first editorial architecture (**The Bwise Career Prospectus**):
  > - **Recruitment-First Structure**: Moved `Find Your Seat in the Hive.` and available opportunities above career culture, removing obsolete culture cards, accordion cards, badge pills, and promotional social strips.
  > - **Editorial Recruitment Brief**: Open semantic `<article>` presentation (`EditorialRecruitmentBrief.tsx`, `CareerOpportunities.tsx`) supporting single, multiple (with conditional text-based department filtering), zero (`Stay connected.`), closed, and unconfirmed (`Recruitment updates.`) states, preserving the static official recruitment poster (`fullstack-developer-intern-hiring.jpg`) and role-specific social prerequisites.
  > - **Career Filmstrip & Growth Statements**: Continuous 3-photograph documentary sequence (`Learn.`, `Create.`, `Grow.`) powered by 3 newly acquired, Pexels-licensed sRGB WebP assets (`340.4 KB` combined, documented in `docs/careers-image-sources.md`) paired with 3 open editorial growth statements and `#open-positions` anchor navigation.
  > - **The Next Chapter Closing**: Open asymmetric editorial closing with large native typographic links to Bwise's official LinkedIn, Facebook, and Instagram channels and accurate Jaffna-based positioning.
  > - **The Career in Focus Motion**: Careers-specific Framer Motion system (`careersMotion.ts`) with immediate `opacity: 1` recruitment readability, coordinated 3-frame filmstrip focus sequence, independent mobile triggers, fine-pointer-only arrow hover micro-interactions, and explicit `prefers-reduced-motion` static fallback.
  > - **Verification & Pre-Merge Gate**: Production build (`tsc -b && vite build`) passes, `12/12` responsive viewports (`320px`–`1920px`) and `6/6` cross-route regressions pass with `0` console/network errors, and all 7 protected Careers assets match SHA-256 checksums. **Note**: Branch `V1_4_2` also carries previously committed Homepage, Services, Industries, and About Us redesign commits pending merge to `V1_4`. Before merging, confirm active recruitment status/dates for `fullstack-developer-intern` (`DEF-01`) and complete manual Safari/Firefox/Edge, Lighthouse, and `200%` zoom checks.

---

## SECTION R — Final Release Recommendation

**`NOT READY — BLOCKING ISSUES REMAIN`**

- **Blocking Item (`P1` — `DEF-01`)**: Confirm whether `fullstack-developer-intern` is still actively open as of `2026-12-04` (with employer-approved publication/closing dates and `Asia/Colombo` timezone) OR authorize updating `status` in `src/data/careersData.ts` to `'unconfirmed'` or `'closed'`.
- **Technical Readiness**: Zero P0/P1/P2 technical, visual, responsive, accessibility, motion, asset, or build defects remain.
