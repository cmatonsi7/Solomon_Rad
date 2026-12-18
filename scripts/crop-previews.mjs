// Crop stock-photo originals: close-up previews to inspect for third-party
// brand marks, and full-resolution production crops for the site.
//
//   node scripts/crop-previews.mjs
//
// Reads  .image-work/originals/px-<id>.jpg
// Writes .image-work/previews/<name>.jpg   preview jobs (long side capped at PREVIEW_MAX)
//        .image-work/cropped/px-<id>.jpg   jobs with `full: true` (no resize);
//        scripts/convert-images.mjs uses this in place of the original.
//
// Edit JOBS below for each new round of crops. Regions are in original-image
// pixels: [left, top, width, height]. Uses macOS `sips`.

import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const SRC = join(ROOT, '.image-work/originals')
const PREVIEWS = join(ROOT, '.image-work/previews')
const CROPPED = join(ROOT, '.image-work/cropped')
const PREVIEW_MAX = 1400

/** @type {{ id: string, name: string, region: [number, number, number, number], full?: boolean }[]} */
const JOBS = [
  // Production crops: portrait picks reframed for landscape or 4:5 slots.
  { id: '5691588', name: 'services-hero', region: [0, 450, 2537, 2020], full: true },
  { id: '5584052', name: 'services-stages', region: [0, 0, 4190, 5238], full: true },
  { id: '8441785', name: 'contact-hero', region: [0, 1500, 4016, 3012], full: true },
]

const sips = (...args) => execFileSync('sips', args, { encoding: 'utf8' })
const prop = (file, key) => sips('-g', key, file).match(new RegExp(`${key}:\\s*(\\S+)`))?.[1]

mkdirSync(PREVIEWS, { recursive: true })
mkdirSync(CROPPED, { recursive: true })

for (const { id, name, region, full } of JOBS) {
  const src = join(SRC, `px-${id}.jpg`)
  if (!existsSync(src)) {
    console.error(`missing ${src}`)
    process.exitCode = 1
    continue
  }
  const [left, top, width, height] = region
  const w = Number(prop(src, 'pixelWidth'))
  const h = Number(prop(src, 'pixelHeight'))
  if (left + width > w || top + height > h) {
    console.error(`${name}: region exceeds ${w}x${h}`)
    process.exitCode = 1
    continue
  }
  const out = full ? join(CROPPED, `px-${id}.jpg`) : join(PREVIEWS, `${name}.jpg`)
  sips(
    '-s', 'format', 'jpeg', '-s', 'formatOptions', full ? '95' : '80',
    '-c', String(height), String(width),
    '--cropOffset', String(top), String(left),
    src, '--out', out,
  )
  if (!full) sips('-Z', String(PREVIEW_MAX), out)
  console.log(`${full ? 'cropped/px-' + id : 'previews/' + name}.jpg  <- px-${id} [${region.join(', ')}]`)
}
