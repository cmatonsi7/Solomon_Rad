# Solomon Radclyffe — Design Brief

**Project:** Solomon Radclyffe Intelligent Solutions — homepage redesign
**Current build:** React + Vite + Tailwind + shadcn, deployed to Afrihost at the domain root (www.solrad-int.com). Vite base is `/`.
**Scope of this brief:** visual system + homepage. Interior routes (`/solutions/*`, `/industries`, `/services`, `/technology-partners`, `/careers`, `/contact`) inherit the same tokens and components.
**Direction:** Control room — dark instrumentation surfaces, hairline geometry, signal blue.

---

## 1. The signature

**Every card, stat, panel and section edge is defined by a 1px hairline — never a fill, never a shadow — on strict 0px-radius geometry.**

This is the whole identity. It reads like a schematic, a VMS overlay, a control-room console. It is the one thing that must survive every other decision.

Hard constraints:

- **No border radius anywhere.** Not on cards, not on buttons, not on inputs, not on images. The only exceptions are status dots and avatar circles, which are perfect circles.
- **No box-shadows.** Not on cards, not on hover, not on the nav. Depth comes from hairline brightness and surface value only.
- **No filled card backgrounds that differ from their section.** A card is its hairline plus its contents. If a card needs to separate from its section, raise the hairline — do not fill it.
- **No gradients** except the two explicitly specified (hero scrim, trust-band edge fades).
- Hairlines are the interactive surface. Hover does not lift, scale or shadow a card — it brightens the card's hairline from `--line` to `--line-active`.

The current site has 0px cards with 10px buttons and a blue drop-shadow on the primary button. Both go.

---

## 2. Design tokens

Every colour and effect used anywhere in the build must appear in this table. Nothing inline.

### Surfaces

| Token | Value | Use |
|---|---|---|
| `--ink` | `#07090D` | Primary dark surface — page background for dark sections |
| `--ink-raised` | `#0D1117` | Nested panel inside a dark section |
| `--ink-deep` | `#04050A` | Footer, trust band |
| `--paper` | `#FFFFFF` | Light relief sections |
| `--paper-tint` | `#F4F6F9` | Alternate light section |

### Signal

| Token | Value | Use |
|---|---|---|
| `--signal` | `#0B6BE3` | Primary accent (inherited brand blue) |
| `--signal-bright` | `#3B93FF` | Hover state, active hairline, link hover |
| `--signal-dim` | `rgba(11, 107, 227, 0.18)` | Hairline tint on dark |
| `--signal-wash` | `rgba(11, 107, 227, 0.06)` | Faint panel wash where a surface genuinely must read as filled |

### Lines

| Token | Value | Use |
|---|---|---|
| `--line` | `rgba(255, 255, 255, 0.10)` | Default hairline on dark |
| `--line-active` | `rgba(59, 147, 255, 0.55)` | Hover / focus hairline on dark |
| `--line-light` | `rgba(7, 9, 13, 0.12)` | Default hairline on light |
| `--line-light-active` | `rgba(11, 107, 227, 0.50)` | Hover / focus hairline on light |

All hairlines are exactly `1px`. Never 2px, never a ring, never an outline offset.

### Text

| Token | Value | Use |
|---|---|---|
| `--text-on-dark` | `#E8ECF2` | Body copy on dark |
| `--text-on-dark-mute` | `#8A93A3` | Secondary copy on dark |
| `--text-on-light` | `#07090D` | Headings and body on light |
| `--text-on-light-mute` | `#4A5261` | Secondary copy on light |

### Scrims and fades

| Token | Value | Use |
|---|---|---|
| `--hero-scrim` | `linear-gradient(90deg, #07090D 0%, rgba(7,9,13,0.92) 38%, rgba(7,9,13,0.25) 72%, rgba(7,9,13,0) 100%)` | Hero photo overlay, left to right |
| `--marquee-fade` | `linear-gradient(90deg, var(--ink-deep) 0%, transparent 12%, transparent 88%, var(--ink-deep) 100%)` | Masks both ends of every marquee |

---

## 3. Typography

**Families** — IBM Plex Sans (400, 500, 600) and IBM Plex Mono (400, 500). Both from Google Fonts. Same superfamily, so the mono labels read as part of the system rather than a borrowed accent.

| Role | Spec |
|---|---|
| H1 | 72px / 500 / −0.04em / line-height 1.04 |
| H2 (section) | 44px / 500 / −0.03em / line-height 1.12 |
| H3 (card title) | 20px / 500 / −0.01em |
| Lead paragraph | 19px / 400 / line-height 1.55 |
| Body | 16px / 400 / line-height 1.65 |
| Stat numeral | 76px / 500 / −0.04em, tabular-nums |
| Micro-label | IBM Plex Mono 11px / 500 / uppercase / letter-spacing 0.14em |

Micro-labels are `--signal` on dark surfaces and `--text-on-light-mute` on light ones.

Mobile (≤ 768px): H1 → 40px, H2 → 30px, stat numeral → 48px, lead → 17px. Micro-labels do not shrink.

---

## 4. Layout

- Max content width **1280px**, 24px side gutters, 20px on mobile.
- Vertical section padding **136px** desktop, **72px** mobile.
- **A visible 1px vertical hairline runs down the left and right edges of the content column through every section**, in `--line` on dark and `--line-light` on light. This is the schematic frame that ties the whole page together. It does not appear on mobile.
- Baseline spacing unit 4px. All internal spacing is a multiple.

---

## 5. Components

### Eyebrow label
Mono micro-label preceded by a 5px square of `--signal` and a 24px horizontal hairline. No pill, no background fill.
`▪ ——— SOLUTIONS`

### Button — primary
Solid `--signal` rectangle, white text, 0px radius, 16px vertical / 28px horizontal padding, no shadow. An attached 52px square tile sits flush on the right edge, filled white, containing a `↗` in `--signal`. On hover the two colours swap: body goes white with `--signal` text, tile goes `--signal` with a white arrow. Transition 200ms ease.

### Button — ghost
Transparent body, 1px `--line` hairline, `--text-on-dark` label, matching attached square tile with a hairline instead of a fill. Hover raises the hairline to `--line-active` and the label to white.

### Hairline card
The base unit. 1px `--line` border, no fill, no radius, 32px padding. Hover → `--line-active`, 200ms. Optionally carries a mono index in its top-right corner (`01`–`08`) in `--text-on-dark-mute`.

### Status dot
8px circle in `--signal-bright` with a soft 0 0 0 4px `--signal-dim` halo. Used in the hero badge and beside live-sounding claims (contracted SLAs, 24/7 monitoring).

### Stat block
Mono micro-label above, oversized numeral, 1px top hairline, two-line caption below in `--text-on-dark-mute`. Numerals count up on scroll.

---

## 6. Section-by-section

Rhythm alternates deliberately: **dark → dark → light → dark → light → dark → dark**. The dark sections are the argument; the light ones are breathing room.

### 1. Nav — sticky
Transparent over the hero at rest, with the reversed logo and white links. On scroll past 80px it becomes `--ink` at 94% opacity with a 1px bottom hairline and compresses from 88px to 64px tall, 240ms ease. Left: logo. Centre: Solutions · Industries · Services · Technology · Company. Right: ghost "Request support" + primary "Speak to an Expert". Below 1024px it collapses to a hairline hamburger and a full-height dark slide-in panel with the links stacked at 28px, staggered in at 40ms each.

### 2. Hero — dark, full-bleed
The existing control-room photograph (`9f97cb65-md`), 92vh, with `--hero-scrim` over it left to right.

Left column, at 54% width:
- Dark badge: status dot + mono label `OPERATING SINCE 2007 · UAE · ZIMBABWE`
- H1, three lines: *Complete peace of mind, built on integrated security*
- Lead paragraph: the existing turnkey/lifecycle sentence
- Primary "Explore Solutions" + ghost "Speak to an Expert", side by side

Right column: three stacked hairline cards over the photo, each with a mono index, a title and two lines — *Single accountable integrator* / *Contracted SLAs and lifecycle support* / *Eight disciplines, one platform*. These sit on `--signal-wash` with a 1px `--line` border, no blur, no shadow.

Bottom edge: a 1px full-width hairline, and below it a mono strip reading `MIDDLE EAST · AFRICA · EASTERN EUROPE` with a scroll cue on the right.

### 3. Trust band — `--ink-deep`
Immediately after the hero, before anything asks the visitor to read. This is the most persuasive asset on the site and currently sits buried mid-page.

Centred mono label `SELECTED CLIENTS`, then a single infinite marquee of the 15 existing client logos at 32px height, rendered white at 45% opacity, going to 100% on hover. `--marquee-fade` masks both ends. 60s linear loop, pause on hover. Beneath it, one line: *Aviation, banking, energy, education and technology.*

### 4. Who we are — light (`--paper`)
Two columns. Left: the maintenance-workers photograph with two hairline stat blocks overlaid on its lower-left — `2007 / Founded in the UAE` and `2 / Offices, UAE and Zimbabwe`. Right: eyebrow, H2 *Your trusted advisor for smarter security*, the existing paragraph, then the three Consult / Integrate / Support items as a stacked list where each row is separated by a 1px `--line-light` hairline, with a mono index on the left. Primary "Who we are" button at the bottom.

### 5. Solutions — dark (`--ink`) — the centrepiece
Split header: eyebrow + H2 *Eight integration disciplines, one accountable integrator* on the left; the supporting paragraph and a ghost "All solutions" on the right.

Below, a 4×2 grid of hairline cards sharing collapsed borders, so the grid reads as a single ruled table rather than eight floating boxes. Each card:
- Mono index `01`–`08` top-left
- A 24px line-art icon in `--signal`, stroke 1.5px, drawn as inline SVG
- 20px title
- Three-line description in `--text-on-dark-mute`
- A bottom hairline, then a mono `EXPLORE →` whose arrow translates 6px right on hover

Hover brightens the card's hairline to `--line-active` and the icon to `--signal-bright`. Grid collapses to 2 columns at 1024px, 1 column at 640px.

### 6. Industries — light (`--paper-tint`)
The seven industries as full-width accordion rows rather than a flat list. Closed: mono index, 24px title, and a thin `+` in `--signal` on the right, with a 1px `--line-light` row divider. Open: the `+` becomes `×` and the description expands with a height transition, 320ms ease-out. First row open by default. A ghost "All industries" sits bottom-right.

### 7. Services — dark (`--ink`), photo-split
Left half: the camera-technician photograph, full-bleed to the section edge. Right half: eyebrow, H2 *Design, install, maintain*, the intro line, then the three service lines as hairline-separated rows with mono indices, and a primary "Our delivery process" button.

### 8. Reliability — dark (`--ink-raised`), full-bleed statement
A single centred block: eyebrow `RELIABILITY`, H2 *Reliability today. Performance tomorrow.*, the DLP/SLA paragraph, and a row of three hairline stat blocks — `1 / Year defects liability period`, `50+ / Years of combined board experience`, `3 / Maintenance contract tiers`. Counters animate on scroll.

### 9. Technology — light (`--paper`)
Eyebrow, H2 *Designed around proven technology*, the vendor-neutrality paragraph, ghost "Technology approach". Below, the 35 vendor logos as **two** marquees running in opposite directions, grayscale at 55% opacity, full colour on hover, 80s loop, faded at both ends, pause on hover.

### 10. Engineering — dark (`--ink`)
The server-room photograph on the right. Left: eyebrow `ENGINEERING`, H2 *Systems are only as good as the team behind them*, and the three existing bullets rendered as rows with a `--signal` hairline check-square (not a circle) and a 1px divider between each.

### 11. Routes — dark (`--ink-deep`)
H2 *Talk to the team that will deliver it* plus the intro line, then three hairline cards side by side — Speak to an expert / Request support / Join our team — each with a mono index, title, two-line description and a `→` link.

### 12. Final CTA — `--signal`
The only section that uses the brand blue as a full surface, which is what makes it land. White H2 *Request a consultation*, the existing line beneath it, a white-bodied primary button with a `--signal` arrow tile, and the email address as a mono link. 1px white hairline frame inset 24px from the section edges.

### 13. Footer — `--ink-deep`
Oversized reversed wordmark at ~96px, the two-line tagline, and the email as a mono link. Three link columns: Solutions, Company, Explore. A 1px `--line` divider, then a bottom bar: copyright left, `UAE · ZIMBABWE` right, both in mono.

---

## 7. Motion

| Element | Spec |
|---|---|
| Section reveals | IntersectionObserver, fade 0 → 1 + translateY 20px → 0, 600ms cubic-bezier(0.16, 1, 0.3, 1), 80ms stagger between siblings, fires once at 15% visibility |
| Counters | Count from 0 on first reveal, 1400ms ease-out, tabular-nums so the width never jumps |
| Nav compress | 240ms ease, height and background together |
| Mobile nav panel | Slide from right 320ms ease-out, links stagger 40ms |
| Card hover | Hairline colour 200ms ease |
| Arrow slide | translateX 6px, 200ms ease |
| Accordion | Height + opacity 320ms cubic-bezier(0.16, 1, 0.3, 1) |
| Client marquee | 60s linear infinite |
| Vendor marquees | 80s linear infinite, opposite directions |
| Marquee hover | animation-play-state paused |

Marquees must be built as a duplicated track (content rendered twice) inside an `overflow: hidden` wrapper, translating −50%, so the loop is seamless.

**`prefers-reduced-motion: reduce` disables every marquee, every reveal and every counter.** Revealed elements render at final state immediately; counters render their final value; marquees become a static wrapped grid.

---

## 8. Accessibility

- Visible focus ring on every interactive element: 1px `--signal-bright` hairline with a 2px offset. Never `outline: none` without a replacement.
- Semantic landmarks: `header`, `nav`, `main`, `section`, `footer`. One `h1`.
- Every image keeps its existing descriptive alt text — the current site already does this well, do not regress it.
- Marquees are `aria-hidden` duplicates with the real logo list available to screen readers once.
- Accordions use `button` with `aria-expanded` and `aria-controls`.
- Mobile nav traps focus while open and closes on Escape.
- Contrast: `--text-on-dark-mute` on `--ink` must hold ≥ 4.5:1 for body copy. Verify before shipping.

---

## 9. Build constraints

- Reskin the existing repo in place. Keep the routing, the WebP assets and the interior pages.
- Tokens as CSS custom properties on `:root`, mapped into `tailwind.config` under `theme.extend.colors` so utilities stay available.
- Set `borderRadius` in `tailwind.config` to `{ none: '0px', full: '9999px' }` and nothing else. If `rounded-lg` cannot compile, nobody can round a card by accident.
- Delete the shadcn button shadow and the 10px radius currently on the primary button.
- All icons inline SVG, 1.5px stroke, `currentColor`. No icon font, no raster icons.
- Lazy-load every image below the fold; the hero photograph is eager with `fetchpriority="high"`.
- `theme-color` meta changes from `#ffffff` to `#07090D`.
- No third-party brand marks, logos or wordmarks may be visible in any photograph on the site. Where a mark appears, crop it out or choose another image. This applies to equipment, clothing, buildings and on-screen software. Prefer silhouettes, close crops and faceless framing where the subject allows.
- The logo is currently a light-theme WebP. A reversed version is required for the nav and footer — until one exists, render the wordmark as text in IBM Plex Sans 500.

---

## 10. Open questions

1. **Reversed logo** — does the client have a white/reversed mark, or should the wordmark be set in type for now?
2. **Palette latitude** — is `#0B6BE3` fixed by brand guidelines, or is there room to shift the accent?
3. **Client logo permissions** — the 15 client marks are presented as "selected clients". Confirm the client has the right to display them, since the redesign makes them far more prominent.
