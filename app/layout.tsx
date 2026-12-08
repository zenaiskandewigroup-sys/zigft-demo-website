import type { Metadata, Viewport } from 'next'
import { clientConfig as c } from '@/data/clientConfig'
import './globals.css'

export const metadata: Metadata = { title: c.seo.title, description: c.seo.description, applicationName: c.brand.name, icons: { icon: '/favicon.svg', apple: '/apple-icon.png' }, openGraph: { title: c.seo.title, description: c.seo.description, type: 'website' } }
export const viewport: Viewport = { themeColor: c.brand.colors.background, colorScheme: 'light', width: 'device-width', initialScale: 1, maximumScale: 5 }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { const theme = { '--background': c.brand.colors.background, '--stone': c.brand.colors.stone, '--foreground': c.brand.colors.ink, '--muted': c.brand.colors.muted, '--accent': c.brand.colors.accent, '--display': `${c.brand.fonts.display}, serif`, '--body': `${c.brand.fonts.body}, sans-serif` } as React.CSSProperties; return <html lang="en" className="bg-background" style={theme}><body className="font-sans antialiased">{children}</body></html> }
