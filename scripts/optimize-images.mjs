// Resizes every photo in src/assets to a sensible width and saves a .webp copy next to it.
// Run: node scripts/optimize-images.mjs
import sharp from 'sharp'
import { readdir, stat } from 'node:fs/promises'
import path from 'node:path'

const ROOT = 'src/assets'
const DEFAULT_MAX_WIDTH = 1200 // thumbnails and cards (shown ≤ 600px, x2 for sharp screens)

// Images shown large get a bigger limit (match by part of the file name)
const OVERRIDES = [
  { match: /grithq\.(jpe?g|png)$/i, width: 2000 }, // opportunity page hero
  { match: /landing/i, width: 2000 },              // home page background
  { match: /gritlogo/i, width: 400 },              // logo (use SVG if you have one)
]

async function walk(dir) {
  for (const name of await readdir(dir)) {
    const file = path.join(dir, name)
    if ((await stat(file)).isDirectory()) { await walk(file); continue }
    if (!/\.(png|jpe?g)$/i.test(name)) continue

    const width = OVERRIDES.find((o) => o.match.test(name))?.width ?? DEFAULT_MAX_WIDTH
    const out = file.replace(/\.(png|jpe?g)$/i, '.webp')
    const before = (await stat(file)).size

    await sharp(file)
      .rotate() // respect phone photo orientation
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: /flashHealth|Dossiers|Rootstone|MagicUnbound|Viridian/i.test(name) ? 88 : 78 })
      .toFile(out)

    const after = (await stat(out)).size
    console.log(`${name}: ${(before / 1024 / 1024).toFixed(1)} MB -> ${(after / 1024).toFixed(0)} KB`)
  }
}

await walk(ROOT)