# Session Handoff Document

## 1. Executive Summary

Portfolio upgraded against the Anthony Sistilli feedback pack
(`~/Desktop/Portfolio_analysis/anthony_sistilli_comprehensive_feedback.md`) and
all 8 skills in the `sistilli-portfolio-skills` repo
(`~/Desktop/Portfolio_analysis/anthony-sistilli-skills`).

Automated audit moved from **22.0 / 30.0 (Tier B)** to **30.0 / 30.0 (Tier S)**
with zero remaining deductions:

- Resume PDF is deployed and linked in hero, navbar, and footer.
- Three live deployments are linked with live URL + source repository.
- Secondary-school O-Level grade table removed.
- Coursework-style projects removed.
- Navbar reduced from 7 items to 5 plus a resume action.

**Nothing was committed or pushed.** All changes are local working-tree edits.

## 2. Changes Applied

### Resume delivery (`sistilli-resume`)
- Copied `~/Desktop/Arjun Dev Jha - Resume.pdf` to `public/resume.pdf`.
- Added `View Resume (PDF)` as the primary hero CTA (`target="_blank"`).
- Added `Resume (PDF)` action in the desktop navbar and a full-width item in the
  mobile drawer.
- Added a highlighted resume row in the footer contact grid.
- Added inline PDF headers in `next.config.mjs`
  (`Content-Type: application/pdf`, `Content-Disposition: inline`).

### Hero (`sistilli-hero`)
- Niche headline: "Building secure systems, applied cryptography, and production
  AI tooling."
- Location + status line: Singapore / ASRJC (JC1) / open to internships.
- Focus tags cut from 4 disparate domains to 3 cohesive ones.
- Triad CTA: Resume, Explore Flagship Work, GitHub Archive.
- Added a proof strip with tabular metrics (860+ tests, 3 live systems, national
  CTF 2nd runner-up).
- Static typography; no autotyper.

### Projects (`sistilli-projects`)
- Curated from 7 cards to 3 flagships, each with **live demo + source**:
  1. Cryptography Museum & Cipher Engine — https://cryptography-delta.vercel.app
  2. PaperForge — https://paperforge-omega.vercel.app
  3. PDF-to-Mindmap — https://pdf-to-mindmap.vercel.app
- Removed `Full Stack Product Tool`, `MIT Machine Learning Practicals`,
  `Hawker Centre Finder`, `Sentinel CTF` card, and the orphan Math repo link
  (those achievements remain in Experience / Achievements).
- Every card now follows Problem → Architecture → Hardest part → Metrics.
- Cryptography card leads with `Launch Live 3D Museum`; gallery and GitDiagram
  are secondary inspection links.

### Academic section (`sistilli-roast`, `sistilli-aesthetic`)
- Removed the O-Level subject table, Raw/Nett L1R5 chips, and the
  "report card" framing.
- Replaced with a compact two-card dossier: PCME curriculum + research
  programmes (NUS SRP, DIS Sentinel, applied research focus).
- Section moved below Projects in the page order.

### Navigation & layout
- Navbar: Work, Stack, Experience, Achievements, Contact + Resume (PDF).
- Scroll-spy, `aria-current`, and mobile drawer retained.
- Page order: Hero → Projects → Academic → Stack → Experience → Achievements →
  Contact.
- Deleted unused `src/components/about.tsx` (old template leftovers, not
  imported anywhere).

### Tooling
- Fixed `eslint.config.mjs` for ESLint 9 / `eslint-config-next` 16 flat config.
- `npm run lint` now runs `eslint src` (Next 16 removed `next lint`).
- `ImageModal` no longer calls `setState` inside an effect; added
  `role="dialog"` / `aria-modal`.
- Removed unused 1.6 MB `public/projects/` image (CDN assets are used instead).

## 3. Verification

- `npm run build` — passes, 4/4 static pages.
- `npm run lint` — 0 errors, 0 warnings.
- `npx tsc --noEmit` — clean.
- `python3 scripts/audit.py /Users/abc/Desktop/arjun-portfolio` — **30.0 / 30.0,
  Tier S**, no deductions.
- Live URLs verified with HTTP 200:
  - cryptography-delta.vercel.app
  - paperforge-omega.vercel.app
  - pdf-to-mindmap.vercel.app
- `/resume.pdf` served with inline `Content-Disposition`.
- DOM check at 1440px and 390px: no horizontal overflow, CTA heights ≥ 40px
  (hero 46px), 3 project articles, 3 live links, no O-Level text.
- Note: headless CDP screenshots can time out in this environment because the
  page tab reports `visibilityState: hidden` (rAF throttled); this is
  environmental, not an app bug. `agent-browser screenshot` worked this
  session; DOM assertions are still the primary check.

## 4. Live GitHub activity

Test-count bragging was removed from the whole site and replaced with live
GitHub activity.

- Removed: hero `860+ automated tests`, crypto `862 tests passing` and the
  "61 browser-level tests green" hurdle line, PaperForge `42 / 42 tests
  passing`, PDF-to-Mindmap `7 / 7 backend tests passing`, and the
  "verified against a test suite" capability summary.
- Replaced metrics: crypto `2D / 3D dual renderers`, PaperForge `1:1 question ↔
  mark scheme`, PDF-to-Mindmap `OCR scanned-PDF fallback`.
- New `src/app/api/github/route.ts` — proxies
  `github-contributions-api.jogruber.de/v4/Arjundevjha?y=last`, `revalidate =
  3600`, returns `{ total, contributions }`, 503 on upstream failure.
- New `src/lib/github-activity.ts` — single-flight loader shared by every
  consumer, so the counter and graph make one request.
- New `src/components/github-activity.tsx` — `LiveContributionCount` (hero
  proof strip) and `ContributionGraph` (53-week calendar, 367 day cells, level
  legend, hover tooltips, `role="img"` + summary label, graceful error copy).
- Verified live: counter renders **1,843**, graph renders 367 cells, desktop
  cells 10.6 px / grid 768 × 98, mobile 4.6 px / 350 × 45 with no page
  overflow. Build shows `/api/github` as a 1 h revalidate route.
- Note: the number is GitHub *contributions* (commits, PRs, issues, reviews)
  over the last 12 months, not commits alone — the copy says "contributions".

## 5. PaperForge architecture diagram (latest change)

PaperForge's GitDiagram was published on the portfolio because the GitDiagram
page itself is admin-only for now.

- Source of truth: `mcp-hub` → `gitdiagram__get_repository_diagram` for
  `Arjundevjha/PaperForge` (generated 2026-10-03, 19 components, 24
  connections, 5 subgraphs). Its Mermaid source was fetched via the MCP tool.
- Rendered to SVG with Kroki (`POST https://kroki.io/mermaid/svg`,
  1212 × 2251 portrait). Kroki omits the `xlink` namespace, which breaks the
  node labels until `xmlns:xlink` is added to the root `<svg>`.
- Asset: `public/projects/paperforge-architecture.svg` (76 KB vector, crisp at
  any zoom). `.gitignore` changed from `/public/projects/` to
  `/public/projects/*` + `!/public/projects/*.svg` so vector diagrams commit
  but heavy rasters stay ignored.
- `projects.tsx`: PaperForge and PDF-to-Mindmap are now full-width
  `SecondaryProjectCard`s (the Cryptography card stays the featured layout).
  - PaperForge right panel: tall diagram frame on `#F3F0E6`, overlay badges
    "System architecture · GitDiagram" and "Open full-size", caption
    "19 components · 24 connections". Clicking opens the raw SVG in a new tab.
  - PDF-to-Mindmap right panel: a "Research workflow" list (Ingest →
    Restructure → Test recall) so the wide card is not half empty.
  - Both cards now show Problem / Architecture / Hardest part like the featured
    card, keeping the section consistent.
- Verified: SVG served with `image/svg+xml` (200), image loads at natural
  1212 × 2251, no horizontal overflow at 1280 px or 390 px, panel clears its
  overlay badge on mobile.

## 6. Immediate Next Steps

1. Review locally: `npm run dev`.
2. Commit and deploy (user requested no push this session).
3. Optional: the resume PDF is 2 pages. The skill recommends a 1-page version.
4. Optional: add a social OG image and wire it into `src/app/layout.tsx`.
5. Optional: run `graphify . --force` if a full graph re-extraction is wanted;
   `graphify update .` refused to overwrite the 815-node graph with 175 nodes.
