# Solomon Radclyffe

React + Vite + Tailwind + shadcn. Deploys to Afrihost (www.solrad-int.com, domain root) from `main` via `.github/workflows/deploy.yml`.

## Current work
Reskinning to the "control room" direction. The spec is `docs/SOLOMON-RADCLYFFE-DESIGN.md`.
Read it before changing any component. It is authoritative over anything in this file.

## Non-negotiable
- No border radius. `tailwind.config` exposes only `none` and `full`. Never add a radius scale back.
- No box-shadows anywhere.
- Cards are a 1px hairline plus contents. Never a fill, never a shadow.
- No colour or effect inline. If a value is needed, add it to the `:root` token block first.
- Hover brightens hairlines. Cards never lift, scale or translate.
- Copy is final — reuse the existing strings verbatim, do not rewrite them.
- The site is served from the domain root, so the Vite base is `/`. Never set
  `VITE_BASE` and never hardcode a `/Solomon_Rad/` prefix — that was the old
  GitHub Pages path and it breaks every asset URL on the live site.

## Commands
- `npm run dev`
- `npm run build`