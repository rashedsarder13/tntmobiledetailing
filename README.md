# TNT Mobile Detailing website

Marketing site for TNT Mobile Detailing, a mobile auto detailing business in Texarkana, TX.
Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · lucide-react.
The whole site is a single prerendered page with sections for hero, services, about, gallery, mobile experience,
vehicles, reviews, service area, booking and a final call to action.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
npm run lint
```

Set the live domain before deploying so canonical URLs, Open Graph tags, the sitemap and structured data are correct:

```bash
# .env.local or your host's environment settings
NEXT_PUBLIC_SITE_URL=https://www.your-domain.com
```

## Where the content lives

| What | File |
| --- | --- |
| Phone, hours, service areas, Facebook/Yelp/Maps links | `src/content/business.ts` |
| Services, vehicle types, booking-form options | `src/content/services.ts` |
| Gallery photos and **real before/after pairs** | `src/content/gallery.ts` |
| **Real customer reviews** | `src/content/reviews.ts` |
| Photos | `src/assets/photos/` |
| Logo files (original upload, cut-out, sticker version) | `src/assets/brand/` |
| Favicon, Apple icon, social share image | `src/app/icon.png`, `apple-icon.png`, `opengraph-image.jpg` |

### Adding real before & after photos

1. Put both photos in `src/assets/photos/work/` (JPG, roughly 1600px wide, same framing for before and after).
2. Import them at the top of `src/content/gallery.ts` and add an entry to `beforeAfterPairs`.
3. The gallery automatically switches its heading to "Before & After" and shows draggable comparison sliders
   (mouse, touch and keyboard accessible) above the photo grid.

Only add genuine TNT Mobile Detailing jobs to this list.

### Adding reviews

Copy reviews word-for-word from Facebook, Google or Yelp into `src/content/reviews.ts`, with the reviewer's name as
shown publicly, the star rating if the platform shows one, and a link to the source. The Reviews section shows review
cards as soon as the list has entries. Until then it links visitors to the live review pages.

## How booking works (no backend)

The booking form validates the visitor's details, then builds a pre-filled appointment request the visitor sends
themselves: **Send as Text** (opens their messaging app to TNT's number), **Send on Messenger** (copies the request
and opens TNT's Messenger chat), **Copy Request**, or **Call Instead**. Nothing is stored or sent by the website, so
there is nothing to host or secure. To receive form submissions by email later, add a Server Action or a form service
in `src/components/ui/BookingForm.tsx`.

## Before launch: confirm with the owner

These details came from public listings (Yelp, Yahoo Local, MapQuest, HomeAdvisor, the Facebook page title) and should
be confirmed before the site goes live:

- [ ] Phone number **(903) 691-4647**
- [ ] Hours: **Monday–Friday 8:00 AM–4:30 PM**, closed weekends
- [ ] Service areas: **Texarkana, TX** and **Nash, TX** (add any others the owner covers)
- [ ] Services: full detail, interior, hand wash & wax, exterior pressure washing, rock chip repair, RVs/boats/campers
- [ ] "Self-contained: we bring our own water and power" (from the business's own listing description)
- [ ] Whether to add an email address, and whether any packages or prices should be published
- [ ] Real before/after photos and reviews (see above)

## Photography

Photos in `src/assets/photos/` are stock photography from [Pexels](https://www.pexels.com/license/) (free for
commercial use, no attribution required). They are illustrative, not TNT's own jobs, and the gallery says so. Replace
them with TNT's own photos where possible: same filenames, or update the imports in `src/content/*`.
