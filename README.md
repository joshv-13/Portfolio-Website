# Josh Visser's portfolio

Next.js site, exported as static files and published to GitHub Pages from `main`:
https://joshv-13.github.io/Portfolio-Website/

## Run it

    npm install
    npm run dev      # http://localhost:3000/Portfolio-Website
    npm run build    # writes the static site to out/

## Change things

| What | Where |
| --- | --- |
| Projects | `src/data/projects/*.mdx` (add `featured: true` to show one on the home page) |
| Experience, publications, awards, skills | `src/data/about.ts` |
| Photos and captions | `src/data/photography.ts` |
| Résumé | `public/Resume_JoshVisser.pdf` |

## Images

Put originals in `media/images`, then run `npm run images`. This writes small WebP copies to
`public/images`, strips their metadata (including GPS location) and updates `src/data/images.json`.
Refer to an image by its original name, e.g. `/Portfolio-Website/images/projects/my-project/photo.png`.
Project card covers are cropped in `scripts/optimize-images.mjs`; add a line there for each new project.

## PDF portfolio

`public/Portfolio_JoshVisser.pdf` is printed from the hidden `/portfolio-print` page, which
summarizes every project (overview, my part and results). After changing a project, run
`npm run pdf` (it builds the site and needs Google Chrome) and commit the new PDF.
