import { renderOgImage } from '@/lib/og-image'

export const dynamic = 'force-static'

export async function GET() {
  return renderOgImage()
}
