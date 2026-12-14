# mykka.ai in Hebrew: language switch, home, Nora and Pretzel

Status: approved 2026-12-14 (clickable design reviewed by the owner).

## Intent

The site a visitor sees today in English, in Hebrew, one click away. Nora and Pretzel are each shown in Hebrew with their own video or picture.

## What gets built

- `/he`, `/he/nora` and `/he/pretzel`: right-to-left, same sections as the English pages.
- A switch in the header (`עברית` / `English`). It keeps the visitor on the same page. From a page with no Hebrew version it goes to `/he`.
- Nora: the Hebrew promo video on `/he/nora`, the English one on `/nora`, each beside a list of its moments.
- Pretzel: a short four-step animated walkthrough with captions, in both languages. No Pretzel video existed.
- `hreflang` links and sitemap entries for both languages.

## Constraints

- The Pretzel extension's interface is English only. Hebrew pages show its warning in English and say so.
- Examples may only show data the extension really detects. The default policy has no Israeli ID rule, so examples use a card number and an AWS key. (The guided setup does have Israeli rules; see `CONTENT_CLAIMS.md`.)
- Hebrew text makes the same claims as the English text, no more. `CONTENT_CLAIMS.md` covers both.

## Approaches

1. **One root layout, language from the path (chosen).** `LocaleRoot` sets `lang` and `dir` in the served HTML around all content, and an inline script sets them on `<html>` before paint, the way `ThemeScript` handles the theme. Pages stay static and no file moves. Cost: the raw `<html>` tag says `en` until that script runs.
2. **Two root layouts in route groups.** `<html lang="he">` in the raw HTML, but every page moves and 404s need Next's experimental `globalNotFound` flag.
3. **Language from a cookie on the same URLs.** Hebrew pages could not be indexed or shared by link.

English and Hebrew copy sit side by side in the same component (`t('English', 'עברית')`), so a change to one is visible next to the other.

## Not in this change

Hebrew for Product, Solutions, Pricing and Security comes next. Blog and legal pages stay English. Links from Hebrew pages to English-only pages carry a small `EN` mark, which disappears when the page is added to `HEBREW_PATHS`.
