# Image picks — final

Supersedes `image-picks.md`, `image-picks-revised.md` and `image-picks-revised-v2.md`. Delete those once this is in; one authoritative file avoids wiring the wrong version.

Source: Pexels. Licence: Pexels Licence — free for commercial use, no attribution required.
Direct file: `https://images.pexels.com/photos/<ID>/pexels-photo-<ID>.jpeg`
Rule applied throughout: **no visible third-party branding, logos or wordmarks** — equipment, clothing, buildings or on-screen software.

## Already done (unchanged)

| # | Section | Pexels ID |
|---|---|---|
| 4 | Video surveillance: hero | 5966513 |
| 5 | Access control: hero | 12608612 |
| 6 | Intrusion & perimeter: hero | 274886 |
| 7 | ANPR & vehicle mitigation: hero | 34182544 |
| 8 | Screening & scanning: hero | 37847918 (cropped) |
| 9 | Command & control centres: hero | 19317897 |
| 10 | Network & data centre: hero | 17489157 |
| 11 | Audio visual: hero | 1181745 |
| 12 | Industries: hero | 37772239 |

## New picks

| # | Section | Pexels ID | Page URL | Status |
|---|---|---|---|---|
| 1 | Home: hero | **30576172** | https://www.pexels.com/photo/person-contemplating-in-dimly-lit-control-room-30576172/ | Low risk |
| 3 | Solutions: systems that talk to each other | **5354507** | https://www.pexels.com/photo/organized-cables-plugged-in-patch-panel-5354507/ | Low risk |
| 13 | Industries: sectors fail differently | **9889066** | https://www.pexels.com/photo/power-plant-during-dusk-9889066/ | Low risk |
| 14 | Services: hero | **5691588** | https://www.pexels.com/photo/an-electrician-using-pliers-to-repair-the-ac-power-plugs-and-sockets-5691588/ | Low risk |
| 15 | Services: what a project asks of you | **5584052** | https://www.pexels.com/photo/close-up-photo-of-an-architect-planning-a-schematic-diagram-5584052/ | Low risk |
| 16 | Clients & Projects: hero | **37191664** | https://www.pexels.com/photo/dubai-skyline-at-twilight-with-iconic-towers-37191664/ | **Check** |
| 17 | Clients & Projects: environment by environment | **6758532** | https://www.pexels.com/photo/modern-spacious-lobby-of-luxury-hotel-6758532/ | **Check** |
| 19 | Technology Partners: specified for the site | **4792515** | https://www.pexels.com/photo/faceless-man-checking-connector-in-studio-4792515/ | Low risk |
| 20 | Where We Operate: hero | **30596273** | https://www.pexels.com/photo/view-of-earth-from-space-focusing-on-europe-and-africa-30596273/ | Low risk |
| 21 | Company Story: hero | **14365249** | https://www.pexels.com/photo/dubai-cityscape-during-sunset-14365249/ | **Check** |
| 22 | Vision: hero | **30560228** | https://www.pexels.com/photo/silhouette-city-view-from-high-rise-window-30560228/ | Low risk |
| 23 | Leadership & Board: hero | **6949494** | https://www.pexels.com/photo/businesspeople-at-conference-in-boardroom-6949494/ | **Check** |
| 24 | Careers: top image | **41218208** | https://www.pexels.com/photo/technicians-analyzing-electronic-equipment-41218208/ | Low risk |
| 25 | Careers: first survey to end of life | **8960944** | https://www.pexels.com/photo/woman-in-white-hardhat-holding-silver-touchscreen-device-8960944/ | **Check** |
| 26 | Contact: hero | **8441785** | https://www.pexels.com/photo/an-insurance-agent-discussing-documents-to-a-client-8441785/ | **Check** |

## Withdrawn — these sections lose their photo

| # | Section | Why | Do instead |
|---|---|---|---|
| 2 | Solutions: hero | Speed gates carry the manufacturer's name at eye level, and one of those makers (Turnstar) is already in the partner list | Run the section without a photo, or use a tight crop of row 3's patch panel |
| 18 | Technology Partners: hero | A switch close-up carries a vendor logo, on the page arguing vendor-neutrality | Replace with a wall of the existing 35 partner logos — stronger than any photo here |

## The six marked "Check"

Open these before wiring them. Branding in each is likely small and in a predictable place, so a crop usually fixes it rather than a swap:

- **16, 21 (Dubai skylines)** — tower signage. Separately, Emaar asserts image rights over the Burj Khalifa for commercial use, so avoid it being the subject.
- **17 (hotel lobby)** — property marks on walls and desks.
- **23, 26 (people at tables)** — laptop lids.
- **25 (hardhat with tablet)** — helmet and hi-vis logos.

Brand-free alternates if a crop won't save them:

| # | Alternate | Page URL |
|---|---|---|
| 17 | 36354489 | https://www.pexels.com/photo/modern-hotel-lobby-with-stylish-decor-and-lighting-36354489/ |
| 25 | 11679118 | https://www.pexels.com/photo/closeup-of-hands-composing-an-electronic-equipment-11679118/ |
| 26 | 7821714 | https://www.pexels.com/photo/man-in-black-suit-sitting-in-front-of-woman-in-brown-blazer-7821714/ |

## Caveats

**I have not seen any of these.** The image host is blocked from the session that picked them, so every choice is reasoned from subject and framing. Silhouettes, hands-only crops and aerial distance make branding very unlikely; "unlikely" is not "verified".

**Resolution.** The brief wants 2400px on the long side. Most Pexels originals clear it; confirm at download. Older low-numbered IDs are the ones to watch — 274886 and 1181745 among those already done.

**Faces.** Rows 15, 23, 24, 25 and 26 show identifiable people. The Pexels Licence covers commercial use but does not guarantee a model release.

## Add to the design brief

> No third-party brand marks, logos or wordmarks may be visible in any photograph on the site. Where a mark appears, crop it out or choose another image. This applies to equipment, clothing, buildings and on-screen software. Prefer silhouettes, close crops and faceless framing where the subject allows.

## Handoff to Claude Code

```
Read docs/image-picks-final.md. It supersedes the other image-picks files —
delete those. Wire the 15 new-pick images into their sections per
docs/image-shot-list.md.

Skip rows 2 and 18: those sections lose their photo. Row 18 becomes a vendor
logo wall built from the existing 35 partner marks.

Download at original size into src/assets/img/, keep the existing WebP
conversion and naming convention, and write descriptive alt text for each.
Do not search the web — every URL you need is in that file.

Also add the brand rule at the bottom of that file to the Accessibility and
build-constraints section of docs/SOLOMON-RADCLYFFE-DESIGN.md.
```
