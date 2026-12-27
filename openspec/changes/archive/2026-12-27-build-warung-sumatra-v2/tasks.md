# Tasks

## 1. Decyzje i podstawa projektu

- [x] 1.1 Skonfigurować Tailwind CSS 4 z jedynym technicznym `app/globals.css` zawierającym tylko `@import "tailwindcss"`; sprawdzić w drzewie i buildzie brak ręcznych reguł CSS, SCSS, CSS Modules i arkuszy komponentowych.
- [x] 1.2 Sporządzić mapę pochodzenia danych i zasobów: `szablon/` ma pierwszeństwo, a brakujące pola, zdjęcia dań, logo i linki pochodzą wyłącznie z `michalskirobert/warung-sumatra`. Rozstrzygnąć sprzeczne godziny i alergen `15` przy Kacang przed publikacją tych informacji; test porównania danych potwierdza zgodność i wstrzymanie niepotwierdzonych danych.
- [x] 1.3 Ustalić kanoniczną domenę (`https://warung-sumatra.pl`), środowisko preview i zakres języków (PL/EN/ID z `Accept-Language` i ciasteczkiem `ws-language`); potwierdzony działający przełącznik bez atrap.
- [x] 1.4 Utworzyć aplikację Next.js App Router/TypeScript na aktualnej stabilnej wersji kompatybilnej z Node 26 LTS, z Tailwind CSS 4 i lokalnym lockfile; sprawdzić `typecheck`, `lint` i build produkcyjny bez błędów.
- [x] 1.5 Ustawić wersję aplikacji (`1.0.0-beta.2`, następca `1.0.0-beta.1`) w źródłach wersji i opisać stan wydania; etap `1.0.0-rc.1` i stabilne `1.0.0` pozostają osobnymi kandydatami wydania po zamknięciu zakresu i potwierdzeniu treści.

## 2. Zasoby i wspólny model danych

- [x] 2.1 Przenieść dane 7 kategorii/52 pozycji, dodatków i alergenów do typowanego źródła aplikacji według pierwszeństwa `szablon/` i starego repozytorium dla braków; test porównuje liczbę i kluczowe ceny/opisy z konkretnymi plikami źródłowymi, wykrywa brak ceny tam, gdzie jest wymagana, oraz nieznane oznaczenia alergenów.
- [x] 2.2 Dołączyć oryginalne logo, zdjęcia dań, lokalne fonty (w tym EB Garamond Italic) oraz autorskie dekoracje SVG Sumatry/Padang/Minangkabau; zachować pochodzenie w `public/ASSET_SOURCES.md`, bez importowania `szablon/` w runtime i bez uszkodzonych odwołań.
- [x] 2.3 Wdrożyć współdzielone tokeny palety/typografii i lokalne EB Garamond (normal + italic) / Inter w dozwolonym wariancie stylowania; sprawdzić brak CDN runtime, CSS Modules i komponentowych arkuszy.

## 3. Strona główna i nawigacja

- [x] 3.1 Zbudować `/` z sześcioma rozdziałami o naturalnej wysokości (zatwierdzony redesign), oryginalnymi fotografiami potraw (bez duplikatów między Hero a Specjalnościami) i autorskimi dekoracjami; sprawdzić pełną treść na 320, 390, 768 i 1440 px bez poziomego overflow.
- [x] 3.2 Zbudować nawigację desktop (z wyraźnym oddzieleniem sekcji strony od przycisku `Karta dań ↗`) oraz mobilny nagłówek i overlay (`MobileNav`) z fokusem, Escape, blokadą tła i odtwarzaniem fokusu; przejść myszą, dotykiem i klawiaturą przez `/`, `/menu` i `/#kontakt`, sprawdzić skip link i safe area.
- [x] 3.3 Dodać telefon, mapę, media społecznościowe, dostawy i subtelny kredyt `nurbyte.dev` z nazwami oraz właściwymi URL (`rel="noreferrer"`); potwierdzić cele, a niepotwierdzone godziny pozostawić ukryte w UI.
- [x] 3.4 Dodać route-specific metadata, canonical, Open Graph, sitemap, robots oraz zgodne ze stanem danych JSON-LD (`Restaurant`); sprawdzić HTML bez JS, bez niepotwierdzonych godzin i fikcyjnych usług.

## 4. Menu ekranowe i druk

- [x] 4.1 Zbudować `/menu` z siedmioma kategoriami, cenami, dodatkami, filtrami dietetycznymi (`Wszystkie` / `Wegańskie **` / `Bez glutenu *`) i legendą alergenów; porównać 52 pozycje z modelem, sprawdzić widoki 320–1440 px oraz brak ucięć i poziomego overflow.
- [x] 4.2 Dodać wyszukiwanie nazw/opisów z normalizacją polskich znaków, stanem pustym i czyszczeniem oraz skrót `/` i `Escape`; test interakcji obejmuje trafienie, brak trafienia, usunięcie zapytania i obsługę klawiaturą.
- [x] 4.3 Dodać linki do kategorii i aktualny stan nawigacji podczas przewijania; kliknięcie każdej kategorii prowadzi do widocznego nagłówka (indeks kategorii jest celowo ukrywany podczas wyszukiwania/filtrowania z jawnym przyciskiem czyszczenia).
- [x] 4.4 Zbudować `/menu/druk` z tych samych danych i pojedynczym linkiem druku w toolbarze `/menu`; sprawdzić 4 arkusze A4 w `@media print` dla PL/EN/ID, ceny/alergeny, brak uciętych pozycji, zbędnej nawigacji i działanie bez JS.

## 5. Ruch, dostępność i wydajność

- [x] 5.1 Dodać progresywne animacje rozdziałów i lekką paralaksę GPU bez blokowania scrolla; test w przeglądarce sprawdza naturalne przewijanie, brak przycinania treści oraz dostępność podstawowej strony bez JS.
- [x] 5.2 Obsłużyć `prefers-reduced-motion`, także zmianę preferencji w trakcie sesji; test przeglądarkowy sprawdza wyłączenie paralaksy i przejść oraz pełną widoczność treści.
- [x] 5.3 Przeprowadzić audyt klawiatury (w tym WAI-ARIA Tabs roving `tabIndex`, strzałki, `Home`/`End`), fokusów, kontrastu WCAG AA i powiększenia 200% (`720×450`) dla `/`, `/menu`, `/menu/druk`; naprawić wykryte uwagi (kontrast `#963d27`, offsety `scroll-pt`/`scroll-mt`, filtry na mobile, pusty `<ul>` w tempurze wege).
- [x] 5.4 Zoptymalizować obrazy przez `next/image`, dokładne proporcje dekoracji SVG i granice client components; pomiar na produkcyjnym buildzie: LCP `120 ms`, CLS `0.0067`, latencja interakcji `19.8 ms`, JS klienta `23` chunki (`993.3 KB` raw / `310.7 KB` gzip).

## 5a. Korekty po przeglądzie użytkownika

- [x] 5a.1 Rozdzielić komponenty do osobnych plików i wydzielić logikę do hooków/modułów feature; zweryfikować typy, lint i działanie menu oraz druku.
- [x] 5a.2 Utrzymać sticky header (czysty pasek na górze bez ramki, płynna kapsuła przy scrollu, brak białego mignięcia na mobile) i indeks menu bez zasłaniania treści; sprawdzić kotwice (`74 px` desktop) i zachowanie na mobile.
- [x] 5a.3 Zapewnić widoczne fade-up, stagger i płynną paralaksę GPU bez wymuszania zmian layoutu w pętli scrolla; zmierzyć działanie na produkcyjnym buildzie oraz reduced motion.
- [x] 5a.4 Dodać next-i18next App Router, komplet zasobów pl/en/id dla strony, menu, druku, SEO oraz a11y; wybór domyślny zgodny z Accept-Language, ręczna zmiana zachowana; przetestować fallback i wszystkie trasy, także bez JS.
  - [x] 5a.4a Zasoby PL/EN/ID (313 kluczy w każdej wersji), lokalizacja wspólnego katalogu, metadanych i etykiet dostępności; zgodność kluczy i danych potwierdzona testami.
  - [x] 5a.4b SSR: Accept-Language PL/EN/ID, fallback PL i pierwszeństwo jawnej preferencji cookie na `/`, `/menu` oraz `/menu/druk`; 15/15 testów HTTP (`scripts/verify-localization.mjs`).
  - [x] 5a.4c Ręczne przełączenie języka (segmentowany `PL | EN | ID`), aktualizacja atrybutu `lang` po nawigacji klienckiej, wizualna kontrola trzech wersji i `@media print` A4 w rzeczywistej przeglądarce.
- [x] 5a.5 Usunąć ostrzeżenia proporcji obrazów oraz zweryfikować konsolę przeglądarki (0 błędów, 0 ostrzeżeń).

## 6. Kontrola całego kandydata

- [x] 6.1 Sprawdzić `typecheck`, `lint`, build, testy danych/i18n oraz SSR HTTP na dokładnym stanie drzewa; zapisać komendy i wyniki w `implementation-report.md`.
- [x] 6.2 Przeprowadzić w żywej przeglądarce pełny przepływ strony, menu, wyszukiwarki, filtrów, linków, reduced motion, bez JS i druku A4 na tym samym kandydacie; zapisać wyniki PASS/uwagi w `implementation-report.md`.
- [x] 6.3 Niezależny reviewer (`pro`) sprawdza dokładny diff względem bazy `2747c4e3`, wspólny layout, globalne style, dane, bezpieczeństwo i integracje/linki; poprawki wdrożone i dotknięte testy ponownie zaliczone.

## Workflow follow-up

- Po potwierdzeniu użytkownika zsynchronizować i zarchiwizować OpenSpec (`build-warung-sumatra-v2`).
- Przed stabilnym wydaniem `1.0.0` potwierdzić godziny otwarcia oraz oznaczenia alergenów sosu Kacang.
- Push, merge, wdrożenie i publikacja domeny wymagają osobnej zgody użytkownika dla konkretnego kandydata.

## Implementation status (2026-12-27)

See [implementation-report.md](implementation-report.md) for the complete verification log. All implementation and verification tasks are complete on `feat/1.0.0/restaurant-redesign` (`1.0.0-beta.2`, base `2747c4e3`). OpenSpec archiving, commit, push, and production release await explicit user approval.

## Visual redesign follow-up

- [x] Approve the new visual direction and local task branch base. The owner asked to proceed with analysis and fixes on the previously proposed scope.
- [x] Rebuild the homepage and screen menu in the approved visual direction using existing local assets and localized content.
- [x] Verify mobile navigation, section focus, Escape, scrolling, locale selection, category navigation and search on the local candidate in Playwright. Check 320, 390, 768 and 1440 px, keyboard interaction, reduced motion and page overflow.
- [x] Run catalog tests, lint, typecheck and production build. Check the existing print route and record exact candidate evidence in the implementation report.
