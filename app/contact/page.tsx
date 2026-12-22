import type { Metadata } from 'next'
import { SkylinePage } from '@/components/skyline-pages'

export const metadata: Metadata = {
  title: 'Contact Dispatch — 24/7 Chauffeur Service in Washington DC | Skyline Worldwide Chauffeured Transportation',
  description:
    'Call (866) 787-3318 or (202) 964-2112, or send a message. Skyline Worldwide Chauffeured Transportation dispatch answers 24/7 for chauffeured travel across DC, Maryland and Virginia.',
  alternates: { canonical: '/contact' },
}

export default function ContactPage() { return <SkylinePage page="contact" /> }
