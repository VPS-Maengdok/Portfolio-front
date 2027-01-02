# Portfolio-front

Public portfolio of Axel Baldocchi (Maengdok), served at https://maengdok.fr. Audience: recruiters and potential freelance clients. The site also presents a freelance offer. Priorities, in order: content visible to search engines, clarity for non-technical readers, performance, then visual polish.

This file is written in English and contains no em dash. Keep it that way.

## Stack

- Next.js 16 (App Router), React 19, TypeScript strict
- Tailwind CSS v4 (plus one `style.css` per component in the current code)
- next-intl for routing and translations (locales `fr`, `en`, `ko`; default `fr`; the locale prefix is always present)
- TanStack Form
- Docker (dev: `docker/Dockerfile`, prod: `docker/prod.Dockerfile`), behind Traefik

Import alias: `@/*` maps to `src/*`.

## Routes (current code)

All public pages live under `src/app/[locale]/`:

- `/[locale]`: home (hero, about, passions, positioning, featured projects)
- `/[locale]/projects`: project list
- `/[locale]/projects/[slug]`: project details
- `/[locale]/resume`: resume
- `/[locale]/legal-notice` and `/[locale]/privacy`: legal pages (`#audience` anchors the audience measurement section); shared values and the release date constant `LEGAL_UPDATED_AT` live in `src/lib/legalValues.ts`
- `/[locale]/[...rest]`: calls `notFound()`
- `/[locale]/styleguide`: living styleguide of the base components (noindex, 404 unless `STYLEGUIDE_ENABLED=true`)
- `/robots.txt` and `/sitemap.xml`

Route names are English and identical in all three languages. Do not reintroduce `/cv`.

## Commands

```bash
npm ci                      # install; use npm ci --include=dev when NODE_ENV=production is set in the environment
npm run dev                 # dev server on :3000
npm run lint                # ESLint, including the comment and hard-coded text rules
npm run check:i18n          # fr, en and ko must have identical key sets
npm run check:conventions   # comments in CSS, shell, YAML, Docker and env files; em dash everywhere
npm run check:contrast      # WCAG AA contrast of the token pairs in both themes
npm run check:fonts         # every Hangul syllable of the messages is covered by the self-hosted Noto faces
npm run check:security      # CSP builder, security headers, dangerouslySetInnerHTML allowlist; add `-- --url http://localhost:3000` against a running server for live headers and nonces
npm run check               # lint, check:i18n, check:conventions, check:contrast, check:fonts, then check:security
npm run build               # production build, must pass before any pull request
docker compose up -d        # dev in Docker, exposed on ${PORT:-3998}; needs the external `portfolio` network
```

Shell script tests (need `jq`; the ports tests also need Docker Compose v2):

```bash
./.github/scripts/ghcr-cleanup.test.sh
./.github/scripts/check-published-ports.test.sh
docker run --rm -v "$PWD:/w:ro" -w /w bash:3.2 sh -c 'apk add -q jq >/dev/null && bash .github/scripts/check-published-ports.bash32.test.sh'
```

Commit messages are checked by commitlint on pull requests: `npx commitlint --from <base> --to <head>`.

The repository has no unit test or end-to-end test suite. The checks above, the build and the shell tests are the whole safety net.

## Structure

```
src/
  app/                 layouts, pages, robots, sitemap, hooks, utils (normalizers)
  component/
    layout/<name>/     index.tsx + style.css
    ui/<name>/         reusable pieces: button, textLink, badge, sectionHeading, container, panel, field (Field, TextInput, TextArea, SelectInput, Checkbox), illustrationFrame, themeToggle, icon, illustration, locale
  i18n/                routing, navigation, request config, locales/{fr,en,ko}.json
  lib/                 env and SEO helpers
  service/             API access: apiClient.ts (envelope, real HTTP statuses, failure logging), serverApi.ts (server, BACKEND_INTERNAL_URL), browserApi.ts (browser, NEXT_PUBLIC_BACK_END_URL), api/*.api.ts
  types/               api/*.type.ts mirror the back-end responses
eslint-rules/          local ESLint rules
scripts/               CI guardrail scripts
```

## Conventions

These rules are permanent and enforced by CI where noted.

1. **No comments in code.** Applies to TS, TSX, CSS, config files, tests, shell scripts, workflows and Dockerfiles. Enforced by the `local/no-comments` ESLint rule (JS and TS, including JSX) and by `npm run check:conventions` (CSS, shell, YAML, Dockerfiles, env files, `.gitignore`). Documented exceptions:
   - tool directives that are indispensable: `eslint-disable`, `eslint-enable`, `@ts-expect-error`, `shellcheck disable`, and shebangs; each one needs a one-sentence justification in the commit message;
   - the version comment after a pinned action SHA (for example `# v7.0.1`), which Dependabot reads.
2. **Everything in code is in English**: identifiers, file names, routes, branch names, commit messages, technical keys. Pattern and token names are functional, never transliterated Korean terms.
3. **Displayed text goes through next-intl.** Every key exists in `fr`, `en` and `ko` in the same commit (`npm run check:i18n`). No hard-coded text in components (ESLint, see below). Never romanise Korean.
4. **API errors**: the back-end returns real HTTP statuses and an error code (`request.key`). The front translates the code and never displays the API `msg`.
5. **No em dash** in any text or code (`npm run check:conventions`). The en dash is allowed, for example in year ranges.
6. **One branch and one pull request per batch of work.** Back-end pull request first, then front-end. Conventional Commits in English, one commit per step.

### Hard-coded text rule: exact scope

Applies to `src/**/*.tsx`. It reports text written directly in JSX, string literals used as JSX children that contain two or more letters, and literal values of `alt`, `title`, `aria-label`, `aria-description`, `aria-placeholder`, `aria-roledescription`, `placeholder` and `label`. Allowed without translation: the separators `, | @ / [ ] $ ();` and `->`, and the proper names `Maengdok` and `Axel Baldocchi`. Not covered: strings built in variables, template literals in children, `.ts` files, text returned from functions, metadata outside JSX. Review those by hand.

## Design direction

Direction A, "editorial and restrained", is the retained direction. Design system files: `src/app/tokens.css` (semantic tokens, themes, `@theme`), `fonts.css` (Pretendard latin and Cormorant Garamond `@font-face`) and `fonts-ko.css` (Noto Serif KR and Noto Sans KR `@font-face` in `unicode-range` slices), files in `public/fonts`, `patterns.css` (`.pattern-*` masks from `public/pattern`, `.watermark`), `public/illustration/creatures.svg` (replaceable sprite, coloured by `--illustration-*`), `src/lib/illustration.ts` (slots) and `src/lib/theme.ts` plus `useTheme` (theme cookie). Use tokens (`bg-canvas`, `text-fg`, `text-accent`...) in new code, never hard-coded colours. The root layout `src/app/layout.tsx` owns `<html>` and `<body>`; `[locale]/layout.tsx` only adds providers.

- Dark theme is dominant. Dark and light themes are switched with a `data-theme` attribute.
- Accents: vermilion (cinnabar), celadon and gold.
- Korean creatures are SVG illustrations that can be replaced later. Hangul appears as a faint watermark.
- Typefaces, self-hosted: in fr and en, Pretendard (latin subset only) for text and Cormorant Garamond (latin subset) for headings through `--font-display`, falling back to Pretendard then serif. Pretendard never serves Korean. Whenever `:lang(ko)` applies (the `/ko` pages and any `lang="ko"` fragment), all text, form controls included, uses Noto Serif KR through `--font-ko-text`; only the watermark uses Noto Sans KR (`--font-watermark`). Korean typographic settings: body line height 1.8, titles 1.3, weight 600 on `b`, `strong`, `dt` and `summary`, label tracking 0.08em.
- Colours, spacing and type come from semantic tokens in the Tailwind v4 `@theme` block.
- No decorative gradient.
- `border` (about 1.4:1 on the canvas) is decorative only: use it for separators and never to delimit a field or control. Fields, buttons and focusable boundaries use `border-strong` (at least 3:1 on canvas, surface and surface-raised).
- Hangul watermark (`.watermark`): the carrying element must have `aria-hidden="true"`, and the glyph (`data-glyph`) comes from next-intl, never romanised.
- Every screen is designed mobile-first as well (390 px wide).
- Subjects the site presents: Asia, Asian mythology, video games, code and tabletop role-playing, plus a freelance section with a quote configurator.

## Other conventions

- Components: function components in PascalCase, one folder per component with `index.tsx`.
- Types for API responses live in `src/types/api/`, are written by hand from `docs/openapi/public.yaml` of the back and carry text only, never HTML. Failures map to the `apiErrors.*` messages through `src/lib/apiError.ts`; `request.msg` is never shown to users.
- Public content is fetched in Server Components through `src/service/serverApi.ts`. Do not add client-side fetching for public content.
- Accessibility is required: semantic HTML, text alternatives from next-intl, visible focus, keyboard navigation.

## Security and privacy (GDPR)

- Fonts are self-hosted; never load Google Fonts or any third-party font or CDN at runtime.
- No third-party script, iframe or embed without an explicit task (and consent handling when it sets cookies).
- Never add inline `<script>` or inline event handlers that would require `unsafe-inline` in a Content-Security-Policy.
- Displayed texts from the API (descriptions and case study fields) are plain text rendered as React text nodes: no HTML, no sanitizer library, no `dangerouslySetInnerHTML`. Static HTML in our own messages goes through `tRich` (next-intl rich text). The only allowed `dangerouslySetInnerHTML` are the JSON-LD block in `src/app/[locale]/layout.tsx` and the trusted SVG sprite in `creatureSprite`, listed in `scripts/check-security.mjs`.
- The CSP is built per request in `src/proxy.ts` from `src/lib/security.mjs` (nonce, `strict-dynamic`, no `unsafe-eval` or `unsafe-inline` for scripts in production). With `strict-dynamic`, host entries in `script-src` are ignored by browsers, so a script origin added to `CSP_ORIGINS.script` loads nothing: any future script (for example Umami) must be loaded through `next/script` with the request nonce, and only the origin it sends data to (for example the Umami host) goes into `CSP_ORIGINS.connect` in `src/lib/security.mjs`, in the task that needs it. In development only, `style-src-elem` has no nonce and allows `'unsafe-inline'` (a nonce makes browsers ignore `'unsafe-inline'` in the same directive, and the Next dev server and error overlay inject `<style>` elements without a nonce), `script-src` adds `'unsafe-eval'`, and `connect-src` adds the HMR WebSocket of the request host. Production keeps the nonce and no `'unsafe-inline'` for styles or scripts. Static headers (nosniff, Referrer-Policy, Permissions-Policy, X-Frame-Options, COOP, HSTS in production only) are set in `next.config.ts`.
- Forms that collect personal data show a short information notice next to the submit button and collect the minimum.
- No personal data in logs, URLs or analytics events.
- The only cookie is `theme` (`dark`, `light` or `system`): set client-side only when the visitor clicks a theme button, Path `/`, SameSite Lax, Secure over https, 6 months, no personal data. The next-intl locale cookie is disabled (`localeCookie: false`); do not add another cookie or any browser storage without an explicit task.

## Environment

- `BACKEND_INTERNAL_URL` (server side) with `NEXT_PUBLIC_BACK_END_URL` as a fallback: see `src/lib/env.ts`.
- `CSP_IMG_ORIGINS` (server side, optional): comma-separated extra `img-src` origins on top of the origin of `NEXT_PUBLIC_BACK_END_URL` (also allowed in `connect-src`, path stripped, ignored when invalid, and in production kept only when it is `https`), for example `http://localhost:8000` for the local uploads in development. In production only `https://` origins are kept. Invalid values are ignored.
- `CSP_CONNECT_ORIGINS` (server side, optional): comma-separated extra `connect-src` origins, for example a local back-end in development. Invalid values are ignored.
- `STYLEGUIDE_ENABLED` (server side): `true` serves `/[locale]/styleguide`; absent or any other value makes it return a real 404. Enabled in `.env.example` for local development, never set in production (compose, Dockerfile, deploy). The page stays out of the sitemap and noindex even when enabled.
- Never commit `.env`; keep `.env.example` up to date.

## Operations

- Deploy with the production compose file only. Never tear down the production stack.
- Production images are built by CI (`release.yml`) and deployed only through the approved `deploy.yml` workflow: never add a `build:` section to `docker-compose.prod.yaml` or build images on the server.
- Deploy and rollback procedures are in the private ops handbook: follow it, and update it in the same pull request when a change affects operations.

## Batch procedure and commit identity

1. `git fetch origin`, `git checkout main`, `git pull --ff-only origin main`, then create a new branch from `main` (never from an old branch). Name it `<type>/<short-english-topic>`.
2. Work in small steps, one Conventional Commit per step, in English.
3. Commit identity: author and committer `Maengdok <maengdok@outlook.com>` only. No `Co-authored-by` or `Co-Authored-By` trailer, and no "Generated with" mention, in commit messages.
4. Workers never push: the maintainer fetches the branches and pushes.
5. Before handing over: `npm ci`, `npm run check`, `npm run build`, and the shell tests when scripts or compose files changed.
6. Report: list of commits, kept exceptions with reasons, choices to validate.

## Definition of done

1. `npm run check` and `npm run build` pass.
2. Every acceptance criterion in the task is checked, with the command or URL used.
3. Pages touched still render with JavaScript disabled (content present in the HTML).
4. No change to `docker-compose.prod.yaml` or Traefik labels unless the task asks for it.
