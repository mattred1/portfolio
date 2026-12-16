import { ImageResponse } from 'next/og'
import { loadOgFont } from '@/lib/og-font'
import { SITE_NAME, SITE_TAGLINE, WEBSITE_HOST } from '@/lib/constants'
import { WORK_EXPERIENCE } from '@/data/work'

export async function renderOgImage() {
  const font = await loadOgFont()

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 80,
        background: '#09090b',
        color: '#fafafa',
        fontFamily: 'Antic Slab',
      }}
    >
      <div
        style={{
          display: 'flex',
          fontSize: 28,
          color: '#a1a1aa',
        }}
      >
        {WORK_EXPERIENCE[0].title}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            display: 'flex',
            fontSize: 132,
            lineHeight: 1,
            letterSpacing: '-0.03em',
          }}
        >
          {SITE_NAME}
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 32,
            fontSize: 34,
            lineHeight: 1.3,
            color: '#a1a1aa',
          }}
        >
          {SITE_TAGLINE}
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          borderTop: '2px solid #27272a',
          paddingTop: 28,
          fontSize: 28,
          color: '#a1a1aa',
        }}
      >
        {WEBSITE_HOST}
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [{ name: 'Antic Slab', data: font, style: 'normal', weight: 400 }],
    },
  )
}
