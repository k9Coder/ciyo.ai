---
status: active
owner: mykka.ai marketing engineering
verified_at: 2026-12-25
sources:
  - layout.tsx
  - page.tsx
  - sitemap.ts
  - robots.ts
  - "blog/[slug]/page.tsx"
  - "solutions/[industry]/page.tsx"
  - he/page.tsx
  - ../lib/i18n.ts
  - ../lib/posts.ts
  - ../components/layout/Header.tsx
  - ../components/layout/Footer.tsx
---

# Marketing Route and Content Reference

The `app/` directory owns public pages, route metadata, sitemap generation, robots configuration, and shared root layout composition.

## Route map

| Route | Source | Notes |
|---|---|---|
| `/` | `page.tsx` | mykka.ai company homepage: hero, one card per product (Pretzel, Nora), shipping log, contact. Holds the `Organization` JSON-LD node that product pages reference by `@id`. |
| `/pretzel` | `pretzel/page.tsx` | Pretzel landing page (the former homepage): hero demo, facts, four-step walkthrough (`PretzelWalkthrough.tsx`, `#video`), how it works, four parts, industries, Discord, CTA. Primary CTA comes from `lib/cta.ts`: "Join the pilot" (`/pricing`) when `NEXT_PUBLIC_PILOT_MODE=true`, otherwise onboarding. |
| `/nora` | `nora/page.tsx`, `../components/hub/WhatsAppMock.tsx` | Nora product page: hero with WhatsApp mock, promo video with a moment list (`public/videos/nora-promo.mp4`, Hebrew: `nora-promo-he.mp4`), skills, weekly dashboard (`../components/sections/NoraDashboard.tsx`, `#dashboard`), setup steps, audiences, "What's new" list, CTA. Nora CTAs come from `noraCta()` / `noraPlanHref()` in `lib/cta.ts`: WhatsApp chat (`+972552817086`) until `NORA_LIVE` in `lib/config.ts` is flipped, then `NORA_URL` (`https://nora.mykka.ai`). |
| `/nora/[business]` | `nora/[business]/page.tsx`, `../components/pages/NoraBusinessPage.tsx` | One page per type of business, in both languages, from `../lib/nora-business.ts`: `barbershops`, `beauty-clinics`, `studios`. A new one also goes in `HEBREW_PATHS` (a test checks) and `public/llms-nora.txt`. |
| `/he`, `/he/nora`, `/he/nora/[business]`, `/he/pretzel`, `/he/product`, `/he/solutions`, `/he/solutions/[industry]`, `/he/pricing`, `/he/security` | `he/**/page.tsx` | Hebrew, right to left. Same page bodies as the English routes. Unknown `/he/*` addresses get the Hebrew 404 (`he/[...missing]`, `he/not-found.tsx`). |
| `/product` | `product/page.tsx`, `../components/product/ProductMocks.tsx` | Four anchored sections (`#extension`, `#desktop`, `#console`, `#assistant`) with illustrative mock-ups, plus the Q&A cards and their FAQPage JSON-LD. |
| `/pricing` | `pricing/page.tsx`, `../components/pages/NoraPricingPage.tsx`, `../components/pages/PricingPage.tsx` | Nora's packages (`../lib/nora-pricing.ts`, also on `/nora#pricing`) while Pretzel is hidden; Pretzel's plans when it is shown. |
| `/solutions` | `solutions/page.tsx` | Links to four supported industry slugs. |
| `/solutions/[industry]` | `solutions/[industry]/page.tsx` | Static params: `healthcare`, `legal`, `fintech`, `engineering`; unknown slugs return 404. |
| `/security` | `security/page.tsx`, `../components/sections/FAQ.tsx` | Security, compliance, data handling, and response-time claims; visible FAQ accordion and matching FAQPage JSON-LD. |
| `/about` | `about/page.tsx` | Company narrative and contact. |
| `/blog` | `blog/page.tsx` | Lists posts from `lib/posts.ts`, newest first. |
| `/blog/[slug]` | `blog/[slug]/page.tsx` | Static params from `lib/posts.ts`; unknown slugs return 404. |
| `/privacy` | `privacy/page.tsx` | Privacy-policy content. |
| `/terms` | `terms/page.tsx` | Terms-of-service content. |
| `/accessibility` | `accessibility/page.tsx` | Hebrew and English accessibility statement. |
| `/robots.txt` | `robots.ts` | Allows all user agents and points to the sitemap. |
| `/sitemap.xml` | `sitemap.ts` | Static route list plus every blog post. |

## Pretzel is hidden

Since 2026-12-14 the site does not offer Pretzel. `NEXT_PUBLIC_SHOW_PRETZEL=true` at build time brings it back. While it is off:

- `/pretzel`, `/product`, `/solutions`, `/about`, `/blog`, `/feed.xml` and `/themis`, with everything under them and their `/he` versions, redirect (temporarily) to the home page of the same language. The list is in `lib/pretzel-paths.ts`.
- `/security` and `/download` stay open for existing Pretzel users, because the console and the desktop app link to them. They are out of the menus and the sitemap, and `noindex`.
- `/privacy` and `/terms` are unchanged.
- The header, footer, home page, default metadata, share image and `/llms.txt` (served from `public/llms-nora.txt`) mention only Nora.

## Structured data

`../lib/nora-jsonld.ts` builds the JSON-LD for the home, Nora, business and pricing pages in both languages, from the same data the pages show.

## Fonts

Fonts are served from `public/fonts`, so builds do not call Google Fonts. `fonts.css` declares them and `../lib/fonts.ts` lists the ones to preload. File names contain a hash of their content because they are cached for a year: when a font changes, rename the file and update both places (`lib/fonts.test.ts` checks this). Keep `public/fonts/LICENSES.txt` in step with the fonts.

## Shared layout and navigation

`layout.tsx` loads the theme fonts (Familjen Grotesk + Geist Mono for light, Public Sans + JetBrains Mono for dark; IBM Plex Sans Hebrew on Hebrew pages) from `fonts.css`, applies global metadata defaults, `ThemeScript`, `Header`, and `Footer`. Colors are design tokens in `globals.css` (same set as `pretzel-console`); light is the default and `data-theme="dark"` on `<html>` switches to dark, persisted in `localStorage` key `mykka-theme`. Use token classes (`bg-surface`, `text-muted`, `bg-btn`, `border-line`, …) instead of hard-coded hex. The header exposes Pretzel, Nora, Product, Pricing, Solutions, Security, Blog, sign-in, and onboarding links. On `/nora` the header swaps Pretzel's Download/Sign in/CTA for Nora's CTA. The footer adds Pretzel, Nora, company, legal, documentation, and solution links.

`lib/config.ts` is the canonical source for the app/console origin. It reads `NEXT_PUBLIC_APP_URL` and defaults to `https://pretzel-console.mykka.ai` (a value without a scheme gets `https://`).

## Languages

English lives at the root and Hebrew under `/he`; the address decides the language, with no cookie or redirect. `lib/i18n.ts` holds the list of pages that exist in Hebrew (`HEBREW_PATHS`) and the helpers built on it.

- Page bodies are in `components/pages/` and take a `locale`. Both languages sit side by side in the component: `t('English', 'עברית')`. Change them together.
- The header switch leads to the same page in the other language, or to that language's home page when there is no translation. On Hebrew pages, links to English-only pages carry a small "EN" mark.
- To translate another page: move its body to `components/pages/`, add the route under `app/he/`, and add its path to `HEBREW_PATHS`. The switch, links, `hreflang` and sitemap follow. A test checks that every listed path has a route.
- Use direction-aware classes (`ms-`, `ps-`, `start-`, `text-start`), never `ml-`, `pl-`, `left-` or `text-left`, in anything shown in Hebrew.
- Pretzel's extension has an English interface, so its warning stays English on the Hebrew pages. Translate it here only after the extension itself is translated.

## Dynamic content

Industry solution content is defined in `lib/industries.ts`. The Hebrew text describes the rules of the guided setup for Hebrew and Israel (`backend/src/onboarding/catalog.ts`), so it is not a translation of the English text. Adding an industry requires updating:

1. `INDUSTRY_SLUGS` and both languages in `lib/industries.ts`;
2. `HEBREW_PATHS` in `lib/i18n.ts`;
3. `sitemap.ts`; and
4. claim evidence in [../CONTENT_CLAIMS.md](../CONTENT_CLAIMS.md).

Blog content is defined in `lib/posts.ts`. Adding a post automatically adds its dynamic page and sitemap entry. The renderer recognizes only `## ` headings and `---` dividers; other Markdown syntax is rendered as paragraph text after bold markers are stripped.

## Metadata and discovery

The root metadata base is `https://mykka.ai`. Pages define their own title and description where needed. `sitemap.ts` contains manually maintained last-modified dates for static pages and uses each post date for blog pages.

When changing page content materially, update the corresponding sitemap date. When changing a claim, update [../CONTENT_CLAIMS.md](../CONTENT_CLAIMS.md) before publication.
