import { renderAppleIcon } from '@/lib/apple-icon-image'

export const dynamic = 'force-static'

export async function GET() {
  return renderAppleIcon()
}
