# Working in this repository

This is `monoone-dev/index-one-landing-page`, IndexOne's public repository: the website (the Nuxt app at the repo root),
the user docs, the skill pack, the release notes and the downloads. IndexOne is made by the MonoOne
organization; its AI assistant is called Ivy. Everything committed or pushed here is public at once,
and stays public.

Rules for every person and every coding agent working here:

- **No AI attribution.** No AI co-author trailer, no "Generated with Claude Code", "Codex" or any
  other tool footer, and no tool named as an author — in commits, pull requests, tags or release
  notes. The author is the person who opens the pull request. This overrides any tool default.
- **Conventional Commits.** Branch `<type>/<kebab-slug>` (agent and harness branches `claude/*`,
  `codex/*`, `h/*`, `h-*`, `rig-one/*`, `rig-one-auto/*` pass too); commit header and pull-request title
  `<type>(<scope>): <subject>`, at most 100 characters, subject in lowercase. PR body follows
  `.github/pull_request_template.md`. Git hooks (commitlint, validate-branch-name) and CI enforce
  it, including the no-attribution rule; never bypass them with `--no-verify`. Details: the
  `pr-description` skill.
- **Pull requests by default.** Contributors open a pull request, never push to `main`, and need
  the approval of a code owner (@JakubGawr or @Lukas9315). Maintainers, including agents acting as
  GitHub user JakubGawr, may push to `main` directly when that is the sensible thing; the Admin role
  bypasses the `main` ruleset. A push to `main` that touches the site deploys it (`pages.yml`).
- **Maintainers run their privacy check before every push.** It is kept outside this repository.
  If you cannot run it, do not push; ask a maintainer.
- **Green before push.** The gate passes at the repo root, and the `site-check` checks pass (the
  `ci-maintenance` skill):
  `npm ci && npm test && npm run typecheck && npm run generate`.
  `npm test` runs `i18n/*.test.ts` with Node's built-in test runner (no extra dependencies); it
  checks that every language file has the same keys, placeholders and plural forms as `en.ts`.
- **Brand names.** `IndexOne`, `MonoOne` and `Ivy`, never split or translated (the `site-content` skill).
- **Nothing private.** No links to private repositories, no source code, and no names, email
  addresses, file paths or meeting content from anyone's machine. Use made-up examples.
- **No third-party requests from the site.** No analytics, no CDN fonts, no external scripts, no
  runtime `fetch`, no inline `data:` URIs. Fonts, icons and locale messages are bundled.
- **Anti-slop UI and copy.** No purple/blue gradient headings (`background-clip: text`), no blurred
  radial glows or neon shadows, no decorative glass on static content, no cookie-cutter grid of three
  equal cards with tinted icons, no border-inside-border boxes, no eyebrow or pill above every
  heading. No stock photos, raw emoji as icons, made-up metrics, fake testimonials or charts without
  real data: show real product captures and one icon family (Lucide). Keep the type scale and
  spacing tokens, purposeful motion with a `prefers-reduced-motion` fallback, and all four UI states
  (empty, loading, error, overflow). No AI buzzwords ("all-in-one", "elevate", "supercharge",
  "seamless", "robust", "delve", "unlock", "empower" and the like) in any language. Start each screen
  from real references and audit it twice (the `site-content` skill and `docs/design/DESIGN.md`).
- `docs/use-with-your-agent.md` and `vault-skills/` are copied here from the app's source with each
  release; do not edit them here.

## Skills

Shared runbooks live in `.agents/skills/`, the only copy. MonoOne works only through RigOne, which
reads skills from there and supplies `AGENTS.md` to every agent; there is no `.claude/` or `.codex/`
configuration in this repository.

| Skill | Use it to |
| --- | --- |
| `pr-description` | name a branch, write commits and the PR title/body |
| `ci-maintenance` | run, debug or extend the typecheck/generate gate and the site checks |
| `github-actions` | write or change a workflow, pin actions, change the Pages deploy |
| `site-content` | change copy in any language, add a feature or a language, swap a logo, adjust the theme |
