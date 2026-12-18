# Build Prompt — Solomon Radclyffe Homepage

Paste this into a coding model with `SOLOMON-RADCLYFFE-DESIGN.md` attached, or use it standalone.

---

Redesign the homepage of **Solomon Radclyffe Intelligent Solutions**, an enterprise security systems integrator founded in the UAE in 2007, operating across the Middle East, Africa and Eastern Europe, with offices in the UAE and Zimbabwe. They consult, design, install, integrate and maintain surveillance, access control, detection, screening, command-and-control, network and AV systems for airports, banks, energy sites, towers, campuses and construction projects.

The existing site is React + Vite + Tailwind + shadcn, deployed to Afrihost at the domain root (www.solrad-int.com), so the Vite base is `/`. **Reskin it in place.** Keep the routing, the interior pages and the optimised WebP assets. Do not rebuild from scratch and do not rewrite the copy — the existing copy is good and should be reused verbatim.

## Direction

**Control room.** Dark instrumentation surfaces, hairline geometry, signal blue. The site currently looks like the shadcn starter: white page, IBM Plex Sans throughout, blue button with a drop shadow, thirteen identical stacked sections, no motion. Replace that with something that looks like the systems this company sells.

## The signature — the single most important constraint

**Every card, stat, panel and section edge is defined by a 1px hairline — never a fill, never a shadow — on strict 0px-radius geometry.**

- **No border radius anywhere.** Set `borderRadius` in `tailwind.config` to `{ none: '0px', full: '9999px' }` and nothing else, so rounding a card is not possible by accident. The only round things on the page are status dots.
- **No box-shadows.** None. Delete the shadcn button shadow.
- **No filled card backgrounds.** A card is its hairline plus its contents. To separate a card from its section, brighten the hairline — do not fill it.
- **No gradients** except the hero scrim and the marquee edge fades.
- **Hover brightens hairlines.** Cards do not lift, scale, shadow or translate on hover. The hairline goes from `--line` to `--line-active`, 200ms.

Do not round the cards. Do not add shadows. This squareness and the hairline are the identity of the design.

## Tokens

Put all of these on `:root` as CSS custom properties and map them into `tailwind.config` under `theme.extend.colors`. **No colour or effect may appear inline anywhere in the build** — if you need a value, add it here first.

```css
:root {
  /* surfaces */
  --ink: #07090D;
  --ink-raised: #0D1117;
  --ink-deep: #04050A;
  --paper: #FFFFFF;
  --paper-tint: #F4F6F9;

  /* signal */
  --signal: #0B6BE3;
  --signal-bright: #3B93FF;
  --signal-dim: rgba(11, 107, 227, 0.18);
  --signal-wash: rgba(11, 107, 227, 0.06);

  /* lines — always exactly 1px */
  --line: rgba(255, 255, 255, 0.10);
  --line-active: rgba(59, 147, 255, 0.55);
  --line-light: rgba(7, 9, 13, 0.12);
  --line-light-active: rgba(11, 107, 227, 0.50);

  /* text */
  --text-on-dark: #E8ECF2;
  --text-on-dark-mute: #8A93A3;
  --text-on-light: #07090D;
  --text-on-light-mute: #4A5261;
}
```

Hero scrim: `linear-gradient(90deg, #07090D 0%, rgba(7,9,13,0.92) 38%, rgba(7,9,13,0.25) 72%, rgba(7,9,13,0) 100%)`
Marquee fade: `linear-gradient(90deg, var(--ink-deep) 0%, transparent 12%, transparent 88%, var(--ink-deep) 100%)`

## Type

IBM Plex Sans (400, 500, 600) and IBM Plex Mono (400, 500) from Google Fonts.

H1 72px/500/−0.04em/1.04 · H2 44px/500/−0.03em/1.12 · H3 20px/500 · lead 19px/400/1.55 · body 16px/400/1.65 · stat numeral 76px/500/−0.04em with `tabular-nums` · micro-label IBM Plex Mono 11px/500 uppercase/0.14em.

Micro-labels are `--signal` on dark, `--text-on-light-mute` on light.

Mobile ≤768px: H1 40px, H2 30px, stat 48px, lead 17px. Micro-labels stay 11px.

## Layout

Max width 1280px, 24px gutters (20px mobile). Section padding 136px desktop, 72px mobile. Baseline unit 4px.

**Run a visible 1px vertical hairline down the left and right edges of the content column through every section** — `--line` on dark, `--line-light` on light. This schematic frame ties the page together. Hide it below 768px.

## Components

**Eyebrow** — a 5px `--signal` square, a 24px hairline, then the mono micro-label. No pill, no fill.

**Primary button** — solid `--signal` rectangle, white text, 0px radius, 16px/28px padding, no shadow, with a 52px square white tile flush on its right edge holding a `↗` in `--signal`. Hover swaps both: body white with `--signal` text, tile `--signal` with a white arrow. 200ms.

**Ghost button** — transparent body with a 1px `--line` hairline and a matching hairline tile. Hover raises the hairline to `--line-active` and the label to white.

**Hairline card** — 1px `--line`, no fill, no radius, 32px padding, optional mono index `01`–`08` in the corner. Hover → `--line-active`.

**Status dot** — 8px `--signal-bright` circle with a `0 0 0 4px --signal-dim` halo.

**Stat block** — mono label, oversized numeral, 1px top hairline, two-line caption. Counts up on scroll.

## Sections, top to bottom

Rhythm must alternate: dark → dark → light → dark → light → dark → dark. The dark sections carry the argument; the light ones are relief.

1. **Nav, sticky.** Transparent over the hero with reversed logo and white links. Past 80px scroll it becomes `--ink` at 94% opacity with a bottom hairline and compresses 88px → 64px over 240ms. Left logo, centre Solutions · Industries · Services · Technology · Company, right ghost "Request support" + primary "Speak to an Expert". Below 1024px: hairline hamburger, full-height dark slide-in panel, links at 28px staggered 40ms, focus trapped, closes on Escape.

2. **Hero, dark, full-bleed.** The control-room photograph at 92vh with the scrim over it left to right. Left column at 54%: a dark badge with a status dot and the mono label `OPERATING SINCE 2007 · UAE · ZIMBABWE`; the H1 *Complete peace of mind, built on integrated security* across three lines; the existing turnkey/lifecycle lead paragraph; primary "Explore Solutions" beside ghost "Speak to an Expert". Right column: three stacked hairline cards over the photo on `--signal-wash`, each with a mono index, a title and two lines — *Single accountable integrator* / *Contracted SLAs and lifecycle support* / *Eight disciplines, one platform*. Bottom edge: a full-width hairline with a mono strip reading `MIDDLE EAST · AFRICA · EASTERN EUROPE` and a scroll cue on the right.

3. **Trust band, `--ink-deep`, straight after the hero.** Centred mono `SELECTED CLIENTS`, then one infinite marquee of the 15 client logos at 32px, white at 45% opacity going to 100% on hover, both ends masked by the fade, 60s linear, pause on hover. One line beneath: *Aviation, banking, energy, education and technology.* These names are the most persuasive asset on the site — they must appear before anything asks the visitor to read.

4. **Who we are, `--paper`.** Two columns. Left: the maintenance-workers photo with two hairline stat blocks overlaid on its lower-left (`2007 / Founded in the UAE`, `2 / Offices, UAE and Zimbabwe`). Right: eyebrow, H2 *Your trusted advisor for smarter security*, the existing paragraph, then Consult / Integrate / Support as hairline-separated rows with mono indices, and a primary "Who we are" button.

5. **Solutions, `--ink` — the centrepiece.** Split header: eyebrow + H2 *Eight integration disciplines, one accountable integrator* left; paragraph + ghost "All solutions" right. Below, a 4×2 grid of hairline cards with collapsed shared borders so the grid reads as one ruled table, not eight floating boxes. Each card: mono index `01`–`08`, a 24px inline-SVG line icon in `--signal` at 1.5px stroke, a 20px title, a three-line description in `--text-on-dark-mute`, a bottom hairline, then mono `EXPLORE →` whose arrow slides 6px right on hover. Hover brightens the hairline and the icon. 2 columns at 1024px, 1 at 640px. Use the existing eight disciplines and their copy.

6. **Industries, `--paper-tint`.** The seven industries as full-width accordion rows: closed shows mono index, 24px title and a thin `+` in `--signal`, with a `--line-light` divider; open turns the `+` to `×` and expands the description over 320ms. First open by default. `button` with `aria-expanded` and `aria-controls`. Ghost "All industries" bottom-right.

7. **Services, `--ink`, photo-split.** Left half the camera-technician photo bleeding to the section edge; right half eyebrow, H2 *Design, install, maintain*, the intro line, the three service lines as hairline-separated rows with mono indices, and a primary "Our delivery process".

8. **Reliability, `--ink-raised`.** Centred: eyebrow `RELIABILITY`, H2 *Reliability today. Performance tomorrow.*, the DLP/SLA paragraph, and three hairline stat blocks — `1 / Year defects liability period`, `50+ / Years of combined board experience`, `3 / Maintenance contract tiers` — counting up on scroll.

9. **Technology, `--paper`.** Eyebrow, H2 *Designed around proven technology*, the vendor-neutrality paragraph, ghost "Technology approach". Then the 35 vendor logos as **two** marquees running in opposite directions, grayscale at 55% opacity, full colour on hover, 80s, faded at both ends, pause on hover.

10. **Engineering, `--ink`.** Server-room photo right. Left: eyebrow `ENGINEERING`, H2 *Systems are only as good as the team behind them*, and the three existing bullets as rows with a `--signal` hairline check-**square** (not a circle) and a divider between each.

11. **Routes, `--ink-deep`.** H2 *Talk to the team that will deliver it* plus the intro line, then three hairline cards — Speak to an expert / Request support / Join our team — each with a mono index, title, two lines and a `→`.

12. **Final CTA, full `--signal` surface.** The only section that fills with the brand blue, which is why it lands. White H2 *Request a consultation*, the existing line, a white-bodied primary button with a `--signal` arrow tile, the email as a mono link, and a 1px white hairline frame inset 24px.

13. **Footer, `--ink-deep`.** Reversed wordmark at ~96px, the two-line tagline, email as a mono link. Three link columns: Solutions, Company, Explore. Hairline divider, then a bottom bar with copyright left and `UAE · ZIMBABWE` right, both mono.

## Motion

IntersectionObserver reveals: fade in plus 20px rise, 600ms `cubic-bezier(0.16, 1, 0.3, 1)`, 80ms stagger between siblings, firing once at 15% visibility. Counters: 0 → value over 1400ms ease-out with `tabular-nums` so widths don't jump. Nav compress 240ms. Mobile panel slide 320ms, links staggered 40ms. Card hover 200ms. Arrow slide 6px/200ms. Accordion height and opacity 320ms. Client marquee 60s linear; vendor marquees 80s linear in opposite directions; all paused on hover.

Build every marquee as a duplicated track — render the content twice inside an `overflow: hidden` wrapper and translate −50% — so the loop is seamless with no visible reset.

**`prefers-reduced-motion: reduce` disables all marquees, reveals and counters.** Revealed elements render at final state, counters render final values, marquees become a static wrapped grid.

## Accessibility

Visible focus ring on everything interactive: 1px `--signal-bright` with 2px offset, never `outline: none` without a replacement. Semantic `header`/`nav`/`main`/`section`/`footer`, exactly one `h1`. Keep every existing descriptive alt text — the current site does this well, do not regress it. Marquee duplicate tracks are `aria-hidden`, with the real list exposed once. Mobile nav traps focus and closes on Escape. Verify `--text-on-dark-mute` on `--ink` holds ≥ 4.5:1 for body copy.

## Technical

All icons as inline SVG at 1.5px stroke using `currentColor` — no icon fonts, no rasters. Lazy-load everything below the fold; the hero photo is eager with `fetchpriority="high"`. Change the `theme-color` meta from `#ffffff` to `#07090D`. The site is served from the domain root: never set `VITE_BASE` and never hardcode a `/Solomon_Rad/` prefix. The existing logo is a light-theme WebP with no reversed version — set the wordmark in IBM Plex Sans 500 for the nav and footer until a reversed mark is supplied.

## Deliverable

The reskinned homepage, building and running, with the token layer and shared components factored so the interior routes can adopt them next. Flag anything in this brief that conflicts with the existing component structure rather than silently working around it.
