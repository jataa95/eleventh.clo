# eleventh.clo

Website for **Eleventh Clothing** (`@elevenths.clo`), *The Hustler’s Club*, 1st Floor, Los Angeles Mall, Jahi, Abuja.

Built with Next.js (App Router), TypeScript and plain CSS. Editorial layout inspired by tyshahello.win, restyled in the brand’s black, off-white, wine and forest green, with the traced Eleventh wordmark.

## Editing content

Everything you’d want to change lives in **`src/content/site.ts`**: links (Instagram, DM, online store), address, products and prices, cap colourways, the lookbook timeline, the price list and the numbers.

## Media

| Folder | Contents |
| --- | --- |
| `public/img/` | Web-optimised photos used by the site (WebP) |
| `public/video/` | Hero videos: `store.mp4` (desktop and HQ section), `campaign.mp4` (phones), plus posters |
| `photos/`, `videos/`, `screenshots/` | Original files from the Google Drive folder `elevenths.clo` |

The hero plays the landscape store walk-through on wide screens and the portrait campaign film on phones. “Sound off/on” unmutes it.

## Develop

```bash
npm install
npm run dev
```

`npm run build` builds the static site.
