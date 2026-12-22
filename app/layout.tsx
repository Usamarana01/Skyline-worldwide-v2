import { LocalBusinessSchema } from '@/components/local-business-schema'
import { WhatsAppLink } from '@/components/whatsapp-link'
import { SITE_URL } from '@/lib/site'
import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Chauffeur & Black Car Service in Washington DC | Skyline Worldwide Chauffeured Transportation',
    template: '%s',
  },
  description:
    'Chauffeured black car, limousine and airport transfer service in Washington DC, Maryland and Virginia since 2000. DCA, IAD and BWI transfers, 24/7 dispatch.',
  applicationName: 'Skyline Worldwide Chauffeured Transportation',
  openGraph: {
    type: 'website',
    siteName: 'Skyline Worldwide Chauffeured Transportation',
    locale: 'en_US',
    images: [{ url: '/heroes/capitol-fleet.webp', width: 1536, height: 1024, alt: 'Skyline Worldwide Chauffeured Transportation fleet in Washington DC' }],
  },
  twitter: { card: 'summary_large_image' },
  icons: {
    icon: [
      {
        url: '/favicon-32x32.png',
        type: 'image/png',
        sizes: '32x32',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/favicon-16x16.png',
        type: 'image/png',
        sizes: '16x16',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/favicon-dark-32x32.png',
        type: 'image/png',
        sizes: '32x32',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/favicon-dark-16x16.png',
        type: 'image/png',
        sizes: '16x16',
        media: '(prefers-color-scheme: dark)',
      },
    ],
    apple: '/apple-touch-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <LocalBusinessSchema />
        {children}
        <WhatsAppLink />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
