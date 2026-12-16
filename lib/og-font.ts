import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

/**
 * Loads Antic Slab for ImageResponse. Satori mis-measures this font's
 * glyph positioning (GPOS kerning) table, which produces uneven word
 * spacing, so the GPOS table tag is renamed in the in-memory copy to
 * make Satori ignore it. The file on disk is not modified.
 */
export async function loadOgFont(): Promise<Buffer> {
  const font = await readFile(
    join(process.cwd(), 'assets/fonts/AnticSlab-Regular.ttf'),
  )
  const numTables = font.readUInt16BE(4)
  for (let i = 0; i < numTables; i++) {
    const offset = 12 + i * 16
    if (font.toString('ascii', offset, offset + 4) === 'GPOS') {
      font.write('XPOS', offset, 'ascii')
    }
  }
  return font
}
