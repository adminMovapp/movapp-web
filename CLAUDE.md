# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository layout

The Astro project lives at the repo root (`package.json`, `astro.config.mjs`, `src/` are top-level). Run all commands from the repo root.

## Commands

All run from the repo root:

```
npm run dev          # astro dev, port 7001 (see astro.config.mjs)
npm run build        # astro build (output: 'server', Netlify adapter)
npm run preview      # astro preview
npm run check        # astro check (type-checking, incl. .astro files)
npm run sync         # astro sync (regenerate .astro/types.d.ts)
npm run format       # prettier --write . (uses prettier-plugin-astro)
```

There is no test suite configured in this repo.

## Architecture

**Movapp** is the marketing/e-commerce site for "El Hack," a digital product sold to users. Astro 5 in SSR mode (`output: 'server'`), deployed to Netlify via `@astrojs/netlify`, with React islands for interactive parts (cart, checkout) and static `.astro` components/pages for everything else.

### Path aliases

Both `astro.config.mjs` (Vite `resolve.alias`) and `tsconfig.json` define the same set of aliases — update both together if adding a new one: `@`, `@components`, `@layouts`, `@pages`, `@styles`, `@assets`, `@hooks`, `@context`, `@utils`, `@api`, `@constants` (tsconfig also has `@sections`, used for `src/sections/*`).

### Page/section split

`src/pages/*.astro` are route entry points; most delegate their body content to `src/sections/<page-name>/*.astro` (e.g. `sections/home/`, `sections/nosotros/`, `sections/tienda/`). `src/components/layout` holds chrome shared across every page (Header, Footer, MenuMobile, preloader, analytics/pixel scripts); `src/components/ui` holds smaller reusable pieces plus the two React islands.

### Progressive enhancement: full design with JS, lightweight HTML without it

Non-negotiable product requirement, implemented in `src/layouts/Layout.astro`: if the browser/bot can run JavaScript, the page looks exactly as designed (Tailwind, AOS animations, colors). If it can't, it serves lean semantic HTML with **100% of the real text/content still present** — only the visual design is gated behind JS, never actual content. `astro.config.mjs` has `tailwind({ applyBaseStyles: false })` to prevent the integration from auto-injecting its own Tailwind `<link>` and bypassing the gating; design stylesheets are imported with the `?url` suffix and manually attached from an inline script in `Layout.astro`, while `src/styles/no-js.css` (scoped under `html.no-js`) is the always-inlined fallback. Full mechanism, verification steps, and pitfalls (already-hit regressions) are documented in the `.claude/skills/Diseño/SKILL.md` skill — read it before touching this or adding new design-only CSS/libraries.

### Mobile-first design standard

Every new section/component is designed and verified on mobile (~375-428px viewport) first, desktop second — unprefixed Tailwind classes describe the mobile layout; `sm:`/`md:`/`lg:` only add desktop refinements, never the reverse. Also covered by the `Diseño` skill.

### SEO content import

New pages/sections are typically implemented from a master SEO/content document (attached to the conversation, not stored in the repo); SEO copy (H1, heading hierarchy, meta title/description, verbatim body copy) is the top priority of the project, ahead of any urge to paraphrase. The `.claude/skills/Importaciones/SKILL.md` skill encodes the exact extraction/mapping/verification process to follow, plus two conventions that apply regardless of a source document: unique `id`s on WhatsApp buttons and contextual `alt` text on content images.

### Performance (Lighthouse / PSI)

Ongoing work driven by user-supplied Lighthouse/PageSpeed Insights screenshots. The `.claude/skills/Rendimiento/SKILL.md` skill documents everything already fixed (`inlineStylesheets: 'always'`, image sizing, `defer`/preconnect, the double-rAF forced-reflow pattern) and — most importantly — a real CLS bug specific to this codebase's no-js/js progressive-enhancement mechanism: an `<Image>` with a `height` prop sized for retina but a much smaller final Tailwind class causes a visible layout jump before Tailwind loads, fixed by pinning the true final size in the component's scoped `<style>` (always inlined, unlike Tailwind). Read it before touching image sizing, third-party scripts, or any Lighthouse-flagged issue — it also covers how to tell whether a new report is against a stale deploy instead of a failed fix.

### Data flow: mobile-app backend as source of truth

There is no local database or CMS. `src/api/api.jsx` calls an external API (`PUBLIC_API_LINK`) that is shared with Movapp's mobile app:
- `getCountries()` / `getPrices(idcountry)` — country list and localized product pricing (`/config/countries`, `/config/prices`).
- `getCountry()` — geolocates the visitor via `PUBLIC_IPAPI_LINK` to auto-select their country/currency.
- `createStripeIntent(payload)` — creates a Stripe PaymentIntent server-side (`/payments/web/stripe/create-intent`).
- `createPreference(payload)` — legacy/alternate payment flow; payload is AES-encrypted client-side via `src/utils/crypto.js` before sending (shared secret, mirrors an encryption scheme used elsewhere in the Movapp ecosystem — not a security boundary, just payload obfuscation to match the existing API contract).

`src/hooks/useConfig.jsx` composes these three calls into one hook (countries → geolocated country → localized prices) used by the shop UI.

### Shop / cart / checkout flow (React islands)

- `src/context/CartContext.jsx` — cart state persisted to `localStorage` (key `cart`), broadcasts `cart:updated` window events so the non-React header badge (in `Header.astro`, vanilla JS) can stay in sync across island boundaries.
- `src/components/ui/ShopIsland.jsx` — mounted as a client island on `tienda.astro`; renders the product grid and a slide-in cart/checkout drawer with steps `cart → form → pay`. Wraps itself in `CartProvider`.
- `src/components/ui/StripeCheckout.jsx` — creates the Stripe PaymentIntent exactly once per checkout session (guarded by a ref) and caches `clientSecret` in the parent so navigating back and forth between the form and pay steps doesn't create duplicate orders/intents. Only invalidated when the cart total changes.
- Cart badge and drawer-open communicate with the React island only through `window` CustomEvents (`cart:open`, `cart:updated`) and `localStorage`, since the header is a static Astro component, not React.

### Config and SEO

`src/utils/config.jsx` is the single source for site config and SEO/meta generation:
- `siteConfigData` — static site metadata (name, urls per environment, social, SEO defaults).
- `getSiteConfig(request)` — resolves environment (`development`/`staging`/`production`) from the request hostname first, falling back to `PUBLIC_SITE_ENV` at build time; derives `siteUrl`, `noIndex`, `robotsContent`, etc. from that.
- `generateSEOTags()` — used by `Layout.astro` for meta tags/OG/Twitter cards.
- `src/pages/env-check.txt.ts` is a diagnostic route that dumps the resolved environment/config as plain text — useful for verifying which environment a given deploy resolved to.
- `public/llms.txt` is a **static, hand-curated file** delivered by the SEO consultant every 2–4 weeks (intro, sections, LLM-oriented titles/descriptions); replace it byte for byte with `cp`. There is no generator: the old `src/pages/llms.txt.ts` endpoint (flat list from `SITE_PAGES` + `PAGE_SCHEMA` descriptions) was removed in Dec 2026 so it cannot shadow the file. Consequences: a new page or blog article does not appear there until an updated file arrives, and its URLs are hard-coded to `movapp.org` on every deploy, stage included. Decided (Dec 2026): it stays manual. No generator, no upload path and no repo access for the consultant; they send the file and the dev team publishes it.

### Schema.org / JSON-LD

`src/utils/schema.js` is the **single file** for the whole structured-data feature, implementing the per-page schema documents P01–P19 (Nov 2026, from the master SEO brief). It holds, in order: `SCHEMA_DATA` (Organization, the `MobileApplication` and the El Hack `Service`), one generator per node type, `PAGE_SCHEMA` (route → what that page emits), and `getPageSchema(pathname, request)`. Every fixed route emits **one `{ "@context", "@graph" }` object** whose nodes carry stable `@id`s (`<url>#webpage`, `#breadcrumb`, `#preguntas-frecuentes`, `/el-hack/#servicio`) and reference each other: each WebPage is `isPartOf` → `/#website` with `publisher` → `/#organization`, and only Home declares Organization/WebSite/app in full.

`Layout.astro` resolves the JSON-LD from `Astro.url.pathname` on its own and serializes it into the `<head>` — **pages declare nothing**. Adding or changing a page's schema means editing only the `PAGE_SCHEMA` entry (fields `name`, `description`, `breadcrumb`, `parents`, `type`, `about`, `faqs`, `service`; one generic builder assembles the graph). Routes absent from that map (`/404`, `/success`…) fall back to an Organization-only graph. A `PAGE_SCHEMA` entry's `name` and `description` double as the page's default `<title>` and meta description (pages no longer pass `title`/`description` to `<Layout>`), so that copy is never written twice. The layout's `schema` prop is the escape hatch for dynamic routes: blog articles pass their own node array, and `/prensa` uses `appendToGraph(getPageSchema(...), videoObjects)`.

Two hard rules: the JSON-LD must exist in the initial SSR HTML (verify with `curl -s <url> | grep -A 30 'application/ld+json'`, never generate it from a React island), and it may only declare what is **visibly on the page**. That second rule is why FAQ copy lives in `src/constants/` (`homeFaqs.ts`, `elhack.ts`, `faqsPage*.ts`, `<app>Faqs.ts`) — those constants render the markup *and* feed the schema, so the two cannot drift. El Hack's `Offer` is `price: "500.00"` MXN with a `UnitPriceSpecification` per 1 "Hack" (P02/P04), `url` → `/tienda/`; if the price changes, move it together with the cost FAQs in `elhack.ts`, `homeFaqs.ts` and `faqsPageMovapp.ts`.

### Site-wide access lock

`src/middleware.ts` can gate every SSR-rendered page for deploys (e.g. stage) that shouldn't be publicly reachable yet. Controlled by two server-only env vars (never `PUBLIC_`-prefixed — the password must never reach the client bundle), shared via `src/utils/siteLock.ts`: `SITE_LOCK_ENABLED` (`'true'`/`'false'`) and `SITE_LOCK_PASSWORD`. When disabled (the default, including local dev), the middleware is a no-op.

When enabled, any request without a valid unlock cookie is redirected (302) to `src/pages/en-desarrollo.astro` — a branded "Próximamente" landing (dark, on-brand purple glow, logo, no header/footer/nav via `Layout`'s `hideChrome` prop) that itself responds `503`/`Retry-After` so crawlers treat it as temporary, not a real page to index (`noIndex` too, belt and suspenders). Its password form posts to `src/pages/verificar-acceso.ts` (deliberately **not** under `/api/*` — that prefix is redirected straight to `netlify/functions/*` in `netlify.toml`, so an Astro endpoint there would never receive the request); on a correct password it sets an httpOnly, `SameSite=Lax`, `Secure` (on https) cookie valid 8 h holding `<expiry>.<HMAC-SHA256(password, expiry)>` (never the password; the expiry is signed, so the server enforces it even if the browser keeps the cookie; changing the password invalidates every cookie) and redirects back to the originally requested path (sanitized to same-origin only, no open redirect). Anything that isn't a well-formed, unexpired token signed with the current password fails closed, as does a missing password. A native `<form method="post">` means the whole flow works with zero JavaScript, consistent with the site's progressive-enhancement rule. Every response while locked carries `no-store` headers (incl. `Netlify-CDN-Cache-Control`) and `Vary: Cookie`.

Three pitfalls, all hit in production (Sept 2026), that shaped the current code:
- **Env vars are read at runtime (`process.env`), never compared through `import.meta.env`.** Astro inlines private vars at build time, and a value of `"true"`/`"false"`/`"0"`/`"1"` becomes a boolean/number literal, not a string: `import.meta.env.SITE_LOCK_ENABLED === 'true'` compiled to `true === 'true'` and the whole middleware was minified to `return next()` on Netlify, so the lock simply wasn't in the deploy.
- **Prerendered pages (the blog) are served from the CDN** (`preferStatic`), bypassing the SSR function. So `astro.config.mjs` enables the adapter's `edgeMiddleware` when `SITE_LOCK_ENABLED=true` at build time: the middleware then runs as a Netlify Edge Function before the CDN on every request. Consequence: **toggling `SITE_LOCK_ENABLED` requires a redeploy**.
- **Astro also runs the middleware while prerendering during the build**, which rendered every `dist/blog/*/index.html` as a redirect stub. The middleware skips `context.isPrerendered` (always `false` in the Edge Function). Side effect: in `astro dev` the blog isn't locked.

It does **not** gate `/api/*` (`netlify/functions/*`, excluded on purpose) nor `/_astro/`, `/img/`, `/js/` and the favicons the landing itself needs. To verify locally with the real runtime, use `npx netlify serve --offline` (reads `.env`), not `astro dev`.

### Security headers

Every response carries CSP, HSTS, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` and `Permissions-Policy` (OWASP ZAP audit, Oct 2026). The **single source of truth is `src/utils/securityHeaders.ts`**, a deliberately pure module (no imports, no `import.meta.env`) that builds the header map from a directives object. It is applied in two places that must say the same thing, and `npm run check:headers` (`scripts/check-security-headers.mjs`, zero deps, Node imports the `.ts` directly) fails if they drift:
- `src/middleware.ts` wraps the site-lock handler and sets the headers on **every** SSR/Edge response (pages, `.ts` endpoints like `robots.txt`, 404/500, the lock's own 302/503). The env wiring (`PUBLIC_API_LINK` origin for `connect-src`, `import.meta.env.DEV` for the Vite HMR websocket and to drop `upgrade-insecure-requests`) lives there, at build time.
- `netlify.toml` `[[headers]]` is a copy for the static files the CDN serves without touching the middleware (prerendered blog, `/_astro`, `/img`, `/js`, favicons). Its CSP omits the API origin on purpose: the file is shared by every deploy context and the only static HTML (blog) has no client-side fetch nor islands.

Pitfall that produced the audit finding: **Netlify does not apply `[[headers]]` to responses from functions or Edge Functions**, only to files from its CDN. The block had existed for weeks with `X-Frame-Options` and ZAP still reported it missing on every SSR page, because the HTML never came from the CDN. Verify with `curl -I` against the real runtime (`npx netlify serve --offline` locally, or stage), never by reading the config. Cloudflare in front of stage adds its own HSTS and `nosniff`; the site sends them anyway because `*.netlify.app` and deploy previews bypass Cloudflare. Known gap: Astro's `trailingSlash` 301 (`/tienda` → `/tienda/`) is produced before the middleware runs, so in SSR-function mode it carries no headers (in Edge mode, with the lock on, it does); harmless, ZAP ignores 3xx at the default threshold.

The CSP is the **pragmatic** variant: explicit host allowlist (GA4, Meta Pixel, Stripe, jsDelivr, Vimeo, the Movapp API) plus `'unsafe-inline'` for `script-src` and `style-src`, because the layout has ~10 `is:inline` scripts (two with per-request `define:vars`), the GA4/Meta inline snippets, Astro's inline island-hydration script and ~60 inline `style=` attributes. That closes "CSP header not set" (ZAP 10038) and knowingly leaves 10055 (unsafe-inline) as an accepted Medium; a strict nonce/hash CSP (Astro `experimental.csp` + refactoring every `define:vars` script to `data-*`) is a separate project. Adding a third-party resource means adding its host to the matching directive in `securityHeaders.ts` **and** `netlify.toml`, then `npm run check:headers`; the module's header comment lists what to add if the LeadConnector chat widget or the YouTube embed come back, and the Google Signals / Stripe anti-fraud hosts that may show up as violations in production. Verify any CSP change in a browser listening for `securitypolicyviolation` on `/`, `/tienda/` (through the Stripe pay step), `/contacto/`, `/prensa/` (play a video) and a blog article; GA4/Meta only exist on stage, so repeat there after deploying.

Three things the same audit surfaced that are **not** fixable from this repo, so a future scan will still list them: HSTS/`nosniff` missing on `/cdn-cgi/*` (Cloudflare's own challenge/email-obfuscation assets, fixed only by enabling HSTS in the Cloudflare dashboard), "Retrieved from cache"/"Re-examine Cache-control" (Netlify CDN `Age` header on public pages, nothing sensitive), and "Suspicious comments" (the word `user` in code comments of `public/js/metaPixel.js` and the layout's inline scripts; informational). The Netlify Image CDN (`/.netlify/images?url=...`) does not receive the `for = "/*"` block, so `netlify.toml` has a dedicated `for = "/.netlify/images"` rule with `nosniff` only; confirm after a deploy whether Netlify honors it there. `ContactoForm.astro` carries `method="post"` because without JavaScript the default GET put the visitor's email in the URL (ZAP "Sensitive Information in URL"); the JS path is unchanged (`preventDefault` + `fetch`). The three PNG favicons `Layout.astro` links (`favicon-32x32`, `favicon-16x16`, `apple-touch-icon`) were generated from the `ico-movapp.ico` artwork so they stop 404ing; replace them if the brand gets a proper square isotype.

Two accepted, documented risks from the same audit: `gtag/js` carries no Subresource Integrity attribute (Google rotates the file and publishes no hashes; the CSP `script-src` is the compensating control, see the comment in `GoogleAnalytics.astro`), and the flag-icons stylesheet from jsDelivr is pinned (`flag-icons@7.5.0`) with an `integrity` hash in `Layout.astro`: bumping the version requires recomputing the hash (`curl -s <url> | openssl dgst -sha384 -binary | openssl base64 -A`), and a mismatch only drops the shop's country flags, never Tailwind.

### Analytics/tracking

Purchases, checkout steps and leads are tracked through both a client-side Meta Pixel (`MetaPixelScript.astro`, `public/js/metaPixel.js`) and a server-side Meta Conversions API call (`netlify/functions/meta-conversion.js`). One call to `window.metaPixel.track(...)` (or `window.metaPixelUtils.trackEvent`) fires **both** legs with a shared `eventID`, which is what lets Meta deduplicate them — see `src/hooks/useMetaPixel.jsx`.

**The Netlify function is the only place that hashes.** It normalizes and then SHA-256s `em`, `ph`, `fn`, `ln`, `zp`, `ct`, `st` and `country`; `fbp`, `fbc`, `client_ip_address` and `client_user_agent` go in plain text because Meta requires that. The browser deliberately sends those values raw over the same-origin POST. **Never add client-side hashing**: the function would hash the hash, and the result matches nobody — match quality would silently drop to zero. Normalization matters as much as the hashing (Meta hashes the normalized value, so `" José "` must become `jose` before hashing); the helpers at the top of the function own that, and `hashData` no longer normalizes on its own. The function also builds `event_time`, `action_source`, `event_source_url`, the client IP (first entry of `x-forwarded-for`) and both `_fbp`/`_fbc` cookies by itself — none of that needs to come from the browser, and a 2023 audit that inspected only the browser→function POST mistook it for the payload Meta receives.

`test_event_code` is gated on `PUBLIC_SITE_ENV !== 'production'`, not on `NODE_ENV`: Netlify forces `NODE_ENV=production` in every build including stage, so the old guard made Test Events unusable on stage. Leaving that code attached in production would route every real conversion into the Test Events pane and out of optimization and attribution, silently. GA4 is wired in via `GoogleAnalytics.astro` (canonical gtag snippet; it also assigns `window.gtag` explicitly because Astro wraps `define:vars` inline scripts in an IIFE). There is **no Google Tag Manager container**: the site used to load `gtm.js?id=GT-…` next to `gtag/js`, which duplicated the same Google tag and let the two instances clobber each other, so it was removed. Every GA4 event from code goes through `pushToDataLayer(event, params)` in `src/utils/dataLayer.js`, which calls `window.gtag('event', …)` — never push plain `{event: …}` objects to `dataLayer`, gtag.js ignores them without GTM. Navigation CTAs are tracked by a single delegated click listener in `Layout.astro`, following the consultant's "Plan de eventos GA4" (Sept 2026): any link to WhatsApp emits `whatsapp_click` (`button_id`, `button_text`, `placement`, `destination_url` without query string, `page_location`); other elements with `data-cta` or `data-destination-type` emit `cta_click` (`cta_name`, `placement`, `destination_type`, `destination_url`, `page_location`); `data-ga-event` overrides the name (app carousel cards emit `app_select` with `app_id`/`app_name`/`app_type`/`list_name`), and `AppHero.astro` emits `app_detail_view` on each app page load. `placement` is a closed catalog (`header|hero|footer|sticky|contenido`) from `data-placement`, else `hero` when `data-section-name="hero"`, else `contenido`. Adding a tracked CTA means adding those attributes, not a script. Never put PII in event params.

Order matters inside that listener: `data-ga-event` is checked **before** the WhatsApp branch. The blog's share block (`BlogArticleShare.astro`) links to `api.whatsapp.com`, so without that precedence a share would be counted as `whatsapp_click` and inflate the main conversion. Its four network links emit `share` through the listener; the native-share button emits its own `share` from the component script, because its `method` (`nativo` vs `copiar_enlace`) is only known at runtime and it must not fire when the user cancels. `app_name` always comes from `APP_NAME_BY_SLUG` in `src/constants/tracking.ts` (display name) with the slug as `app_id`, so the same app never splits into two rows across `app_detail_view`, `app_select`, `whatsapp_click` and `cta_click`. `view_search_results` is emitted by hand from `src/utils/searchWidget.ts` (debounced, deduped): the site search is an overlay that never changes the URL, so GA4's enhanced measurement can never detect it. Both the helper and the listener are no-ops when GA4 is not mounted (`?minimal=1` or no `PUBLIC_GA4_ID`).

### Environment variables

Required at runtime/build time (see `.env`, gitignored): `PUBLIC_API_LINK`, `PUBLIC_IPAPI_LINK`, `PUBLIC_STRIPE_PUBLISHABLE_KEY`, `PUBLIC_KEY_MP`, `PUBLIC_META_PIXEL_ID`, `PUBLIC_GA4_ID`, `PUBLIC_SITE_ENV`, `PUBLIC_SHOW_HEADER_LAYER`, `PUBLIC_SHOW_HEADER_URL`, `PUBLIC_SHOW_PRELOADER`. Netlify function-only (server secrets, not `PUBLIC_`-prefixed so never exposed to the client): `META_ACCESS_TOKEN`, `META_PIXEL_ID`, `META_TEST_EVENT_CODE`, and for `netlify/functions/contact-form.js` (SMTP relay for `ContactoForm.astro`): `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE` (`'true'`/`'false'`), `SMTP_USER`, `SMTP_PASS`, `MAIL_TO`. The mail's `from` reuses `SMTP_USER` (same account), so there's no separate `MAIL_FROM`. Also server-only: `SITE_LOCK_ENABLED` (`'true'`/`'false'`) and `SITE_LOCK_PASSWORD`, read by `src/middleware.ts` to gate every SSR page behind a branded "Próximamente" landing while a deploy shouldn't be publicly visible yet — see the "Site-wide access lock" section below. Also server-only: `PRESS_VIDEOS_API_URL` (base URL only, e.g. `https://api-stage.movapp.com.mx`; the code appends `/videos/press`), the backend list of Vimeo IDs shown on `/prensa`; `src/api/pressVideos.ts` reads it at runtime (`process.env`, same pattern as the site lock), enriches each ID with Vimeo's public oEmbed (title/duration/thumbnail are edited in Vimeo, not here) and caches the result in memory for 5 min. Unset or unreachable → `/prensa` renders only its hero.

Meta Pixel vars (`PUBLIC_META_PIXEL_ID`, `META_PIXEL_ID`, `META_ACCESS_TOKEN`) are empty locally, so nothing is sent from a dev machine. They **are** populated on stage as of Sept 2026, which is how the pixel gets audited there — but stage currently runs `957705906608026`, the pixel intended for production, so its test traffic accumulates in the real pixel. The Astro site is not in production yet (`movapp.org` is still the old WordPress install, on a different pixel), so this has not contaminated live data, but a separate stage pixel should exist before launch — the same split GA4 already has. `Layout.astro` mounts `MetaPixelScript` only when `PUBLIC_META_PIXEL_ID` is truthy, and `metaPixel.js` no-ops `trackEvent`/`trackPageView` until the pixel is initialized. `PUBLIC_META_PIXEL_ID` is inlined at build time, so changing it in Netlify requires a redeploy; the two server vars are read at runtime by the function. The access token is generated in Events Manager → pixel → Settings → Conversions API → "Generate access token".

`PUBLIC_GA4_ID` is also inlined at build time and must be **scoped per Netlify deploy context**: the staging property ID (`G-75VDY1T621`, "Movapp - Staging / QA") in `stage`/`branch-deploy`/`deploy-preview`, the production property ID only in `production`. `stage.movapp.org` and `movapp.org` share the `movapp.org` cookie domain, so a single ID in both would mix their data. `Layout.astro` mounts `GoogleAnalytics` only when the var is truthy.

### Netlify

`netlify.toml` maps `/api/*` requests to `netlify/functions/*` and sets `PUBLIC_SITE_ENV` per deploy context (`production`, `stage`, `branch-deploy`, `deploy-preview` all map to `staging` except the main production context).
