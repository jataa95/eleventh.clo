# eleventh.clo

Website for **Eleventh Clothing** (`@elevenths.clo`), *The Hustler’s Club*, 1st Floor, Los Angeles Mall, Jahi, Abuja.

Built with Next.js (App Router), TypeScript and plain CSS. Editorial layout inspired by tyshahello.win, restyled in the brand’s black, off-white, wine and forest green, with the traced Eleventh wordmark.

## Shop

| Page | What it does |
| --- | --- |
| `/` | Landing page with three featured pieces |
| `/shop` | Full catalogue with category filters and price sort |
| `/shop/[slug]` | Product page: gallery, colour and size pickers, quantity, add to bag, save |
| `/saved` | Items the shopper has hearted |
| `/checkout` | Contact and delivery details, order summary, payment |

The bag, saved items and recent orders are kept in the shopper’s browser (localStorage), so they survive reloads and stay in sync across tabs. There is no database yet.

### Payments

- **With Paystack:** set `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` (for example in Vercel’s environment variables) and checkout opens Paystack for card, transfer or USSD payment of the subtotal.
- **Without a key:** “Place order” creates an order number and a ready-to-paste summary the shopper sends to `@elevenths.clo` on Instagram, and the team confirms and takes payment by transfer.

Delivery fees aren’t set on the site; delivery orders say the fee will be confirmed.

## Editing content

- **Products, prices, colours, sizes, photos:** `src/content/products.ts`. Add an entry and it appears in the shop, product page, bag and checkout.
- **Everything else** (links, address, homepage copy, lookbook, caps, price list, numbers): `src/content/site.ts`.
- **Featured pieces on the homepage:** the `FEATURED` list in `src/components/Sections.tsx`.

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
