
import type { Metadata, Viewport } from 'next'
import { clientConfig as c } from '@/data/clientConfig'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://zigft-demo-website.vercel.app'),

  title: c.seo.title,
  description: c.seo.description,
  applicationName: c.brand.name,

  icons: {
  icon: [
    {
      url: '/centinel-icon.png',
      type: 'image/png',
      sizes: '512x512',
    },
  ],
  shortcut: '/centinel-icon.png',
  apple: [
    {
      url: '/centinel-icon.png',
    },
  ],
},

  openGraph: {
    title: c.seo.title,
    description: c.seo.description,
    url: '/',
    siteName: c.brand.name,
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: '/hero.jpg',
        width: 1200,
        height: 630,
        alt: 'CENTINEL Architecture & Design Studio',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: c.seo.title,
    description: c.seo.description,
    images: ['/hero.jpg'],
  },
}

export const viewport: Viewport = {
  themeColor: c.brand.colors.background,
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const theme = {
    '--background': c.brand.colors.background,
    '--stone': c.brand.colors.stone,
    '--foreground': c.brand.colors.ink,
    '--muted': c.brand.colors.muted,
    '--accent': c.brand.colors.accent,
    '--display': `${c.brand.fonts.display}, serif`,
    '--body': `${c.brand.fonts.body}, sans-serif`,
  } as React.CSSProperties

  return (
    <html lang="id" className="bg-background" style={theme}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
