// Generates responsive project screenshots (AVIF + WebP + one JPEG fallback)
// and a manifest from scripts/images/originals/*.jpg into public/projects.
// Run with `npm run images`. Output is deterministic.
import { readdir, readFile, writeFile, unlink, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import console from 'node:console'
import { format } from 'prettier'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const srcDir = path.join(root, 'scripts/images/originals')
const outDir = path.join(root, 'public/projects')

const WIDTHS = [480, 800, 1200]
const FALLBACK_MAX_WIDTH = 800
const GENERATED = /^[a-z0-9-]+-\d+\.(avif|webp|jpg)$/

const kb = (n) => `${(n / 1024).toFixed(1)} kB`

// Standard widths that fit, plus the original width when it is narrower than
// the largest standard width (so small originals keep their full resolution).
function pickWidths(original) {
  const widths = WIDTHS.filter((w) => w <= original)
  const cap = Math.min(original, WIDTHS[WIDTHS.length - 1])
  if (!widths.includes(cap)) widths.push(cap)
  return widths
}

await mkdir(outDir, { recursive: true })

const files = (await readdir(srcDir))
  .filter((f) => f.toLowerCase().endsWith('.jpg'))
  .sort()
const slugOf = (file) => {
  const slug = path.basename(file, path.extname(file))
  if (!/^[a-z0-9-]+$/.test(slug)) {
    throw new Error(`Invalid image name "${file}": use lowercase a-z, 0-9, -`)
  }
  return slug
}

const manifest = {}
const expected = new Set()

for (const file of files) {
  const slug = slugOf(file)
  const input = await readFile(path.join(srcDir, file))
  const { width, height } = await sharp(input).metadata()
  const widths = pickWidths(width)
  const fallbackWidth = Math.min(FALLBACK_MAX_WIDTH, widths[widths.length - 1])
  const sizes = []

  for (const w of widths) {
    const resized = () =>
      sharp(input).resize({ width: w, withoutEnlargement: true })
    const outputs = [
      [`${slug}-${w}.avif`, resized().avif({ quality: 50, effort: 6 })],
      [`${slug}-${w}.webp`, resized().webp({ quality: 72 })],
    ]
    if (w === fallbackWidth) {
      outputs.push([
        `${slug}-${w}.jpg`,
        resized().jpeg({ quality: 72, mozjpeg: true }),
      ])
    }
    for (const [name, pipeline] of outputs) {
      const buf = await pipeline.toBuffer()
      await writeFile(path.join(outDir, name), buf)
      expected.add(name)
      sizes.push(`${name} ${kb(buf.length)}`)
    }
  }

  const blur = await sharp(input)
    .resize({ width: 16 })
    .webp({ quality: 40 })
    .toBuffer()
  manifest[slug] = {
    width,
    height,
    widths,
    fallback: { file: `${slug}-${fallbackWidth}.jpg`, width: fallbackWidth },
    blurDataURL: `data:image/webp;base64,${blur.toString('base64')}`,
  }

  console.log(`${slug} (${width}x${height}, original ${kb(input.length)})`)
  for (const line of sizes) console.log(`  ${line}`)
}

const manifestPath = path.join(outDir, 'manifest.json')
await writeFile(
  manifestPath,
  await format(JSON.stringify(manifest), {
    parser: 'json',
    filepath: manifestPath,
  }),
)

for (const file of await readdir(outDir)) {
  if (GENERATED.test(file) && !expected.has(file)) {
    await unlink(path.join(outDir, file))
    console.log(`removed stale ${file}`)
  }
}
