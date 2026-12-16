import type { MetadataRoute } from 'next'
import {
  APPLE_ICON,
  SITE_DESCRIPTION,
  SITE_NAME,
  THEME_COLOR,
} from '@/lib/constants'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: '/',
    display: 'browser',
    background_color: THEME_COLOR,
    theme_color: THEME_COLOR,
    icons: [
      { src: '/icon.svg', type: 'image/svg+xml', sizes: 'any' },
      { src: APPLE_ICON.url, type: APPLE_ICON.type, sizes: APPLE_ICON.sizes },
    ],
  }
}
