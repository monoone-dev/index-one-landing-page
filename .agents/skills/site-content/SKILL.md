---
name: site-content
description: Change what the IndexOne website says or shows — page copy in any of the nine languages, features, privacy cards, pricing and the competitor comparison, the IndexOne and Ivy icons, or the theme — following the content rules (brand names, no personal names, true privacy claims, nothing private, no third-party requests). Use whenever the user asks to change text on the site, add a feature or a language, replace a logo or tweak colors.
---

# /site-content — editing the site

## Where things live

| What | Where |
| --- | --- |
| All visible text, per language | `i18n/content/{en,pl,es,it,fr,pt,de,zh,ja}.ts` (typed by `types.ts`) |
| What is not translated: links, icons, screenshots, comparison values | `app/data/shared.ts`, `app/data/site.ts` |
| Languages, default, browser detection | `i18n` block in `nuxt.config.ts`; flags in `app/data/site.ts` |
| Language picker (flag button) | `app/components/LanguageSelect.vue` |
| Home page | `app/components/home/*` in the order set by `app/pages/index.vue`; text in `c.home`. The film is `film` and `filmSteps`, the receipts example `receiptMoments` (`app/data/shared.ts`), files in `public/assets/home/`. A new film needs new `filmSteps` and both themes |
| Pages | `app/pages/{index,features,privacy,pricing,changelog}.vue` and `app/pages/docs/`; one component per section in `app/components/` |
| Changelog entries (English only) | `release-notes/vX.Y.Z.md`, turned into HTML at build time by `modules/release-notes.ts`; each file starts with `*Originally released on YYYY-MM-DD.*` |
| SEO: meta, Open Graph, JSON-LD | `app/composables/usePageSeo.ts`; `hreflang` and canonical come from `@nuxtjs/i18n` |
| Sitemap | `server/routes/sitemap.xml.ts` |
| IndexOne and Ivy icons (theme-aware inline SVG) | `app/components/BrandIcon.vue`; tile colours in `--icon-*` in `app/assets/scss/_base.scss`; source files in `public/assets/{icon,logo,ivy}.svg` |
| The Surface skin and light/dark tokens | `app/assets/scss/_themes.scss`, `app/app.config.ts` |
| Documentation | `user-docs/<slug>.md` (English) and `user-docs/<code>/<slug>.md` (the eight other languages, with `user-docs/<code>/ui.json` for the page chrome), one page per topic, built into `/docs/<slug>/` by `modules/user-docs.ts`; order and groups in `user-docs/nav.json` |
| Docs screenshots | `![alt](shot:<name> "caption")` in a page; `<name>.webp` + `<name>-light.webp` in `public/assets/docs/` or `public/assets/screens/` (from the app's screenshot harness, never a real library) |
| The app version the documentation describes | `version`, `released` and `updated` in `user-docs/nav.json` |
| Old `docs.html#topic` links | `public/docs.html` forwards them to `/docs/<slug>/`; add a line there when a page is renamed |
| Docs pages that were merged or renamed | `movedDocs` in `nuxt.config.ts` keeps the old `/docs/<slug>/` address working in every language |

## Content rules

- **Brand names.** `IndexOne`, `MonoOne` and `Ivy` — one word, never translated, never with a space.
  Ivy is a proper name: no article ("ask Ivy", not "ask the Ivy"), pronoun "it". The shipped app
  files follow the same rule (`/Applications/IndexOne.app`, `IndexOne-<version>.dmg`).
- **No personal names.** No people, authors, founders or team members — on the page, in alt text or
  in metadata. Authorship is MonoOne.
- **Nothing private.** Link only public repositories and public sites; never internal paths or
  private repo names.
- **Receipts are possible sources.** Say "may have come from", never that a sentence is proven.
- **Privacy claims must be true of the shipped app.** "Nothing leaves your Mac" needs its qualifier
  when a feature can send data (opt-in cloud AI, end-to-end encrypted sharing, the update check).
- **Competitor facts** come from the vendor's own pages, with the month they were checked; mark what
  cannot be verified as "Not stated" instead of guessing.
- **Docs name their version.** `user-docs/nav.json` says which IndexOne release the pages were
  checked against (`version`, `released`) and when they were last revised (`updated`, also the
  sitemap's `lastmod`). Check the pages against that release of the app, then bump them together;
  never bump the version without checking.
- **Docs pages** have front matter `title` (≤ 40 characters), `description` (120–155 characters, the
  search snippet) and `keywords`; the first paragraph is the lede; headings start at `##`; no inline
  HTML. The build fails on an unknown `shot:` name, a link to a missing `/docs/` page, or a page
  missing from `nav.json`.
- **Docs translations.** Every English docs page has a translation in each of the eight other languages, with the same sections in the same order (heading ids and anchors come from the English page), the same screenshots (`shot:` names) and the same links to other docs pages. Change the English page first, then every translation; `npm test` (`i18n/docs.test.ts`) and the build fail when one drifts. Keep `IndexOne`, `MonoOne` and `Ivy`, file names, code and URLs as they are; write menu labels exactly as the app shows them in that language.
- Short sentences, no marketing superlatives. In-app labels use the app's own wording in each language: the app is translated into all nine.
- **No third-party requests.** No analytics, no CDN fonts or scripts, no runtime `fetch`, no `data:` URIs.

## Anti-slop rules

Visitors judge a page in about 50 ms, and template "AI" patterns cost trust at once. Check every
change to the site, in every language, against this list before you write code and again on the
screenshots before you hand it over. `docs/design/DESIGN.md` ("Zasady anty-slop") has the same list
with the home page's decisions.

1. **Colour and surfaces.**
   - No gradient text (`background-clip: text`), least of all purple/indigo/blue.
   - No blurred radial blobs (`radial-gradient` with `filter: blur()`), neon or coloured glow
     shadows, or decorative accent stripes on a left edge.
   - Use flat, high-contrast surfaces (`--page`, `--soft`), crisp 1px `--rule` lines and only the
     tokens in `_themes.scss`.
   - Allowed brand primitives: the painted shore (`--shore`) under pictures of the app and once at the
     bottom of a page, never under text, and the official IndexOne and Ivy marks.
2. **Composition.**
   - Not "pill + centred headline + three equal cards with tinted square icons".
   - No border-inside-border boxes; group with spacing instead of another outline.
   - No eyebrow or pill badge above every heading; use one only where the heading does not say it.
     No decorative `01 / 02 / 03`.
   - Vary the rhythm: full-width product shots, editorial splits, tables. One primary action and at
     most three secondary ones per screen zone; badges only for real status ("Optional").
3. **Real product material.**
   - Real screenshots, recordings and frame sequences from the app's screenshot harness, never from
     a real library; verified numbers and specs only.
   - No stock photos, filler illustrations, raw emoji as icons (🚀 ✨ 💡 ⚡), made-up metrics
     ("10,000+ happy users"), fake testimonials or charts without real data.
   - One icon family: Lucide (`i-lucide-*`) with its own stroke weight.
4. **Typography, motion and states.**
   - Keep the type scale and spacing tokens; no magic values and no single gradient or italic accent
     word.
   - Motion has a purpose: one orchestrated sequence or a state change,
     never a fade-and-slide on every block. `prefers-reduced-motion: reduce` gets a static stack with
     all content.
   - Every view with data handles empty, loading, error and overflow (long German and Polish words),
     plus `focus-visible`, `active` and `disabled`; nothing is reachable only on hover.
5. **Copy.**
   - Banned in every language: "all-in-one", "elevate", "supercharge", "seamless", "robust",
     "delve", "cutting-edge", "state-of-the-art", "game-changing", "unlock", "harness", "empower",
     "streamline", "navigate the landscape".
   - No throat-clearing openers ("In today's fast-paced world…", "Look no further"), no "It's not
     just X, it's Y", no fake greetings.
   - Write specific, checkable claims about what IndexOne does, with concrete nouns and active verbs.
     Read it aloud; if a competitor could use the headline unchanged, rewrite it.
6. **References first, audit twice.**
   - Start from 2–3 real references (screenshots in `docs/design/references/`, named patterns in
     `DESIGN.md`), not from adjectives like "modern and clean".
   - Audit against this list before coding and again on light and dark screenshots at 375px and
     desktop width; remove anything that slipped in.

## Translations

- English (`en.ts`) is the source and the fallback; `types.ts` makes every other language fail the
  typecheck until it has every key. Change all nine files in the same change.
- Do not use `|`, `@`, `{` or `}` in copy except the existing placeholders (`{download}`, `{year}`, …).
- Chinese is Simplified (`zh` → `zh-CN`); Japanese headings break at phrase boundaries
  (`word-break: auto-phrase`) and CJK headings drop negative letter-spacing.
- Adding a language: a content file, an entry in `locales` in `nuxt.config.ts` and in
  `server/routes/sitemap.xml.ts`, a flag in `flags` (`i-circle-flags-<country>`), the
  `@nuxt/ui/locale` mapping in `app/app.vue`, and the language list in the `build` check.

## Logos

Use the official SVG; do not redraw a brand mark by eye. Inline it in `BrandIcon.vue`, keep gradient
ids prefixed with `useId()` so two copies on a page do not collide, and read the tile colours from
`--icon-*` so it follows light and dark mode.

## Verify

`npm run typecheck && npm run generate` at the repo root, then check the pages in light and dark mode at
375px and desktop width, with no horizontal scroll — in every language (German and Polish words are
the longest).
