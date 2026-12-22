import type { Metadata } from 'next'
import { SkylinePage } from '@/components/skyline-pages'

export const metadata: Metadata = {
  title: 'Chauffeur Services in Washington DC — Airport, Hourly & Corporate | Skyline Worldwide Chauffeured Transportation',
  description:
    'Airport transfers, hourly chauffeur service, point-to-point rides, corporate travel, roadshows, weddings and group charters across Washington DC, Maryland and Virginia.',
  alternates: { canonical: '/services' },
}

export default function ServicesPage() { return <SkylinePage page="services" /> }
