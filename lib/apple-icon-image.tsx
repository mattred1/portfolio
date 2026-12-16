import { ImageResponse } from 'next/og'
import { loadOgFont } from '@/lib/og-font'

const half = {
  width: 90,
  height: 180,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: 'Antic Slab',
  fontSize: 84,
} as const

export async function renderAppleIcon() {
  const font = await loadOgFont()

  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex' }}>
      <div style={{ ...half, background: '#ffffff', color: '#09090b' }}>M</div>
      <div style={{ ...half, background: '#09090b', color: '#ffffff' }}>R</div>
    </div>,
    {
      width: 180,
      height: 180,
      fonts: [{ name: 'Antic Slab', data: font, style: 'normal', weight: 400 }],
    },
  )
}
