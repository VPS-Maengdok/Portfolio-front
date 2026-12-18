# Portfolio-front

Public portfolio of Axel Baldocchi (Maengdok), served at https://maengdok.fr. Built with Next.js (App Router), React, TypeScript, Tailwind CSS v4 and next-intl (`fr`, `en`, `ko`).

## Getting started

```bash
npm ci
npm run dev
```

The dev server listens on http://localhost:3000. Set `BACKEND_INTERNAL_URL` (or `NEXT_PUBLIC_BACK_END_URL`) first: see `.env.example`. Set `STYLEGUIDE_ENABLED=true` (already in `.env.example`) to expose `/[locale]/styleguide` locally.

## Design system

- Semantic tokens live in `src/app/tokens.css` (Tailwind v4 `@theme`): colours such as `canvas`, `surface`, `fg`, `accent`, `support`, `highlight`, plus type scale, radius, container, aspect and motion tokens.
- Dark and light themes are switched with the `data-theme` attribute on `<html>`. The choice (`dark`, `light` or `system`) is stored in a `theme` cookie only when the visitor clicks a theme button (Path `/`, SameSite Lax, Secure over https, 6 months) and applied on the server, so there is no flash. Without a cookie the dark theme applies; `system` follows `prefers-color-scheme`. This is the only cookie the site sets: the next-intl locale cookie is disabled and the language comes from the URL prefix.
- Fonts are self-hosted from `public/fonts`: Pretendard (variable, latin subset) for fr and en text, Cormorant Garamond (variable, latin subset) for fr and en headings, and Noto Serif KR (all Korean text) with Noto Sans KR (watermark), both variable and sliced by `unicode-range`. No third-party font host is contacted.
- Patterns, the hangul watermark and the replaceable creature illustrations are described in `CLAUDE.md`.
- `npm run check:contrast` verifies WCAG AA contrast for the token pairs in both themes.

## Checks

```bash
npm run check   # lint, i18n parity, conventions, contrast
npm run build
```

## CI

Every pull request, and every push to `main` and `develop`, runs `.github/workflows/ci.yml`:

- `npm ci`, `npm run lint`, the i18n, conventions and contrast checks, and `npm run build`;
- `npm audit --omit=dev --audit-level=high`: fails on a high or critical vulnerability in a production dependency;
- a build of the production image (`docker/prod.Dockerfile`), not pushed;
- a gitleaks secret scan of the new commits.

Each push to `main` publishes the production image to GitHub Container Registry, tagged `sha-<commit>` (`release.yml`). Deploys are manual and need an approval (`deploy.yml`). Dependabot opens weekly update pull requests against `develop`.

## Operations

Operations (deploy, rollback) are documented in the private ops handbook.
