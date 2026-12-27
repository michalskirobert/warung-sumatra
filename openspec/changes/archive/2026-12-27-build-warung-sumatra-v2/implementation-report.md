# Implementation report — 2026-12-17

Candidate: `1.0.0-beta.1`, not released. Active change: `build-warung-sumatra-v2`.

## Implemented

- Replaced the previous seven-section approximation with the six reference chapters (start, history, specialties, rempah, menu discovery, visit). Each chapter has a 100svh minimum, with natural height expansion. Original photos and logo, the approved SVG ornaments, valley artwork, local OFL fonts and brand graphics are used. The template is not imported at runtime.
- Added a native modal dialog for mobile navigation, a fixed three-action navigation bar, skip link, focus styles, progressive scroll motion, a two-stage desktop Rempah scene, and reduced-motion behavior. Both Rempah stages remain visible in the static/no-JS layout.
- The screen catalog has seven categories, search (including Polish diacritics), a clear action, no-results state, category anchors and scroll-based active category. The print route uses the same catalog and contains four A4 sheets with no phone, address or opening hours.
- Retained 52 base items and source prices. Added Timur at 40 PLN as a shared Bakmie/Nasi Goreng option, as inferred from the preceding conversation. Dorada timur remains 46 PLN because it is a separate source dish. Exact wording/placement of the new option must be confirmed against the updated menu. No unconfirmed dishes, prices or translations were fabricated.
- Removed conflicting opening hours and withheld the unknown Kacang allergen code; the latter is flagged for confirmation. Public restaurant contact and delivery/social URLs are taken from the supplied source/template.
- Set canonical origin to the previously used `https://warung-sumatra.pl` with an environment override; added route-specific canonicals. Kept the pinned framework versions; removed the unnecessary cache/prefetch config flags to reduce framework-specific complexity. Typecheck now runs Next type generation before TypeScript.
- `szablon/` is unchanged. Restored ignore rules for local references, generated state, caches and secrets. No commit, merge, push or deployment was performed.

## Verification

| Check | Result | Evidence / limitation |
| --- | --- | --- |
| Catalog and assets unit tests | PASS (6/6) | `NODE_PATH=/opt/nvm/versions/node/v22.16.0/lib/node_modules node --test tests/*.test.mjs` using available local TypeScript |
| Catalog TypeScript strict check | PASS | `tsc --strict --skipLibCheck --resolveJsonModule --esModuleInterop --moduleResolution bundler --module esnext --target es2022 --noEmit features/menu/catalog.ts features/menu/types.ts` |
| TSX syntax/transpilation | PASS | All three routes rendered by a temporary static JSX adapter; this is not the Next.js renderer or a full typecheck |
| Static visual layout | PASS | Chromium, all 3 routes at 320, 390, 768, 1440 px; no horizontal overflow or missing images in 12 checks; home contains 6 chapters at each width. Local Tailwind 4.1.10 compiler, not pinned Tailwind 4.3.3 |
| Static print proof | PASS | Chromium A4, 10 mm margins, no browser headers/footers: 4 pages; no clipped menu rows in visual proof; Timur appears twice at 40 PLN; Dorada timur 46 PLN. This is not a final press-ready menu |
| Dependency installation / Node 26 | BLOCKED | Only Node 22.16.0 available; npm registry DNS failed with EAI_AGAIN. No project node_modules. Shared machine-specific NurByte essentials and OpenSpec CLI are unavailable |
| Full Next.js typecheck / lint / build | NOT RUN | Target framework dependencies unavailable |
| Live browser functionality, runtime JS, screen-reader/zoom, reduced-motion toggle, metrics and independent QA/review | NOT VERIFIED | Static preview does not exercise hydration, dialog handlers, search, scroll-state or animation logic. Verify on exact production candidate |
| External link targets and brand guidelines | NOT VERIFIED | Source URLs retained; commercial use and external destination checks pending |

## Release gates

Before release, run the exact pinned toolchain and all checks in tasks.md, confirm hours, Kacang allergens and the revised menu source (including newer dishes and English/Indonesian translations), verify canonical host and all external links, and obtain independent QA/review. The website remains Polish in this candidate; no fake language switch is presented. The website print route follows the four-sheet v3 OpenSpec; any separate six-page multilingual print design is not silently substituted. OpenSpec is not archived.

## Follow-up verification: architecture, motion and internationalization

- UI/architecture master commit: `65a8fc8e4dbbf488af387cb447f0ab0ed7e0f8f2`. Vercel production READY (deployment `dpl_7sLdirtPisE4epRra85fQMxoQjXr`). One component per source file for the refactored menu/print UI; state and effects moved to feature hooks/controllers. Sticky navigation, staggered fade-up, shared parallax and reduced-motion handling implemented. Aspect-ratio fixes applied to reported and related images.
- Tested i18n source candidate: `20d578e70902c4402c5e14904ea4e470ef8a9377`. Vercel preview deployment `dpl_BdcgfdQNgApWkUjWpDXPmmgK2a5Q`: production build, TypeScript, lint and immutable Yarn 4.12.0 installation succeeded. Data and locale resource tests: 8/8 passed. Production SSR HTTP checks: 15/15 passed (PL, EN, ID, unsupported-language fallback and cookie override across /, /menu and /menu/druk). All 52 items, extras and allergen indicators use a single price/data source. 263 translation keys per locale.
- Localization uses next-i18next 16.5.3 with App Router proxy and local resources. Browser Accept-Language selects the default; explicit selection is stored in ws-language. Unsupported languages fall back to Polish. Existing public URLs are retained (localeInPath: false); locale-dependent pages are rendered on demand. No runtime CDN or remote translation backend.
- Pending: live-browser interactions including switcher and mobile focus behavior, scroll performance, visual comparison to szablon, print A4 pagination for all languages, browser image warnings, and independent review. The full OpenSpec remains open. ESLint 9.39.3 remains pinned because the currently locked eslint-plugin-import 2.32.0, eslint-plugin-jsx-a11y 6.10.2 and eslint-plugin-react 7.37.5 do not declare ESLint 10 support; do not force incompatible peers. The install logs still include peer warnings; resolve separately.

## Visual redesign follow-up — 2026-12-27

Candidate: local working tree on `feat/1.0.0/restaurant-redesign`,
base `2747c4e35d9f41fcdf8f7e4c036ab972cdb2eea8`, version
`1.0.0-beta.2`. No candidate commit or deployment.

- The original homepage put the landscape illustration ahead of the restaurant's
  dishes and used viewport-height sections even for compact content. The new
  layout leads with restaurant photography and the menu action, alternates
  warm paper and deep green, and highlights the kitchen and spice story.
- The mobile header opens one compact native dialog. Focus goes to the
  destination for home section links on the same page and from the catalog.
  Dismissal restores focus, and leaving the mobile breakpoint releases the
  dialog and its scroll lock.
- The catalog uses compact headings, one category navigation per breakpoint,
  and readable prices alongside dish names. Original photographs, menu data,
  delivery/contact links, three locale resources, and print components are retained.
- Browser evidence on the local candidate at `http://127.0.0.1:3000`.
  No page-level horizontal overflow on the home, catalog and print routes
  at 320, 390, 768 and 1440 px. At 320 × 568 the homepage menu action ends
  at y=367. At 320 × 360 the dialog's 385 px of content scrolls within 360 px
  and Tab stays inside. At 390 px, pointer opening plays one animation and
  keyboard opening plays none. Reduced motion suppresses the panel animation.
  The Contact link focuses its section at y=64 from both home and catalog.
  Verified search, empty state, Escape, the mobile Soups category and locale
  selection from EN to ID to PL with PL retained after reload.
- Node 26.13.1. Eight catalog and locale tests passed. ESLint, TypeScript
  and the local Next.js webpack production build passed. The Yarn build
  launcher was blocked by the npm registry sandbox policy. Direct invocation
  of the installed Next.js CLI with the configured Node ran the same webpack
  build successfully without fetching dependencies.
- Playwright touch emulation opened the mobile panel and tapped through to
  the catalog at 390 px. Three keyboard open/dismiss cycles settled with
  `aria-expanded=false`. Expanding from 390 to 1440 px closed the native
  dialog and released the page scroll lock. At 1440 px the Soups link reached
  its category below both sticky bars. Print media exposed four sheet elements
  with page breaks on the first three. Physical printing and PDF pagination
  across all locales remain outside these checks.

### Header contrast and scroll refinement

On the same local candidate, the header and hero previously shared the
same computed background. The header now uses muted forest green and the
hero uses a softer paper background, toned-down terracotta and slightly
reduced photo saturation. Past 80 px of scroll the header changes from a
64 px full-width bar to a 56 px floating bar with a 20 px corner radius.
Its outer 64 px footprint keeps the catalog toolbar offset stable. The
state uses an intersection observer. Reduced motion removes the 220 ms
style transition.

Playwright confirmed the initial and compact states and return to the
initial state at 320, 390 and 1440 px, with no page overflow. At 320 px
reduced motion reported a zero-second transition. At 390 px the compact
header's mobile dialog still opened and closed with Escape. At 768 px
on the catalog the compact header ended at y=60 and the search toolbar
started at y=64. ESLint passed.

### Landing scroll refinement

Each section after the hero now reveals its content once, in normal
document order, using only opacity and translation. Removed the
frame-driven parallax and the sticky header's animated geometry.
The header still switches to its compact shape at the same threshold.
Native smooth scrolling remains active for section links and respects
reduced motion. Content remains present without JavaScript.

On the local working tree, Playwright recorded the reveal order as
History, Specialities, Rempah, Menu discovery and Visit at 1440 × 900.
At 390 × 844 the Visit anchor scrolled to its 64 px header offset, and
reduced motion used instant scrolling with zero active content animations.
In one scripted 1.8 s desktop scroll per version, Chromium reported 39
layout passes before the changes and 11 after. This is a local comparison,
not an estimate for other devices. ESLint, TypeScript and the eight
catalog tests passed.

### Focus and motion audit follow-up

- The menu search now draws a rounded focus outline around the field. Shared keyboard focus uses terracotta on light surfaces and gold on dark surfaces.
- The mobile dialog follows visual order and wraps keyboard focus in both directions. Escape restores focus to the trigger.
- The homepage menu links reveal individually. The contact section reveals the address, directions, practical information, and service links in separate groups.
- Verified on the local working tree using Playwright Chromium at 1440 and 390 CSS pixels. Verified slash and pointer search focus, dialog keyboard order and Escape, staged reveals, and reduced motion. Lint and typecheck passed.

### Second desktop and mobile audit

Reviewed the local working tree in Playwright Chromium at 320, 390, 768, 1440, and 1680 CSS pixels across the homepage, menu, and printable menu. No horizontal document overflow was measured. English language switching, menu anchors, and print media controls were exercised.

- The header uses a 260 ms ease-out clip transition. At 1680 px, about 86% of the shape change completed within the first 110 ms. The trigger is a binary threshold and the content stays fixed during the change. Use a longer, balanced transition across both directions and verify interruption and reduced motion.
- The ritual chapter mounts its landscape, botanical edge decorations, eyebrow, and closing caption without an entry transition. Only two composite text wrappers and the illustration enter. On a mobile viewport the illustration starts about 860 px into a roughly 1200 px chapter. Stage the backdrop and smaller text groups, and recompose the illustration in the mobile reading order.
- Homepage reveal coverage varies by viewport. The hook skips initially visible elements, so the history can have zero pending groups at tablet width. Check every chapter individually at viewport entry and preserve visibility for reduced motion, initial content, and keyboard focus.
- At narrow menu widths the sticky controls are 132 px tall beneath the 64 px header. At 320 px the search has about 162 px for input and the print action is icon-only. The category strip spans 712 px inside a 350 px viewport at 390 px. Reduce the sticky footprint and clarify category scrolling and print affordances.
- During the mobile category jump to soups, the active chip temporarily indicated the previous category, then settled correctly. Keep the requested destination selected during the transition.
- Treat the ritual section as the visual priority. Balance the English heading, reduce the visual weight of the rings and repeated illustration details, and keep the landscape subordinate to the text.

### Hero and second audit implementation

- Reworked the first screen around the existing food portrait and Sumatran landscape, with a warmer accent, a readable dark scrim, and direct access to the menu. The primary action is visible immediately on first load, including at 320 × 568.
- Retimed the scroll header to 480 ms with a balanced easing curve. The browser showed intermediate shapes in both scroll directions and zero transition duration with reduced motion.
- Rebuilt the ritual chapter into seven independent reveals, including the landscape, headings, paragraphs, and art. On mobile the illustration sits between the two text passages.
- Shortened the mobile sticky menu toolbar from 132 px to 112 px at 390 px, added a visible print label in each locale, and kept the selected category active during a tested smooth jump.
- Verified on the local working tree with Playwright Chromium at widths from 320 to 1680 CSS pixels. Verified hero CTA routing, header transition in both directions, seven ritual reveals, reduced motion, mobile menu focus, and category selection. Lint, typecheck, and all eight project tests passed.

### Mobile navigation finish

- Aligned the compact mobile header controls with symmetric padding and added a restrained gold rule and diamond. The menu panel shares the header inset and uses a dark title row and a separate contact and language row.
- The dialog animates in for both pointer and keyboard activation and animates out on Escape or the close button. Navigation links keep their native navigation timing. Reduced motion opens and closes immediately.
- Playwright Chromium verified 320 and 390 CSS pixel widths, equal 8 px panel insets, no horizontal overflow, a 340 ms entrance, a 210 ms exit, focus wrapping and restoration, an in-page link, and zero active animation with reduced motion. Lint and typecheck passed.

### End-to-end visual and navigation audit

Audited the live local candidate in Playwright Chromium with a wide desktop viewport and a 390 px mobile viewport. Reviewed the homepage, menu, and printable menu, including direct category URLs, cross-route category links, Back, search and an empty result, mobile dialog entry and Escape, contact link destinations, and all three locales. No application changes were made for this audit.

- The desktop ornament spans the viewport independently of the centered navigation. Its end marks are near x55 and x1717 at 1779 px, while the content is constrained to x314–1466. Clip-path can hide the existing ornament on the floating desktop header. Replace the lower line with a restrained perimeter frame that follows the header geometry, and keep the open mobile panel in the same visual family.
- Preserve the standalone menu: it contains searchable categories, allergens, and printing. Distinguish the homepage menu preview, the catalog route, and the catalog's category navigation. The homepage currently has one catalog CTA plus seven category links, and the 390 px preview occupies about 888 px.
- A homepage category link lands on the correct heading and selected category, and direct entry works. On client-side navigation focus was on the body. Mobile Back after opening Drinks moved the source link from y360 to y-571. Restore source position and focus after return, and focus the destination heading on entry.
- An empty search still shows all seven category links. Selecting a category clears the query. Make the reset explicit and distinguish matching categories from catalog navigation.
- The hero uses a 373 × 500 source photograph at a desktop display area of about 430 × 538 CSS px. The hero and featured dishes repeat the same photograph. A sharper authorized source and more distinct preview imagery would improve the first impression. At 390 px the featured chapter occupies about 1355 px and the contact chapter about 1068 px. Prioritize directions, phone, and verified opening hours before social and delivery services.
- At an A4-sized CSS viewport under print media, the controls are hidden as intended. A decorative image extends 24 CSS px beyond the viewport in each print section. Actual PDF clipping and pagination were not tested. Contact link destinations were inspected without launching external services.

### End-to-end audit follow-up

- Replaced the lower ornament with a centered perimeter frame inside both header shapes. Distinguished site navigation from the food menu in all three locales and shortened the homepage preview to three category shortcuts.
- Category links focus their destination heading. Browser Back restores the source link and its viewport position. The category index is hidden during search, where a clear-search action restores the full catalog.
- Reduced the mobile preview, featured photo, and contact spacing. Retained the existing hero photograph at up to its native CSS width. A higher-resolution source and confirmed opening hours remain content dependencies.
- Moved the print decoration inside the sheet. Playwright Chromium generated four A4 pages and measured no horizontal print overflow.

## Final OpenSpec verification & polish — 2026-12-27

Candidate: local working tree on branch `feat/1.0.0/restaurant-redesign`, base `2747c4e35d9f41fcdf8f7e4c036ab972cdb2eea8`, version `1.0.0-beta.2`. Not committed, archived, pushed, or deployed. Note: the owner removed the untracked/tracked `szablon/` reference directory externally from the working tree during verification; it was not restored by this pass.

### Summary of final changes

- Fixed the `Decoration` divider height bug (`h-auto` overriding explicit `h-*` classes in Tailwind v4) and added explicit `naturalDimensions` + position guards in `components/home/decoration.tsx`.
- Created 5 custom locally authored Sumatran/Padang/Minangkabau SVGs in `public/design/decorations/`: `padang-songket-border.svg`, `rumah-gadang-silhouette.svg`, `sumatra-stamp.svg`, `ukiran-corner.svg`, and `cobek-rempah.svg`. Updated `public/ASSET_SOURCES.md`.
- Added genuine self-hosted **EB Garamond Italic** variable font (`public/fonts/eb-garamond-italic.ttf`, Google Fonts `ofl/ebgaramond`, SIL OFL 1.1) and wired both normal and italic faces in `app/layout.tsx`.
- Redesigned desktop header (`site-header.tsx`, `site-header-shell.tsx`, `desktop-nav.tsx`): pure section anchors (`Historia`, `Smaki`, `Rempah`, `Kontakt`) separated from a distinct `Karta dań ↗` CTA (`/menu`) or active indicator pill on `/menu`, smooth emerald-glass capsule morph on scroll with reading-progress bar, and no overflow across `PL`/`EN`/`ID` at `768 px`.
- Replaced native `<select>` with a bespoke segmented `PL | EN | ID` pill `LanguageSwitcher` (`tone="dark"` in desktop header, `tone="light"` in `MobileNav` and `/menu/druk`).
- Fixed mobile header top border (flat bar at `y=0`, gold capsule border appears smoothly on scroll) and eliminated the mobile scroll-to-top white flash by setting `bg-[#0c241b] print:bg-white` on `<html>`/`<body>` and replacing nested `drop-shadow` + `clip-path` with a single transitioning background layer.
- Restored GPU-composited parallax (`features/motion/parallax-controller.ts`, `components/motion/parallax.tsx`) and smoothed scroll reveals (`rootMargin: "0px 0px 48px 0px"`).
- Upgraded homepage interactivity & soul: `HeroShowcase` (3 distinct photos: `set_1.jpg`, `og-image-goreng.jpeg`, `panko_soup.jpeg` — zero duplicates with `FeaturedDishSection`), `StorySection` (Padang island medallion + 3 cultural pillars), `RempahWheel` (5 interactive Sumatran spices with rotating compass), all 7 categories in `MenuCallout` with item counts, `CopyAddressButton` in `VisitSection`, and subtle `nurbyte.dev` credit (`Projekt i realizacja: nurbyte.dev`) in `SiteFooter`.
- Deduplicated `/menu` (single `Wersja do druku` button in toolbar, localized heading `Wybierz swój smak Indonezji.`), added dietary quick filters (`Wszystkie`, `Wegańskie **`, `Bez glutenu *`) accessible on desktop and mobile, and hid empty item lists for extras-only matches (e.g. `tempura` under Vegan filter).
- Synchronized 313 keys across `pl.json`, `en.json`, and `id.json` and updated `scripts/verify-localization.mjs` phrases to match the approved hero copy.

### Automated & live verification results

| Check | Result | Evidence |
| --- | --- | --- |
| Unit & data tests | PASS (7 passed, 1 skipped) | `node --test tests/*.test.mjs` — template parity test skipped after external removal of `szablon/` (8/8 passed prior to removal). `app/globals.css` unchanged (`@import "tailwindcss";`). |
| ESLint & TypeScript | PASS | `npx eslint .` and `npx next typegen && npx tsc --noEmit` — 0 errors. |
| Production build | PASS | `npx next build --webpack` — clean output; client JS `23` chunks (`993.3 KB` raw / `310.7 KB` gzip). |
| SSR i18n HTTP checks | PASS (15/15) | `node scripts/verify-localization.mjs` on Node `26.13.1` (`PL`/`EN`/`ID`/`DE` fallback + `ws-language` cookie override across `/`, `/menu`, `/menu/druk`). |
| Raw no-JS HTML / SEO / JSON-LD | PASS | `Restaurant` JSON-LD valid (no `openingHours`, phone `+48 699 797 030`), canonicals, OG image, description, `https://nurbyte.dev`, Timur `40 zł` / `46 zł`, Kacang warning, 4 print sheets, `robots.txt` & `sitemap.xml` (3 URLs). |
| Playwright CWV (desktop `1440×900`) | PASS | LCP `120 ms` (≤ 2.5 s), CLS `0.0067` (≤ 0.1, down from `0.1059` after SVG `naturalDimensions` fix), interaction latency `19.8 ms` (≤ 200 ms), 0 console errors/warnings, 0 broken images. |
| Responsive & 200% zoom | PASS | `320×568` (`/menu`), `390×844` (`/` + mobile scroll-flash test), `768×1024` (`/` across PL/EN/ID, `768 === 768`), `720×450` (200% zoom), `1440×900` — 0 horizontal overflow. |
| Keyboard, WAI-ARIA & reduced motion | PASS | `HeroShowcase` and `RempahWheel` roving `tabIndex` + Arrow/`Home`/`End` focus transfer verified; `#kontakt` anchor offset `74 px`; mid-session `prefers-reduced-motion: reduce` clears parallax transforms, shows `0` hidden reveals, sets `0s` header transition. |
| Search, filters & print A4 | PASS | Diacritic search (`baklazan` → `Bakłażan rendang`), empty state + reset, mobile dietary filters, `tempura` single `<ul>` under Vegan filter, and `@media print` 4 sheets with 0 overflow across `PL`/`EN`/`ID`. |
| Independent code review | PASS WITH MINOR NOTES | Read-only `pro` subagent reviewed diff vs `2747c4e3`: 0 blockers, no security/XSS/architecture violations. Actionable minor findings (CLS dimensions, WCAG AA `#963d27` contrast, mobile dietary filters, `scroll-pt`/`scroll-mt`, WAI-ARIA Tabs focus/roving `tabIndex`, `tempura` empty `<ul>`, `#rytual` allowlist, `768 px` header overflow) resolved and re-verified. |

### Remaining pre-release gates (human / owner decisions)

- Version bumped to `1.0.0` in `package.json` on `2026-12-27` per owner decision to ship `v1.0.0` now and apply deferred content updates later.
- Deferred content items (official opening hours, new dish/interior photography, refreshed menu & Kacang allergen confirmation, and external brand mark review) are recorded outside OpenSpec in root `checkpoint.md`.
- OpenSpec `build-warung-sumatra-v2` synced to `openspec/specs/` and archived to `openspec/changes/archive/2026-12-27-build-warung-sumatra-v2/`.
- Commit, promotion/push to `origin/master`, and production deployment await final user approval.
