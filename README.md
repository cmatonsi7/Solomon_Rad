# Solomon Radclyffe Intelligent Solutions: corporate website

React 18 + TypeScript + Vite + Tailwind CSS + React Router + Lucide. Built from the exported Relume site: existing copy, brand blue (`#0B6BE3`), near-black (`#030810`), IBM Plex Sans and the 21 original photos are preserved.

## Local development
```
npm install
cp .env.example .env     # then edit
npm run dev              # http://localhost:5173
```
## Production build and preview
```
npm run build            # type-check, bundle, generate sitemap.xml, robots.txt, 404.html -> dist/
npm run preview
```
## Deployment
`dist/` is a static single-page app. Any static host works if unknown paths rewrite to `/index.html`: `public/_redirects` (Netlify/Cloudflare Pages) and `vercel.json` (Vercel) are included. Set `VITE_SITE_URL` to the live domain **before** building (canonical URLs, Open Graph, sitemap).

## Afrihost (live site: https://www.solrad-int.com)
Hosting is cPanel on server `bontemps.aserv.co.za` (154.0.169.121). Deploys go GitHub → `deploy` branch → cPanel:

1. Every push to `main` runs `.github/workflows/deploy.yml`. It builds the site for www.solrad-int.com and commits the built files, plus `deploy/.cpanel.yml`, to the `deploy` branch.
2. In cPanel, **Git Version Control** has a clone of this repo with the `deploy` branch checked out. **Manage > Pull or Deploy > Update from Remote**, then **Deploy HEAD Commit**, copies the site into `public_html`.

One-time cPanel setup: **Git Version Control > Create**, Clone URL `https://github.com/cmatonsi7/Solomon_Rad.git`, Repository Path `repositories/solrad-site`, then in **Manage** set the checked-out branch to `deploy`.

`deploy/.cpanel.yml` replaces `public_html/assets/` with the new build and copies the other files over; anything else in `public_html` (e.g. `.well-known`) is left alone. Never edit the `deploy` branch by hand.

`public/.htaccess` is copied to the site root. It rewrites unknown paths to `index.html` so deep links work, compresses text files and caches the hashed files in `/assets/` for a year. Its HTTPS and www redirects are commented out: uncomment them once the domain points at the server and SSL is active. Forms send through Web3Forms (key in `src/utils/forms.ts`), so no server code is needed.

## Environment variables (`.env`)
| Variable | Purpose |
|---|---|
| `VITE_BASE` | Sub-path if the site is ever served from a folder; omit (or `/`) for root hosting, as on Afrihost |
| `VITE_SITE_URL` | Public URL incl. sub-path, no trailing slash |
| `VITE_WEB3FORMS_KEY` | Optional override for the Web3Forms access key in `src/utils/forms.ts`. The forms report success only when Web3Forms confirms delivery; on failure they offer the email address. |
| `VITE_SHOW_PLACEHOLDERS` | `false` hides the amber placeholder blocks |

Never put API keys in `VITE_*` variables (they are public). Use a form service with a public form ID, or your own server-side endpoint. The form sends a hidden honeypot and an elapsed-time field; the receiving endpoint should reject honeypot hits, apply rate limiting, and ideally add CAPTCHA (e.g. Turnstile).

## Updating content
- Page copy: `src/data/pageContent.json` (extracted from the original site)
- Solutions, industries, navigation, stats, client names: `src/data/site.ts`
- Technology partners (confirmed only): `src/data/partners.ts`
- Case studies: render `CaseStudyCard` with approved data
- Logo: `src/assets/logo-{sm,md}.webp`; favicon `public/favicon.png`; apple-touch icon and social image `public/og-image.jpg` (all generated from the logo)
- Photos: `src/assets/img/<id>-{sm,md,lg}.webp`
- Careers: team areas, locations, application steps and live vacancies in `src/data/careers.ts`. `roles` is empty by default, so the page shows "No vacancies listed right now" with the talent-network form. Add a role to `roles` and the search/filter list appears automatically.
- Logos: approved logo pack, optimised to WebP in `src/assets/logos/{clients,partners}/` and listed in `src/data/logos.ts` (used on Home, Clients & Projects, Technology Partners and Careers). To add one, drop in a WebP, import it and add an entry.
- New icons: add to `src/components/Icon.tsx`

## Structure
`src/{components,layouts,pages,routes,data,hooks,utils,styles,assets}`. All pages are lazy-loaded.

### UI components (`src/components/ui/`)
Small reusable pieces in the style of 21st.dev (rounded surfaces, soft rings and shadows, icon tiles), written for our Tailwind tokens: `LogoGrid` / `LogoMarquee` (in `components/LogoWall.tsx`) show logos with optical sizing; the marquee pauses on hover and becomes a static list with reduced motion. UI primitives: `Button` (variants primary/secondary/outline/light/ghost, sizes sm/md/lg; renders a router Link, an anchor, or a button; `to="#id"` makes an in-page anchor), `Card` / `cardClass`, `IconChip`, `Badge`, `SectionHeader`, `CTABand`, `Field`, and `cn`. Import from `@/components/ui`. Button looks are defined once as `.btn-*` classes in `src/styles/index.css`.

## Sitemap
```
/  /solutions  /solutions/{video-surveillance, access-control, intrusion-perimeter-detection,
  anpr-car-park-hostile-vehicle-mitigation, screening-scanning, command-control-centers,
  network-infrastructure-data-center-security, audio-visual-communications}
/who-we-are  /who-we-are/{company-story, vision, leadership-board, why-solomon-radclyffe}
/services  /industries  /clients-projects  /technology-partners  /where-we-operate  /careers  /contact
/privacy-policy  /terms-of-use  *(404)
```
URLs match the original site (minus `.html`).

## Content still required (shown as title-only amber placeholders; set `VITE_SHOW_PLACEHOLDERS=false` to hide them)
Verified client logos and permission to name clients; confirmed technology partners and logos; leadership names, titles, bios, photos; fuller company story and vision statement; hub addresses/phones; case studies; technical specifications per solution; live job vacancies for Careers (none listed yet); a careers email address if different from the general one; client permission for the logos shown (confirmed by the site owner); legal text (Privacy/Terms are drafts requiring counsel); confirmation of the original site's "15% CAGR" and "0% debt" claims and the "2 continents" stat (omitted here).

## Known limitations
- Client-side rendered: titles/meta update per route in the browser; for best SEO with crawlers that don't run JS, add prerendering later.
- Unknown URLs show the 404 page but return HTTP 200 on static hosting.
- Images appear AI-generated/stock; confirm provenance and do not present as real projects.
