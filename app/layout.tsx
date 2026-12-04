import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

// Self-hosted at build time: no render-blocking request to Google Fonts,
// which matters most on slow mobile connections.
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Richard Oelschlager — Webbutvecklare i Växjö',
  description:
    'Professionella hemsidor, webbutiker och bokningssystem för småföretag i Växjö. Snabbt, modernt, mobilanpassat.',
  keywords: 'webbutvecklare Växjö, hemsida småföretag, webbshop Växjö, bokningssystem',
  authors: [{ name: 'Richard Oelschlager' }],
  openGraph: {
    title: 'Richard Oelschlager — Webbutvecklare i Växjö',
    description: 'Moderna hemsidor för lokala företag i Växjö.',
    siteName: 'Richard Oelschlager',
    locale: 'sv_SE',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="sv" className={inter.variable}>
      <body className="bg-surface text-ink font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
