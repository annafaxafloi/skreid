# Skreið website

Static site for skreid.is, built with [Astro](https://astro.build). No WordPress, no plugins, no database.

## Everyday changes

All content lives in two files. Edit them and redeploy (or push to GitHub if auto-deploy is set up).

| What | File |
|---|---|
| Opening hours, happy hour, chef's choice, address, phone, booking and gift card links, the four dishes on the homepage | `src/data/site.json` |
| Food menu, drinks, wine list | `src/data/menu.json` |
| Colors and fonts | `src/styles/global.css` (the `:root` block at the top). Fonts are Playfair Display (headings) and Inter (text), loaded from Google Fonts in `src/layouts/Base.astro`. To change a font, update both places. |

Tips:
- Prices are plain text, so write them exactly as they should appear (`2.250`, `1.900 / 8.490`).
- To remove a dish, delete its whole `{ ... }` line, and check that the line before it still ends with a comma if more items follow (and that the last item in a list has no trailing comma).
- `hours.days` uses numbers: 0 = Sunday, 1 = Monday ... 6 = Saturday. The "Opið í dag" box on the homepage uses these.

## Photos

Drop photos into `src/assets/photos/`, named after the slot they fill:

| File name | Where it shows |
|---|---|
| `hero.jpg` | Big photo at the top of the homepage |
| `padron.jpg`, `kroketta.jpg`, `lifrafraud.jpg`, `grisakinnar.jpg` | The four dishes on the homepage (match the `photo` field in `site.json`) |
| `barinn.jpg` | Full-width photo of the bar on the homepage |
| `gjafabref.jpg` | Gift card section |
| `crudo.jpg` | Banner at the top of the menu page |

`.jpg`, `.png`, `.webp` and `.avif` all work. Full-size camera files are fine: the build resizes and compresses them to WebP automatically. Until a photo exists, a labelled placeholder shows instead. To swap a photo, replace the file with a new one of the same name.

If a crop cuts off the wrong part of a photo, change its `position` in the page file (e.g. `position="center 30%"` keeps more of the top).

To add a photo to a new dish on the homepage, give it a `photo` name in `site.json` and add an image with that name.

## Running it locally

Needs Node.js 22 or newer.

```bash
npm install
npm run dev      # live preview at http://localhost:4321
npm run build    # builds the finished site into dist/
```

## Publishing

**Option A, Cloudflare Pages (recommended, free):** put this folder in a GitHub repository, connect it in Cloudflare Pages with build command `npm run build` and output folder `dist`. Every change pushed to GitHub goes live in about a minute. Then point skreid.is at Cloudflare.

**Option B, Hostinger:** run `npm run build`, zip the *contents* of `dist/` (not the folder itself), upload the zip in hPanel's File Manager and extract it.
- Test first on a subdomain (e.g. `nytt.skreid.is`). In that copy's `.htaccess`, uncomment the `X-Robots-Tag` line so Google doesn't index the test site.
- To go live: back up `public_html` (download it as a zip), clear it, then upload and extract the new build there.
- `dist/` includes a hidden `.htaccess` file (https redirect, 404 page, caching). Uploading a zip and extracting it keeps it; dragging files one by one can skip it.
- Website files and email are separate on Hostinger, so replacing the site does not touch skreid@skreid.is.

## Pages

Every page exists in Icelandic and English. The English pages live under `/en/` and use the same data files: dishes have their English text in `en`, and fields ending in `En` in `site.json` hold the English versions. Interface text (buttons, headings) is in `src/i18n.ts`.

- `/en/` and `/en/menu/` are the English homepage and menu.

- `/` homepage (`src/pages/index.astro`)
- `/menu/` menu with Food / Drinks / Wine tabs (`src/pages/menu.astro`). The URL is the same as on the old site, so existing links and Google results keep working. `/menu/#vin` opens the wine tab directly.

Layout pieces live in `src/components/` (header, footer, photo slot, today's hours) and `src/layouts/Base.astro` (page shell, SEO tags, and Google's restaurant info with opening hours).

## Logos and icons

- The original logo files are in `brand/` (red, cream, white and black versions of the wordmark and the S icon).
- The site uses trimmed copies in `src/assets/logo/`: the red wordmark in the header, the cream wordmark and icon in the footer.
- `public/` holds the browser tab icons (`favicon-32.png`, `favicon-192.png`), the phone home-screen icon (`apple-touch-icon.png`, `icon-512.png`) and `og-image.jpg`, the picture that shows when someone shares the link on Facebook, Messenger or Slack.

## Search engines and AI assistants

All of this is generated from `site.json` and `menu.json`, so it updates itself when you edit them and rebuild.

- **Structured data** (in every page's `<head>`): the restaurant (address, hours, phone, booking link, happy hour, chef's choice, gift cards) and, on `/menu/`, the full menu with every dish, price and vegan/vegetarian tag. Code: `src/lib/schema.ts`.
- **`/llms.txt`**: a plain-text summary with key facts, hours and the full menu, written for AI assistants like ChatGPT, Claude and Perplexity.
- **`/sitemap.xml`**: the list of pages for Google and Bing. Add new pages in `src/pages/sitemap.xml.ts`.
- **`/robots.txt`**: allows all search engines and AI crawlers.
- **Titles and descriptions**: `metaDescription` in `site.json` is the text under the link in Google results. Keep it under about 155 characters.
- The menu tabs keep all three lists in the page itself (only hidden visually), so crawlers that don't run JavaScript still see the whole menu.

Test tools after going live:
- Google Rich Results Test: https://search.google.com/test/rich-results
- Schema validator: https://validator.schema.org
