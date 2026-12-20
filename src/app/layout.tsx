import type { Metadata, Viewport } from 'next'
import { Mona_Sans } from 'next/font/google'
import './globals.css'
import Header from './components/Header'
import Footer from './components/Footer'
import { SITE_URL } from '@/lib/site'

const mona = Mona_Sans({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--font-mona' })

const description =
  'Portfolio of Josh Visser, a master’s student in Electrical and Computer Engineering at the University of Waterloo working on radar sensing.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Josh Visser', template: '%s | Josh Visser' },
  description,
  openGraph: {
    type: 'website',
    siteName: 'Josh Visser',
    title: 'Josh Visser',
    description,
    images: [{ url: `${SITE_URL}/images/covers/Blind-Corner-Sensing.webp`, width: 1672, height: 941 }],
  },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = { themeColor: '#ffffff' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={mona.variable}>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
