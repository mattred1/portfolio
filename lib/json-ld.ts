import { SOCIAL_LINKS } from '@/data/contact'
import { WORK_EXPERIENCE } from '@/data/work'
import { SITE_NAME, WEBSITE_URL } from './constants'

export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE_NAME,
  alternateName: 'Matthew Redinger',
  url: WEBSITE_URL,
  jobTitle: WORK_EXPERIENCE[0].title,
  image: `${WEBSITE_URL}/opengraph-image.png`,
  sameAs: SOCIAL_LINKS.map((l) => l.link),
}

export const personJsonLdString = JSON.stringify(personJsonLd).replace(
  /</g,
  '\\u003c',
)
