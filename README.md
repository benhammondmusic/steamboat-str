# steamboat-str

Marketing site for a short term rental at 2525 Cattle Kate Circle, Steamboat Springs, CO.

Live at https://first-tracks-4306.netlify.app. Built with Next.js (App Router), TypeScript, and Tailwind v4. Deploys to Netlify.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Filling in the real content

Two places, no component edits needed.

**Listing facts** live in `src/data/property.ts`, originally sourced from the iTrip
listing (management has since moved to Guesty) and the MLS record for unit 4306. Anything still set to `TODO` renders as a loud amber
badge on the page, so unfilled fields are obvious in review rather than silently
shipping as blanks. Still open:

- Nothing in the data. Direct booking (Guesty), Airbnb, and Vrbo are all wired up.
- Our own winter photos of the condo. The winter block currently uses generic
  Steamboat stock.

Drive times are approximate. The Steamboat area copy (skiable acreage, summer
activities) is general knowledge rather than listing fact, so give it a read before
launch.

**Photos** live in `public/images` and come from the old iTrip listing, whose image CDN
still served them as of December 2026:

```bash
./scripts/fetch-listing-photos.sh
```

The script holds the mapping from iTrip's filenames to ours, and resizes for the
web. Every current photo was shot in summer. The gallery reads paths from the
`gallery` array in `property.ts`.

## Deploy

Netlify builds from `netlify.toml` on every push to `main`. The site is a static
export (`output: "export"`, published from `out`), because Netlify's Next runtime
does not support Next 16.
