import { ImageResponse } from 'next/og'
import { getPost, getStaticSlugParams } from '../../posts'

export const dynamic = 'force-static'
export const dynamicParams = false

export const generateStaticParams = getStaticSlugParams

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return new Response('Not found', { status: 404 })

  // No custom font: Satori's bundled default avoids any network fetch.
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 80,
        backgroundColor: '#09090b',
        color: '#fafafa',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            fontSize: post.title.length > 60 ? 56 : 72,
            fontWeight: 700,
            lineHeight: 1.1,
          }}
        >
          {post.title}
        </div>
        <div
          style={{
            marginTop: 32,
            fontSize: 32,
            lineHeight: 1.3,
            color: '#a1a1aa',
          }}
        >
          {post.description}
        </div>
      </div>
      <div style={{ fontSize: 28, color: '#a1a1aa' }}>matthewredinger.com</div>
    </div>,
    { width: 1200, height: 630 },
  )
}
