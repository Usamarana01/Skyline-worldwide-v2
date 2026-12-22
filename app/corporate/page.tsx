import type { Metadata } from 'next'
import { SkylinePage } from '@/components/skyline-pages'

export const metadata: Metadata = {
  title: 'Corporate Transportation in Washington DC | Skyline Worldwide Chauffeured Transportation',
  description:
    'Corporate car service in Washington DC: airport pickups, meeting transfers, investor roadshows, government travel and account billing with 24/7 dispatch.',
  alternates: { canonical: '/corporate' },
}

export default function CorporatePage() { return <SkylinePage page="corporate" /> }
