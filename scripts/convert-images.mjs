// Convert stock-photo originals into the site's WebP set.
//
//   node scripts/convert-images.mjs
//
// Reads  .image-work/cropped/px-<px>.jpg if present (made by crop-previews.mjs),
//        else .image-work/originals/px-<px>.jpg
// Writes src/assets/img/<id>-sm.webp (400w), -md.webp (800w), -lg.webp (2400w)
// Prints the `dims` lines to paste into src/data/images.ts.
//
// Quality defaults to 86/86/90. For a soft image where a smaller file is
// worth more than detail:  QUALITY=low node scripts/convert-images.mjs

import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const WORK = join(ROOT, '.image-work')
const OUT = join(ROOT, 'src/assets/img')
// WebP quality per size. 90/86 is the default because the earlier 78 visibly
// smeared anything with fine detail — small text on workwear, fabric texture,
// hard architectural edges. Soft stock photography survived 78; our own shoot
// photos and AI-generated images do not. The md variant matters most: it is
// what phones actually download, so it must not be the mushy one.
// Cost of the change is roughly +90 KB on a 2400px photo, which is worth it.
// Pass QUALITY=low for a genuinely soft image where the smaller file wins.
const LOW = process.env.QUALITY === 'low'
const SIZES = LOW
  ? [['sm', 400, 80], ['md', 800, 80], ['lg', 2400, 78]]
  : [['sm', 400, 86], ['md', 800, 86], ['lg', 2400, 90]]

/** Pexels id -> site id (8 hex). */
const JOBS = [
  ['30576172', '5b8e2c41'], // row 1  Home hero
  ['5354507', 'c93a6f12'],  // row 3  Solutions: systems that talk
  ['9889066', '7d41e0b8'],  // row 13 Industries: sectors fail
  ['5691588', 'e2f87a35'],  // row 14 Services hero (cropped)
  ['5584052', '48b1d9c6'],  // row 15 Services: what a project asks (cropped)
  ['6758532', 'a06c3e9f'],  // row 17 Clients: environment by environment
  ['4792515', 'f5d2b710'],  // row 19 Tech Partners: specified for the site
  ['30596273', '3c7f95ad'], // row 20 Where hero
  ['30560228', 'b9e41a07'], // row 22 Vision hero
  ['6949494', '1fa8c6d2'],  // row 23 Leadership hero
  ['41218208', 'd47b02e9'], // row 24 Careers top
  ['8960944', '62c0f4b3'],  // row 25 Careers story
  ['8441785', '9e35d81a'],  // row 26 Contact hero (cropped)
]

for (const [px, id] of JOBS) {
  const cropped = join(WORK, 'cropped', `px-${px}.jpg`)
  const src = existsSync(cropped) ? cropped : join(WORK, 'originals', `px-${px}.jpg`)
  let lg
  for (const [size, width, quality] of SIZES) {
    const info = await sharp(src).rotate().resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6 }).toFile(join(OUT, `${id}-${size}.webp`))
    if (size === 'lg') lg = info
  }
  console.log(`  '${id}': [${lg.width}, ${lg.height}], // px-${px}${src === cropped ? ' (cropped)' : ''}  lg ${(lg.size / 1024).toFixed(0)} KB`)
}
