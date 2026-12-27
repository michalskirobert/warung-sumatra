# Checkpoint — Post-`v1.0.0` Content Updates

## Release Baseline

- **Version:** `1.0.0`
- **Branch:** `feat/1.0.0/restaurant-redesign` (base `2747c4e35d9f41fcdf8f7e4c036ab972cdb2eea8` on `origin/master`)
- **OpenSpec:** `build-warung-sumatra-v2` synced to `openspec/specs/` and archived to `openspec/changes/archive/2026-12-27-build-warung-sumatra-v2/` on `2026-12-27`
- **Verified checks:** `7/7` unit tests (1 skipped after external `szablon/` removal), `eslint`, `tsc --noEmit`, `next build --webpack`, `15/15` SSR i18n checks, Playwright CWV (`LCP 120 ms`, `CLS 0.0067`), responsive (`320`–`1440 px`, 200% zoom), WAI-ARIA, `prefers-reduced-motion`, and `@media print` A4 across `PL`/`EN`/`ID`

## Deferred Updates (To Apply When Materials Arrive)

### 1. Official Opening Hours
- Source is currently withheld because legacy files conflicted (`10–22` daily vs `12–22` Mon–Sat / `12–20` Sun).
- When confirmed by the restaurant:
  1. Add structured hours to `features/menu/data/menu.json` (`hours`).
  2. Add localized labels to `features/i18n/messages/{pl,en,id}.json` (replacing `visit.hoursPending`).
  3. Render confirmed hours in `components/home/visit-section.tsx`.
  4. Add `openingHoursSpecification` to JSON-LD in `app/page.tsx`.
  5. Update the `source.hours` assertion in `tests/catalog.test.mjs`.

### 2. New Photography (Dishes & Restaurant Interior)
- Replace/upgrade restaurant images under `public/foods/`, `public/hero/`, and `public/restaurant/` when the new shoot arrives.
- Files to update as needed:
  - `features/home/use-hero-showcase.ts` (3 Hero slides — keep distinct from Featured Dishes with zero photo duplication).
  - `components/home/featured-dish-section.tsx` (3 signature dish cards).
  - `components/home/story-section.tsx` (`public/restaurant/cooking.jpg`).
  - `public/og-image-goreng.jpeg` (Open Graph preview image).
- Update `public/ASSET_SOURCES.md` and verify `next/image` `sizes`, aspect ratios, zero broken images, and `CLS <= 0.1`.

### 3. Refreshed Menu, Prices & Kacang Allergens
- Currently retains the 7 categories / 52 base items + `Timur` (`40 zł` shared extra on Bakmie/Nasi Goreng; `Dorada timur` `46 zł`).
- Unconfirmed allergen code `15` for `Kacang` sauce remains withheld with a confirmation note.
- When the refreshed menu source arrives:
  1. Update `features/menu/data/menu.json` (items, prices, `Timur` wording/placement, confirmed `Kacang` allergen codes).
  2. Synchronize all 3 locale files (`features/i18n/messages/pl.json`, `en.json`, `id.json`) keeping identical sorted keys and `*`/`**` dietary markers.
  3. Update `tests/catalog.test.mjs` and `tests/i18n.test.mjs` if category or item counts change.
  4. Verify `/menu` search, dietary filters (`Wszystkie` / `Wegańskie **` / `Bez glutenu *`), and `/menu/druk` A4 pagination across `PL`/`EN`/`ID` (expand sheet count cleanly rather than clipping rows if items grow).

### 4. External Brand Marks Check
- Confirm commercial usage guidelines for external social and delivery icons in `public/design/brand/` (`WhatsApp`, `Instagram`, `Facebook`, `Uber Eats`, `Pyszne.pl`).

## Release Verification After Updates
Run:
- `node --test tests/*.test.mjs`
- `npx eslint . && npx next typegen && npx tsc --noEmit && npx next build --webpack`
- `node scripts/verify-localization.mjs`
- Live Playwright check across `/`, `/menu`, `/menu/druk` (`320`, `390`, `768`, `1440 px`, `PL`/`EN`/`ID`, `@media print`)
