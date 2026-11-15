# TrinkoTattoo

A bilingual website built with Next.js App Router, React, TypeScript, and Tailwind CSS 4. Russian is available at `/`, Romanian at `/ro`.

## Getting started

Node.js 22.12+, pnpm 12.18.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Production build:

```sh
pnpm build
pnpm typecheck
pnpm start
```

For environments that prohibit Turbopack worker ports, `pnpm build --webpack` uses the supported alternative production bundler. Normal deployment continues to use `pnpm build`.

`.env` files are not used. `scripts/next.mjs` verifies that none are present before starting Next.js. The site domain is fixed as `https://trinkotattoo.ink` in `src/lib/config.ts`.

## Project structure

- `src/app` — page and SEO file routes.
- `src/app/[locale]/_ui` — page sections and their Swiper/Leaflet components.
- `src/widgets/header`, `src/widgets/footer` — widgets with only `Header.tsx` / `Footer.tsx` and public `index.ts` at the root; supporting components live in each widget's `ui/` directory.
- `src/components/ui` — shared UI components. Google Analytics uses `@next/third-parties/google` directly in the locale root layout.
- `messages` — unchanged RU/RO dictionaries. `src/i18n/request.ts` loads them through the official next-intl plugin; server sections call `getTranslations(namespace)`. The map HTML and Swiper template labels use `t.raw`. No client translation provider is needed.
- `src/app/globals.css` — the single global stylesheet, imported by the locale root layout: Tailwind 4 theme/Preflight/utilities, shadcn/ui tokens, Swiper styles, animation and reduced-motion rules. The base layer keeps site defaults and compatibility overrides for the existing content-box layout and inline images/icons. Montserrat remains loaded through `next/font/google` in `src/app/[locale]/layout.tsx`.
- `public` — images, audio, icons, and static files.
- `src/app/robots.ts`, `src/app/sitemap.ts` — Next.js metadata files; the domain comes from the shared configuration.
- `public/llms.txt`, `public/.well-known/deployment.json` — static files generated before development or a production build. The llms.txt template lives in `scripts/templates/llms.txt`.
- `components.json` — shadcn/ui aliases and the global CSS path. The standard shadcn/ui `Button` lives in `src/components/ui/button.tsx`; studio CTA anchors keep their own styles in the section components.

`src/app/[locale]/layout.tsx` is the single root document layout; `page.tsx` directly composes the colocated page sections. `src/i18n/routing.ts` defines RU/RO, default RU, `localePrefix: 'as-needed'`, and `localeDetection: true`. `src/proxy.ts` handles locale routing and skips assets, Next.js internals and metadata files. The browser language is detected on unprefixed URLs, with Russian as fallback. A `NEXT_LOCALE` cookie remembers the selection for one year. The Russian language switch uses `/ru` so the proxy updates the preference before redirecting to `/`. Canonical hreflang links are emitted by the Metadata API, so proxy alternate headers are disabled.

`src/i18n/request.ts` reads the root locale through `next/root-params` (supported by the installed Next.js 16.4) and validates it before loading the existing JSON. An explicit locale override is also supported for metadata or future server actions. Sections do not pass locale props through the tree. `src/i18n/navigation.ts` exports only the used `getPathname` helper: language links and metadata URLs use the same routing rules. Native language links preserve full-page navigation; no translation provider or extra client wrapper is needed.

All content sections remain Server Components. `PresentationSlider`, `PortfolioSlider`, and `Map` own their DOM nodes via refs and accept server-rendered content or translated labels. Portfolio initialization waits until the section approaches the viewport. Leaflet and its stylesheet are loaded through the lazy `map/LeafletMap.tsx` component. Every observer and media-query listener is cleaned up on unmount. Header navigation and the hero portfolio CTA use `Link` from `react-scroll` in small Client Components, with native `href` attributes and reduced-motion support.

Cache Components and Partial Prefetching are enabled. `generateStaticParams` prerenders RU/RO; unsupported root locales are validated at runtime using `notFound()`. The request config does not read headers or cookies. `next/root-params` supports translation access inside `use cache` without relying on request-local `setRequestLocale` state. No persistent cache boundary is added to static JSON unnecessarily; integration was previously checked with a temporary cached page composition and concurrent requests to both locales.

`next.config.ts` uses the stable configuration supported by the pinned Next.js 16.4.6:

- `cacheComponents: true` enables Cache Components, `use cache`, and Partial Prerendering.
- `partialPrefetching: true` follows the [official recommendation](https://nextjs.org/docs/app/api-reference/config/next-config-js/partialPrefetching) for Cache Components. Omitting it retains the older prefetch behavior and logs a warning. Current language links are native anchors, so they do not trigger Next.js link prefetching.
- `poweredByHeader: false` omits the optional `X-Powered-By: Next.js` response header.
- `headers()` sets `Cache-Control: no-store` on `/.well-known/deployment.json`, so IndexNow can compare the deployed release with `.release` without reusing a stale identifier.
- `createNextIntlPlugin()` automatically locates `src/i18n/request.ts` and connects it to next-intl. The locale proxy handles App Router i18n; no Next.js `i18n` config or experimental flags are needed.

Canonical URLs, Open Graph, hreflang, sitemap and generated llms.txt use `/` and `/ro`. Hreflang links are emitted in each page's `<head>` only; the sitemap uses plain sitemap XML without XHTML elements so browsers can display the native XML tree. `src/app/sitemap.ts` defines the sitemap and supplies the same two URLs to the release script. The script serializes a local XML snapshot for IndexNow verification. `src/lib/jsonLd.ts` describes the studio with a localized description, its current address and opening hours, telephone and booking contact, plus a localized service catalog matching the tattoo, permanent makeup, course and correction sections. Prices use MDL/EUR; starting prices and ranges are represented separately from fixed prices. Keep numeric JSON-LD prices in sync with the visible price and course translations. Robots, the public key, release identity checks and production-only submission guards remain intact. Vercel can detect Next.js and use the package build command.

Local commands bind to `localhost`: binding to `127.0.0.1` caused the default-locale proxy rewrite to loop in the installed Next.js version. Open the printed `http://localhost:3000` URL.

## Scripts

- `scripts/next.mjs` — starts Next.js, checks that no `.env` files are present, and prepares the build version.
- `src/lib/config.ts` — the single source of truth for the site domain.
- `scripts/release.mjs` — the deployed version identifier and URL list for IndexNow verification.
- `scripts/indexnow.mjs` — manual IndexNow verification and submission.
- `scripts/indexnow-key.json` — the public IndexNow key, matching the file in `public`.

## IndexNow

The build creates a version identifier in `.release` and runs verification without submitting URLs. The public identifier is available at `/.well-known/deployment.json`.

After deploying the same build, you can run IndexNow manually:

```sh
VERCEL_ENV=production pnpm indexnow --check
VERCEL_ENV=production pnpm indexnow
```

The script verifies the production domain, deployed version, exact contents of the public key, sitemap, and page canonical URLs. Canonical comparison normalizes absolute URLs, treating a bare origin and its root slash as the same URL. Submissions are allowed only to the official IndexNow endpoint; network and API errors do not fail the build.

`.next`, `.release`, `public/llms.txt`, and `public/.well-known/deployment.json` are generated artifacts excluded from Git.
