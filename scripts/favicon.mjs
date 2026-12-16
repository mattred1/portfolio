// Builds app/favicon.ico (16/32/48 px, PNG-compressed) from app/icon.svg.
import { readFile, writeFile } from 'node:fs/promises'
import { Buffer } from 'node:buffer'
import sharp from 'sharp'

const SIZES = [16, 32, 48]
const svg = await readFile('app/icon.svg')
const pngs = await Promise.all(
  SIZES.map((size) =>
    sharp(svg, { density: 384 }).resize(size, size).png().toBuffer(),
  ),
)

const header = Buffer.alloc(6)
header.writeUInt16LE(1, 2) // type: icon
header.writeUInt16LE(SIZES.length, 4)

let offset = header.length + 16 * SIZES.length
const entries = pngs.map((png, i) => {
  const e = Buffer.alloc(16)
  e.writeUInt8(SIZES[i], 0) // width
  e.writeUInt8(SIZES[i], 1) // height
  e.writeUInt16LE(1, 4) // planes
  e.writeUInt16LE(32, 6) // bit depth
  e.writeUInt32LE(png.length, 8)
  e.writeUInt32LE(offset, 12)
  offset += png.length
  return e
})

await writeFile('app/favicon.ico', Buffer.concat([header, ...entries, ...pngs]))
