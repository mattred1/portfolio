export const WEBSITE_URL = 'https://matthewredinger.com'
export const WEBSITE_HOST = new URL(WEBSITE_URL).host

export const SITE_NAME = 'Matt Redinger'
export const SITE_DESCRIPTION =
  "Matthew Redinger's website, built with Next.js, React and Motion-Primitives."
export const SITE_TAGLINE =
  'Focused on creating intuitive and performant web experiences.'

export const THEME_COLOR = '#09090b'

// Static-export friendly image URLs: explicit .png paths so GitHub Pages
// serves them with an image/png content type (extensionless files would not).
const OG_ALT = `${SITE_NAME}: ${SITE_TAGLINE}`
export const OG_IMAGE = {
  url: '/opengraph-image.png',
  width: 1200,
  height: 630,
  type: 'image/png',
  alt: OG_ALT,
}
export const APPLE_ICON = {
  url: '/apple-icon.png',
  sizes: '180x180',
  type: 'image/png',
}
