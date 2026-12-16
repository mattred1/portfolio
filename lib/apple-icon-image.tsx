import { ImageResponse } from 'next/og'
import { loadOgFont } from '@/lib/og-font'

export async function renderAppleIcon() {
  const font = await loadOgFont()

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#09090b',
        color: '#fafafa',
        fontFamily: 'Antic Slab',
        fontSize: 92,
        letterSpacing: '-0.04em',
      }}
    >
      MR
    </div>,
    {
      width: 180,
      height: 180,
      fonts: [{ name: 'Antic Slab', data: font, style: 'normal', weight: 400 }],
    },
  )
}
