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
  title: 'Richard Oelschlager — Mjukvaruutvecklare i Växjö',
  description:
    'Mjukvaruutvecklare i Växjö med erfarenhet från Sigma Technology, frilansuppdrag, ESN Växjö och teknisk support för Electronic Arts.',
  keywords: 'Richard Oelschlager, mjukvaruutvecklare Växjö, utvecklare, JavaScript, portfolio',
  authors: [{ name: 'Richard Oelschlager' }],
  openGraph: {
    title: 'Richard Oelschlager — Mjukvaruutvecklare i Växjö',
    description: 'Från teknisk support till utvecklare: erfarenhet, projekt och kontakt.',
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
