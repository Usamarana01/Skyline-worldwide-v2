import type { Metadata } from 'next'
import { SkylinePage } from '@/components/skyline-pages'

export const metadata: Metadata = {
  title: 'Service Areas — Washington DC, Northern Virginia & Maryland | Skyline Worldwide Chauffeured Transportation',
  description:
    'Chauffeured black car service in Washington DC, Arlington, Alexandria, McLean, Tysons, Reston, Bethesda, Rockville, Baltimore and beyond, plus affiliate service nationwide.',
  alternates: { canonical: '/locations' },
}

export default function LocationsPage() { return <SkylinePage page="locations" /> }
