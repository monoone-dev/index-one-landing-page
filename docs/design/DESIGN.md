# IndexOne — projekt strony (stan na 2026-12-30)

Jak wygląda i jak jest zbudowana strona index-one.io (Nuxt 4 + Nuxt UI 4 + Tailwind 4 + SCSS). Gdy ten
dokument i kod się różnią, rację ma kod.

| Co | Plik |
| --- | --- |
| Tokeny jasny/ciemny, most do Nuxt UI | `app/assets/scss/_themes.scss` |
| Klasy bazowe (`.wrap`, `.section`, `.section-head`, `.island`, `.home-*`, `.reveal`) | `app/assets/scss/_base.scss` |
| Breakpointy i mixiny | `app/assets/scss/_mixins.scss` |
| Proza dokumentacji (`.doc-prose`) | `app/assets/scss/_docs.scss` |
| Treść we wszystkich językach | `i18n/content/{en,pl,es,it,fr,pt,de,zh,ja}.ts` (typy w `types.ts`) |
| Dane, których się nie tłumaczy | `app/data/site.ts`, `app/data/shared.ts`, `app/data/billing-catalog.v1.json` |

## Zrzuty referencyjne

Wszystkie z 2026-12-30, z `npm run generate`, po angielsku, motyw jasny, `prefers-reduced-motion`.

| Strona | 1440 px | 390 px |
| --- | --- | --- |
| `/` | [`home-desktop.png`](references/home-desktop.png) | [`home-mobile.png`](references/home-mobile.png) |
| `/privacy/` | [`privacy-desktop.png`](references/privacy-desktop.png) | [`privacy-mobile.png`](references/privacy-mobile.png) |
| `/pricing/` | [`pricing-desktop.png`](references/pricing-desktop.png) | [`pricing-mobile.png`](references/pricing-mobile.png) |

## Kierunek: „Notatki, które możesz przewinąć”

Czysta strona (biała albo prawie czarna), duży wyśrodkowany nagłówek, dużo powietrza i prawdziwa aplikacja
w ruchu. Charakter dają trzy rzeczy i nic poza nimi:

1. **Malowany brzeg** (`--shore`, `public/assets/home/shore*.webp`) — oryginalny obraz, wersja dzienna i
   nocna. Leży tylko pod obrazami aplikacji i raz na dole strony. Nigdy pod tekstem.
2. **Niebieska linijka nagrania z żółtą igłą** (`--ocean`, `--playhead`). Żółty jest zarezerwowany dla igły.
3. **Nagranie aplikacji** zamiast ilustracji.

| Token | Do czego |
| --- | --- |
| `--page` | tło strony, nagłówka i stopki |
| `--soft` | płaski panel (`.island`): bez ramki i bez cienia |
| `--rule` | cienkie linie między wierszami |
| `--wash` | zaznaczony wiersz, wyróżniony plan |
| `--accent`, `--accent-text` | przyciski i linki |

Typografia: systemowe SF, `h1` podstron `clamp(38px, 5.6vw, 80px)`, `h2` do ok. 60 px, waga 640, tekst 16–20 px.
Nad nagłówkami nie ma etykiet. Listy faktów to wiersze z linią, nie siatki kart z ikonami.

## Wzorce stron

- **Strona główna** (`app/components/home/`): `HomeHero` + `HomeFilm` (nagranie z czterema krokami),
  `HomeReceipts` (wybór zdania przesuwa igłę; czwarte zdanie nie ma źródła i mówi to wprost), `HomeIvy`,
  `HomePrivacy`, `HomePricing`, `CtaSection`.
- **Funkcje**: trzy duże `FeatureRow`, potem `FeatureShowcase` (pięć funkcji, jeden zmieniany obraz), na końcu
  import i eksport jako tekst.
- **Prywatność**: pytanie „Co opuszcza Twojego Maca?” i od razu tabela dostawców; szczegóły niżej.
- **Cennik**: Free jako szeroki wiersz, pod nim dwa plany chmurowe, potem porównanie i FAQ.
- **Dokumentacja**: `/docs/` zaczyna się od pierwszego nagrania, dalej trzy popularne strony i pełny spis.
- **Bot spotkań**: najpierw co zrobić, żeby nie być nagrywanym.
- **Stopka**: cztery kolumny (produkt, materiały, prawne, kontakt), na telefonie dwie.

## Ruch

- Każda ruchoma demonstracja ma przycisk pauzy (`HomeMotionButton`). `useDemoClock` uruchamia ją raz, gdy
  jest widoczna, i zatrzymuje poza ekranem. Kliknięcie zdania przejmuje sterowanie.
- Przy `prefers-reduced-motion` nic nie rusza samo: film się nie ładuje, a demonstracje pokazują stan końcowy.
- Bez JavaScriptu strona główna pokazuje całą treść i nieruchomy kadr filmu, a `FeatureShowcase` wszystkie opisy.

## Film w hero

26 s, 1920 × 1200, 30 kl./s, H.264 bez dźwięku, ok. 3 MB na motyw; pobierany jest tylko jeden. Prawdziwy
interfejs 3.42 z przykładowymi danymi, nagrany klatka po klatce. Po podmianie filmu trzeba poprawić `filmSteps`
w `app/data/shared.ts` i kadry na telefon (`--look` w `HomeFilm.vue`). Na telefonie kadr 4:5 przesuwa się do
części ekranu, o której mowa.

## Zasady anty-slop (od 2026-12-04)

Pierwsze wrażenie powstaje w ok. 50 ms; szablonowe „AI-owe” wzorce od razu obniżają wiarygodność.
Te same zasady są w `AGENTS.md` i w skillu `site-content` (lista kontrolna). Obowiązują każdą stronę
i każdy język.

1. **Kolor i powierzchnie.** Żadnego gradientowego tekstu (`background-clip: text`), szczególnie
   fioletowo-niebieskiego; żadnych rozmytych radialnych plam (`radial-gradient` + `filter: blur()`),
   neonowych cieni-poświat ani dekoracyjnych pasków przy lewej krawędzi. Płaskie, kontrastowe
   powierzchnie (`--page`, `--soft`), linia 1 px `--rule`, kolory tylko z tokenów.
   Wyjątki: malowany brzeg (`--shore`) pod obrazami aplikacji i na dole strony oraz oficjalne znaki
   IndexOne i Ivy.
2. **Kompozycja.** Nie „pigułka + wyśrodkowany nagłówek + trzy równe karty z kolorowymi ikonami”.
   Bez ramek w ramkach, bez eyebrow czy pigułki nad każdym nagłówkiem, bez dekoracyjnych
   `01 / 02 / 03`. Zmienny rytm: sceny produktu na całą szerokość, układy redakcyjne, tabele;
   grupowanie odstępem zamiast obwódki. W jednej strefie ekranu jedna akcja główna i najwyżej trzy
   poboczne; plakietka tylko dla prawdziwego statusu („Optional”).
3. **Prawdziwy produkt.** Zrzuty, nagrania i sekwencje klatek z aplikacji (z harnessu zrzutów,
   nigdy z prawdziwej biblioteki), sprawdzone liczby i specyfikacje. Bez zdjęć stockowych,
   ilustracji-wypełniaczy, surowych emoji jako ikon, zmyślonych metryk, fałszywych opinii i
   wykresów bez danych. Ikony z jednej rodziny (Lucide, `i-lucide-*`) o tej samej grubości kreski.
4. **Typografia, ruch, stany.** Skala typografii i odstępów z „Kierunku” i z tokenów, bez „magicznych”
   wartości i bez jednego wyróżnionego słowa w gradiencie lub kursywie. Ruch tylko celowy: jedna
   zaplanowana sekwencja albo przejście stanu, zawsze z
   `prefers-reduced-motion: reduce` jako statycznym stosem. Każdy widok z danymi ma cztery stany:
   pusty, ładowanie, błąd, przepełnienie (długie niemieckie i polskie słowa), plus `focus-visible`,
   `active`, `disabled`; nic dostępnego tylko na hover.
5. **Tekst.** Zakazane słowa-wytrychy i ich odpowiedniki w tłumaczeniach: „all-in-one”, „elevate”,
   „supercharge”, „seamless”, „robust”, „delve”, „cutting-edge”, „state-of-the-art”,
   „game-changing”, „unlock”, „harness”, „empower”, „streamline”; bez wstępów typu „In today's
   fast-paced world…”, „Look no further”, kontrastów „It's not just X, it's Y” i udawanych
   powitań. Konkretne, sprawdzalne twierdzenia o tym, co robi IndexOne; test czytania na głos i test
   zamiany (jeśli konkurent może przejąć nagłówek bez zmian, napisz go od nowa).
6. **Referencje i audyt.** Każdą nową stronę zaczyna się od 2–3 realnych referencji (zrzuty w
   `docs/design/references/`, nazwane wzorce z tego dokumentu), nie od przymiotników „nowoczesny i
   czysty”. Audyt anty-slop dwa razy: przed kodem (brief) i przed oddaniem (zrzuty w jasnym i ciemnym
   motywie, 375 px i desktop).

## Zasady treści (z `AGENTS.md`, `CLAUDE.md` = `@AGENTS.md`, skill `site-content`)

- **Marki:** `IndexOne`, `MonoOne`, `Ivy` — jedno słowo, bez tłumaczenia, bez spacji. Ivy to imię:
  bez przedimka, zaimek „it”.
- **Bez nazwisk:** żadnych ludzi, autorów, założycieli w treści, alt ani metadanych; autor to MonoOne.
- **Nic prywatnego:** tylko publiczne repozytoria i strony; żadnych ścieżek, maili, treści spotkań.
  Przykłady zmyślone. Repozytorium jest publiczne od razu.
- **Prawdziwe twierdzenia o prywatności:** „nic nie opuszcza Twojego Maca” tylko z zastrzeżeniem,
  gdy funkcja może wysłać dane (chmura AI, udostępnianie, sprawdzanie aktualizacji).
- **Konkurencja:** fakty ze stron producenta z miesiącem sprawdzenia; czego nie da się sprawdzić,
  to „Not stated”.
- **Ton:** krótkie zdania, bez marketingowych superlatywów; etykiety z aplikacji piszemy tak, jak
  pokazuje je aplikacja w danym języku.
- **Tłumaczenia:** `en.ts` jest źródłem; każda zmiana tekstu we wszystkich 9 plikach naraz
  (`types.ts` i `npm test` pilnują kluczy, placeholderów i form liczby mnogiej). W tekstach nie
  używać `|`, `@`, `{`, `}` poza istniejącymi placeholderami. Chiński uproszczony.
- **Bez zapytań do stron trzecich:** bez analityki, fontów i skryptów z CDN, bez `fetch` w
  przeglądarce, bez `data:` URI (`vite.build.assetsInlineLimit: 0`). Fonty, ikony i komunikaty są w
  paczce.
- **Nie edytować tutaj:** `docs/use-with-your-agent.md` i `vault-skills/` (kopiowane z aplikacji).
- **Sprawdzenie zmian wyglądu:** `npm ci && npm test && npm run typecheck && npm run generate`, potem
  strony w jasnym i ciemnym motywie przy 375 px i na desktopie, bez przewijania w poziomie, w każdym
  języku (najdłuższe słowa: niemiecki i polski).

> Od 2026-12-30 układ i style opisane w sekcjach o ofercie poniżej są nieaktualne (ilustracji i sekcji `OfferContext`
> już nie ma, plany mają nowy układ). W mocy zostają zastrzeżenia dotyczące treści i dostępności.

## Oferta i plany — specyfikacja dla autora (2026-11-23)

**Status: wdrożone 2026-11-23, z odstępstwami opisanymi w „Wzorce oferty i cennika” niżej.** Punkt wyjścia:
`5ed017530a0b091a4c771e34022d8cf6b5ca4933`. Cel: odwiedzający rozumie darmowy start i wartość
Personal, po czym pobiera aplikację albo przechodzi do zakupu w aplikacji web.
Przejrzano kod, referencje `home-desktop.png`, `home-mobile.png`, `pricing-desktop.png` oraz
publiczne strony poniżej w przeglądarce, przy 1440 × 1000. Nie badano ich konwersji.

### Wzorce ze stron producentów

Stan sprawdzenia: listopad 2026. To obserwacje interfejsu; przewidywana korzyść dla IndexOne
jest wnioskiem projektowym, nie dowodem skuteczności sprzedażowej.

| Źródło | Konkretny wzorzec | Zastosowanie w IndexOne |
| --- | --- | --- |
| [Linear: pricing](https://linear.app/pricing), [oferta](https://linear.app/) | Spokojne kolumny, cienkie separatory, ptaszki, CTA na wspólnej linii; duże fragmenty produktu zamiast dekoracji. Cena zajmuje mało miejsca. | Równa linia CTA i krótka lista różnic. Zachować białe wyspy, zamiast kopiować czarną skórkę. |
| [ClickUp: pricing](https://clickup.com/pricing), [oferta](https://clickup.com/) | Business ma ciemną powierzchnię i plakietkę popularności. Duża cena, okres obok, informacja o braku karty dla Free. Ilustracje problemu i podglądy produktu na stronie głównej. | Jedno wyróżnienie Personal; własne ilustracje wyniku pracy. Plakietka „Polecany”, bez nieudowodnionego „najpopularniejszy”. |
| [Notion: pricing](https://www.notion.com/pricing), [oferta](https://www.notion.com/) | Plany grupowane według zastosowania, Business oznaczony rekomendacją, prosta ilustracja i mocniejszy przycisk. Sekcje produktu prowadzą od czynności do wyniku. | Opis „dla kogo” nad listą korzyści, trzy sceny: nagraj → zapytaj → wróć do notatek. |
| [Granola: pricing](https://www.granola.ai/pricing), [oferta](https://www.granola.ai/) | Trzy karty, krótki opis odbiorcy, duża cena, oliwkowe CTA i okrągłe ptaszki. Podgląd notatki obok krótkiej listy korzyści. | Konkretna notatka jako ilustracja; jeden kolor CTA z własnego motywu. |
| [Fathom: pricing](https://www.fathom.ai/pricing), [oferta](https://www.fathom.ai/) | Oddzielone zastosowania indywidualne i zespołowe, minimum miejsc przy cenie, linia gwarancji zaraz pod CTA, kolorowe obwódki kart. | Minimum dwóch miejsc przy cenie Team. Krótka prawdziwa linia zaufania pod przyciskiem. Nie przenosić gwarancji Fathom. |
| [tl;dv: pricing](https://tldv.io/app/pricing/), [oferta](https://tldv.io/) | Business ma tint, obwódkę i plakietkę; wielka cena i pełnoszeroki przycisk. Free pokazuje brak karty. Oferta pokazuje nagranie, notatkę i odpowiedź w miniaturze produktu. | Personal: tint + rama + podpis. Pokazać efekt użycia, bez kopiowania ich grafik, promocji i dowodów społecznych. |

### Układ i język wizualny

- Na `/`: przenieść `OfferContext` bezpośrednio pod `TrustStrip`, przed `PillarsSection`.
  W dotychczasowym miejscu pod `WhatsNew` wstawić `PricingSection` w wariancie skróconym:
  nagłówek, trzy karty, krótka informacja o podatkach i link do pełnego `/pricing#comparison`.
  Pełna tabela i zastrzeżenia tylko na `/pricing`. Nie dublować oferty przed końcowym CTA.
- `OfferContext`: `SectionHead` z osobnym tytułem i leadem → trzy ilustrowane wyspy → rząd CTA.
  Bez `offer.status`, UTC, fair use i akapitów prawnych. Zachować te fakty w cenniku i prywatności.
  Bez stałego `min-height` sekcji; padding 64 px desktop / 40 px telefon, nagłówek–karty 32 px,
  karty–CTA 24 px. Łączny odstęp do następnej treści najwyżej 80 px, nie suma dwóch dużych paddingów.
- Kontener 1120 px, rytm 8 px, promień `--radius`. Wyspy `--surface-raised`, tekst
  `--text-primary/secondary`; ilustracje na `--accent-soft` lub `--surface-sunken`.
  Własne niebo pozostaje tłem. Szkło wyłącznie jako rama; nie kłaść drobnego tekstu na gradiencie.
- Personal: `.framed`, obwódka `--accent-ring`, delikatny tint `--accent-soft`, plakietka
  `--accent` + `--text-on-accent`. Free i Team zwykłe `.island`, CTA neutral outline;
  Personal primary solid. Rekomendacja także tekstem, nie samym kolorem.
- `--ivy` tylko jako drugi koniec dekoracyjnej poświaty przy scenie Ivy. `--safe-text` dla
  ptaszków zawartości; nie używać zamka ani zielonej tarczy jako symbolu standardowej chmury.

### Trzy własne ilustracje SVG i gotowe copy

Sceny dekoracyjne, `viewBox="0 0 320 160"`, responsywna szerokość i proporcje 2:1, bez rasteryzacji,
fontów i zewnętrznych zasobów. Osobne komponenty w `app/components/illustrations/`.
`aria-hidden="true"`, `focusable="false"`; korzyść wyjaśnia tekst obok. Bez istotnych napisów
wewnątrz SVG; gradienty z `useId()`. Żadnych cudzych znaków, realnych nazw i treści spotkań.

| Element | English | Polski | Ilustracja |
| --- | --- | --- | --- |
| Nagłówek | Turn meetings into answers. | Zamień spotkania w odpowiedzi. | — |
| Lead | Record on your Mac. Ask Ivy. Keep your notes together. | Nagrywaj na Macu. Pytaj Ivy. Miej notatki w jednym miejscu. | — |
| Korzyść 1 | Keep the conversation. | Zachowaj rozmowę. | Dwie fale audio przechodzą w kartę transkrypcji, akcent niebieski. |
| Opis 1 | Record on your Mac and return to the transcript. | Nagrywaj na Macu i wracaj do transkrypcji. | — |
| Korzyść 2 | Find the answer with Ivy. | Znajdź odpowiedź z Ivy. | Dymek pytania, krótka karta odpowiedzi i znaczek odnośnika do źródła; akcent → ivy. |
| Opis 2 | Ask about your meeting and follow the answer back to its source. | Zapytaj o spotkanie i przejdź od odpowiedzi do źródła. | — |
| Korzyść 3 | Keep notes within reach. | Miej notatki pod ręką. | Trzy karty dokumentów w folderze, bez zamka i obietnicy E2E. |
| Opis 3 | Organize your notes and find what matters later. | Uporządkuj notatki i wróć do ważnych ustaleń. | — |

CTA pod ofertą: **Download free / Pobierz za darmo** (primary, istniejący `site.links.download`),
**Open web app / Otwórz aplikację web** (outline, `site.links.web`),
**See plans / Zobacz plany** (link do lokalizowanego `/pricing`).
Nie zmieniać adresów zakupu, sposobu logowania ani zachowania pobierania. Etykieta pobierania
zachowuje kontekst macOS, np. krótki podpis „For macOS / Na macOS”.

### Karty planów

Nagłówek EN: **Start free. Make room for more.** PL: **Zacznij za darmo. Zyskaj więcej możliwości.**
Lead EN: **Local Mac tools are free. Choose a cloud plan when you need more.**
PL: **Lokalne narzędzia na Macu są darmowe. Wybierz plan chmurowy, gdy potrzebujesz więcej.**

Kolejność: plakietka (Personal „Recommended / Polecany”) → nazwa → jedno zdanie „dla kogo” →
cena 48–56 px, okres i podatek 14 px → 3–5 korzyści z lucide-check → jeden przycisk → linia zaufania
13–14 px. Usunąć obecną powtarzalną ilustrację nad ceną; ilustracje mają przekonać w ofercie.
Na desktopie CTA wyrównać przez flex, bez stałej wysokości całej karty.

| Plan | Cena i jednostka | Dla kogo EN / PL | Korzyści EN / PL (każda para to jeden punkt) | CTA EN / PL; linia zaufania |
| --- | --- | --- | --- | --- |
| Free | 0 PLN miesięcznie | Your first meeting notes. / Twoje pierwsze notatki ze spotkań. | Local Mac tools / Lokalne narzędzia na Macu; Cloud notes and sync / Notatki w chmurze i synchronizacja; 200,000 Ivy units per month / 200 000 jednostek Ivy miesięcznie; 1 GB cloud storage / 1 GB w chmurze | Download free / Pobierz za darmo; No card required / Bez karty płatniczej |
| Personal | 49 PLN brutto miesięcznie | More room for your work. / Więcej miejsca na Twoją pracę. | Everything in Free / Wszystko z Free; More cloud transcription / Więcej transkrypcji w chmurze; 1,200,000 Ivy units per month / 1 200 000 jednostek Ivy miesięcznie; 20 GB cloud storage / 20 GB w chmurze | Choose Personal / Wybierz Personal; Cancel anytime / Anuluj w dowolnej chwili |
| Team | 75 PLN netto za miejsce miesięcznie, od 2 miejsc | A shared space for your team. / Wspólna przestrzeń dla zespołu. | Shared notes and workspace / Wspólne notatki i przestrzeń zespołu; Cloud transcription for every seat / Transkrypcja w chmurze dla każdego miejsca; 2,500,000 Ivy units per seat per month / 2 500 000 jednostek Ivy na miejsce miesięcznie; 50 GB cloud storage per seat / 50 GB w chmurze na miejsce; Google Meet bot / Bot Google Meet | Choose Team / Wybierz Team; Manage your plan in the web app / Zarządzaj planem w aplikacji web |

Kwoty w tabeli są opisem aktualnego katalogu, nie wartościami do przepisania do tłumaczeń.
W UI wszystkie ceny, Ivy, GB, minimum miejsc oraz łączny koszt minimum wyliczać z
`billing-catalog.v1.json` i formatować przez `Intl.NumberFormat(locale)`; dopisać do typu treści
etykiety i placeholdery, bez drugiego źródła liczb w `points`. Zastąpić stare `pricing.plans.*.price`,
nie używać ich do renderowania. Team: łączny budżet zawiera pulę automatyzacji; nie obiecywać
2,5 mln jednostek interaktywnych. Szczegóły podziału zostawić pod porównaniem / w dokumentacji.
Nie wyświetlać godzin ani przeliczać `asrMs`; nie pisać o transkrypcji „bez limitu” (tryb ekonomiczny też ma pułap).

Pod kartami także na stronie głównej zachować zwięzłą informację: Personal zawiera VAT,
Team od 2 miejsc — łącznie 150 PLN netto miesięcznie; podatki i końcowa cena w aplikacji przed zakupem.
Nie ukrywać minimum i netto w przypisie. Nie dodawać przełącznika rocznego, rabatu, checkoutu
na landingu ani ogólnej obietnicy 14 dni zwrotu bez potwierdzenia warunków dokumentu prawnego.

### Zastrzeżenia i współdzielenie komponentu

Na `/pricing` bez drugiego `OfferContext`; pod tabelą porównania zwięzły blok „Plan details /
Szczegóły planów”, a na `/privacy` odpowiadający blok przed cyklem życia danych.
Treść EN: **The Free allowance renews at the start of each calendar month in UTC. Personal and Team
allowances renew at the start of each billing period. Recordings that do not fit in the remaining
fast allowance may go into the slower economy queue. When a recording does not fit in the remaining
economy allowance, the service does not accept it for transcription. You can submit it again after
the allowance renews. The Terms of
Service set out how use is counted and how large each allowance is. Standard account cloud is not
end-to-end encrypted: the operator can read stored and processed content. Pattern masking is not
full anonymization. Local processing on your Mac stays on your Mac.**
PL: **Pula Free odnawia się z początkiem miesiąca kalendarzowego w UTC. W planach Personal i Team
pule odnawiają się z początkiem okresu rozliczeniowego. Nagrania, które nie mieszczą się w
pozostałej puli szybkiej, mogą trafić do wolniejszej kolejki w trybie ekonomicznym. Gdy nagranie nie
mieści się w pozostałej puli ekonomicznej, serwis odmawia przyjęcia go do transkrypcji. Możesz
zgłosić je ponownie po odnowieniu puli. Szczegóły naliczania
i wartości pul podaje regulamin. Standardowa chmura konta nie jest szyfrowana end-to-end: operator
może odczytać przechowywane i przetwarzane treści. Maskowanie wzorców nie jest pełną anonimizacją.
Lokalne przetwarzanie na Macu pozostaje na Macu.**

Linki: lokalizowany `/privacy`, istniejące `/docs/plans-and-billing/` (oznaczyć English),
`https://app.index-one.io/legal/regulamin.html` (oznaczyć PL, jak w obecnym `AppFooter.vue`).
To zwykłe linki, bez pobierania dokumentów w tle. Zachować pozostałe fakty o dostępie, retencji
i rozliczeniach w FAQ / dokumentacji. `OfferContext` występuje też na `/features`: nowy wariant
ma tam pozostać sensowny, bez powielania identyfikatorów, a zastrzeżenia muszą nadal być osiągalne.
Historyczna uwaga nr 6 wyżej opisuje starszy stan; aktualny kod stopki już ma linki prawne.

### Stany, dostępność i odbiór implementacji

- Treść i katalog są statyczne: render SSR od razu, bez skeletonu, pustej karty lub wywołania API.
  Nie ma tu stanu zalogowania, płatności, spinnera zakupu ani błędu checkoutu — te obsługuje web app.
  Błąd lub brak wpisu katalogu nie może oznaczać ceny 0; ma zatrzymać generowanie strony.
  Brak ilustracji nie może ukryć tekstu lub CTA. Wszystkie nazwy CTA niepuste (obecnie Free ma pusty tekst).
- `section` z unikalnym `aria-labelledby`; h2 na stronie głównej, h1 cennika, nazwy planów o poziom niżej.
  Linki i `UButton`, bez klikalnych całych kart. Tab w kolejności wizualnej, Enter aktywuje link;
  focus 2 px `--accent`, offset 3 px, nieucięty przez ramę. Cele dotykowe co najmniej 44 px (w `_base.scss` do 820 px i przy dotyku: przełącznik walut, przycisk menu w nagłówku, kopiowanie polecenia Homebrew i każdy przycisk Nuxt UI w `main`, np. przyciski kart planów).
- Tekst co najmniej 4,5:1, duża cena 3:1; sprawdzić rzeczywiste złożenie tokenów w obu motywach.
  Nie używać `--ivy` jako drobnego tekstu. Brak automatycznej animacji SVG; respektować reduced motion.
- 1440 px: trzy kolumny korzyści i planów. 768 px: trzy korzyści z tekstem pod ilustracją,
  plany zgodnie z obecnym progiem 940 px w jednej kolumnie do 520 px. 390 px: wszystko w jednej
  kolumnie, CTA oferty pełnej szerokości, odstępy między kartami 16 px, padding kart 24 px.
  Zachować kolejność Free → Personal → Team także na telefonie, bez karuzeli.
- Wszystkie dziewięć języków w jednej zmianie: en, pl, es, it, fr, pt, de, zh, ja oraz `types.ts`.
  Bez stałych wysokości tekstu, ellipsis i ręcznych `<br>`; `min-width: 0`, zawijanie przycisków.
  Sprawdzić PL/DE oraz CJK, powiększenie tekstu 200%, długie jednostki przy cenie i brak overflow
  przy 390/768/1440 px. Utrzymać semantykę tabeli i nazwy kolumn na telefonie.
- Autor implementacji uruchamia istniejące sprawdzenia zgodności tłumaczeń, typów i generowania
  przez zatwierdzone kontrole hosta; nie dodaje testów ani bibliotek. Późniejszy etap workflow
  wykonuje odbiór runtime. Statyczny landing nie potrzebuje backendu do cen; nie przedstawiać
  jego zrzutu jako dowodu zakupu ani działania płatności.
- Dowody implementacji: PNG całego viewportu 1440 × 900 oraz 390 × 844, oba motywy, `/`
  przewinięte osobno do oferty i do planów oraz `/pricing` do kart; dodatkowo `/privacy` do
  zmienionego bloku. Pełna strona może być dodatkiem, nie zamiennikiem czytelnego viewportu.
  Sprawdzić 768 px i porównanie/zastrzeżenia przez przewinięcie. Zapisać do `design/` w folderze
  dowodów autora, z `design/screens.json` (`file`, `screen`, `place` według briefu). Serwer dev
  uruchomić tylko na czas weryfikacji i zatrzymać. Ten etap dostarcza specyfikację, bez zmian ekranów.

## Wzorce oferty i cennika (wdrożone 2026-11-23)

Krótko, co dodała implementacja specyfikacji wyżej; szczegóły w kodzie.

- **Ilustracja oferty** (`app/components/illustrations/Offer*.vue`, style w
  `app/assets/scss/_illustrations.scss`): inline SVG `viewBox="0 0 320 160"`, `aria-hidden`, bez
  tekstu, kolory wyłącznie z tokenów przez klasy `.art__*`. Nieprzezroczyste wypełnienia liczone
  `color-mix(…, var(--surface-raised))`, żeby nachodzące kształty nie dawały ciemniejszych szwów.
  Gradient tylko akcent → ivy, z `useId()`. Scena leży na „scenie” karty: `--surface-sunken` z
  radialną poświatą akcentu (sync: akcent + teal, grow: akcent + ivy), promień `radius − 4px`,
  karta z wewnętrznym marginesem `--gap`.
- **Sekcja oferty**: `padding: 64px 0 0` (telefon 40), nagłówek → karty 32 px, karty → CTA 24 px;
  odstęp w dół daje górny padding następnej sekcji, bez sumy dwóch paddingów. Drobny tekst na niebie
  (podpis pod CTA) w `--text-secondary`, bo `--text-muted` na jasnym niebie ma ok. 3,6:1.
- **Karta planu**: nagłówek (nazwa + plakietka „Recommended” na `--accent`) → zdanie „dla kogo” →
  cena: liczba 52 px (telefon 46), waluta 22 px w kolejności z `Intl.NumberFormat.formatToParts`,
  okres 14 px, linia pod ceną → punkty z ptaszkiem w kółku 20 px (`--safe-soft`; w Personal
  `--accent-soft`) → jeden `UButton` `xl` `block` (Personal primary, reszta outline neutral) →
  linia zaufania 13,5 px z ikoną. Personal: tint 7% akcentu od góry, obwódka `--accent-ring` +
  rama `.framed`. Kolejność Free → Personal → Team na każdej szerokości.
- **Skrót Personal nad kartami** (`.peek`, tylko poniżej 940 px): na telefonie pierwsze miejsce
  zajmuje karta Free, więc między nagłówkiem a kartami stoi jedna wyspa: „✦ Personal” w
  `--accent-text`, cena 20 px z katalogu + okres z `pricing.plans.personal.period`, korzyść
  `pricing.peek.benefit` z ptaszkiem i podkreślony link `pricing.peek.link` do `#plan-card-personal`.
  Tło: `--accent-soft` na nieprzezroczystym `--surface-raised` (na jasnym niebie przezroczysty tint
  dawał linkowi poniżej 4,5:1), obwódka `--accent-ring`, promień 16 px. Dwa wiersze `flex-wrap`,
  bez przycisku, żeby nie konkurować z CTA kart. Na desktopie ukryty, bo trzy karty mieszczą się
  w pierwszym widoku.
- **Liczby w copy**: placeholdery `{ivy}`, `{storage}`, `{seats}`, `{total}` w `pricing.*`
  wypełniane z `billing-catalog.v1.json`; brak wpisu w katalogu przerywa render. Jednostka GB w
  tabeli z `offer.gb` (francuski „Go”).
- **Tabela porównania**: kolumna Personal z tintem 5% akcentu i nagłówkiem w `--accent-text`;
  wiersz Google Meet bot z `meetBotAvailable`. Na telefonie nazwa wiersza nad trzema wartościami,
  pierwsza komórka nagłówka ukryta.
- **Wyspa „Plan details”**: lewy pasek akcentu 3 px, `h2` 17 px z ikoną info, akapit zastrzeżeń,
  `<details>` „More billing details” (Free, Team, retencja, jednostki Ivy), linki podkreślone
  w `--accent-text`. Na `/pricing` pod tabelą, na `/privacy` przed cyklem życia danych.
- **Odstępstwo od copy ze specyfikacji**: trzy korzyści oferty mówią o tym, co się dostaje
  (za darmo na Macu / w przeglądarce / więcej miejsca w planie płatnym), a nie o nagrywaniu, Ivy i
  notatkach, bo te trzy tematy pokazuje `PillarsSection` tuż pod ofertą. Klucze `offer.trial*`,
  `meter*`, `privacy*` zostały, bo budują pytania FAQ.
- **Połączenie z `main` (2026-11-23)**: hero, meta, leady sekcji, CTA, FAQ i twierdzenia o planach
  pochodzą z `main` (#78), więc `offer.summary` i `offer.localNote` usunięto. Teksty `offer.trial`,
  `meter*`, `team`, `lifecycle`, `basics`, `asrUnlimited` („Unlimited · fair use”) i `asrBasic`
  („Monthly allowance”) są w brzmieniu z #78. Pod kartami, przed notą o VAT, stoi zdanie
  `offer.fairUse` z linkiem `offer.fairUseLink` do regulaminu (styl `.pricing__note`), na `/` i na
  `/pricing`: „bez limitu” zawsze z uczciwym korzystaniem, przydział Free tylko w regulaminie.
- **Fakty o limitach i serwerach (2026-11-28)**: zastępuje zdanie wyżej. Strona nie pisze o
  transkrypcji „bez limitu” ani nie obiecuje natychmiastowości; `offer.fairUse` mówi o wolniejszej
  kolejce i limitach z regulaminu, klucz `asrUnlimited` to teraz `asrPaid`. Na `/privacy` blok
  `privacy.hosting` stoi przed „Plan details”: lokalizacja serwerów i bazy zawsze w jednym akapicie
  z informacją, że domyślna Ivy w chmurze może przetwarzać tekst poza EOG.
