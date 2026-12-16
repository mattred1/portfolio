import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Header } from './header'
import { Footer } from './footer'
import { Providers } from './providers'
import { GlobalUI } from '@/components/global-ui'
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  WEBSITE_URL,
  OG_IMAGE,
  APPLE_ICON,
} from '@/lib/constants'
import { personJsonLdString } from '@/lib/json-ld'
import { displayFont, sansFont } from '@/lib/fonts'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(WEBSITE_URL),
  alternates: {
    canonical: '/',
  },
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  authors: [{ name: SITE_NAME, url: WEBSITE_URL }],
  creator: SITE_NAME,
  openGraph: {
    type: 'website',
    url: WEBSITE_URL,
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    locale: 'en_US',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: [APPLE_ICON],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${displayFont.variable} ${sansFont.variable} bg-white tracking-tight antialiased dark:bg-zinc-950`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: personJsonLdString }}
        />
        <Providers>
          <GlobalUI />
          <div className="flex min-h-screen flex-col">
            <div className="relative mx-auto w-full max-w-3xl flex-1 px-4 pt-20">
              <Header />
              {children}
              <Footer />
            </div>
          </div>
        </Providers>
      </body>
    </html>
  )
}
