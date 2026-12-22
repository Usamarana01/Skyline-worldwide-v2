import { ROUTE_IMAGES } from '@/lib/scenes'
import { fleetDetails } from '@/lib/fleet'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Executive Sedan — Chauffeured | Skyline Worldwide Chauffeured Transportation',
  description: 'Executive sedan service in the Washington DC region. Share your passenger count, number of bags and sizes of bulky items. Dispatch will check seating and luggage space with the operator before you book.',
  alternates: { canonical: '/fleet/executive-sedan' },
  openGraph: {
    title: 'Executive Sedan — Chauffeured | Skyline Worldwide Chauffeured Transportation',
    description: 'Executive sedan service in the Washington DC region. Share your passenger count, number of bags and sizes of bulky items. Dispatch will check seating and luggage space with the operator before you book.',
    images: [{ url: img(ROUTE_IMAGES['/fleet/executive-sedan'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'The fleet · Executive sedan',
  title: 'The quiet standard\nfor a single move.',
  intro: 'Executive sedan service in the Washington DC region. Share your passenger count, number of bags and sizes of bulky items. Dispatch will check seating and luggage space with the operator before you book.',
  heroImage: ROUTE_IMAGES['/fleet/executive-sedan'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Fleet', href: '/fleet' },
    { label: 'Executive sedan' },
  ],
  ...fleetDetails('/fleet/executive-sedan'),
  related: [
    { eyebrow: 'The fleet', label: 'Luxury SUV', href: '/fleet/luxury-suv' },
    { eyebrow: 'Service', label: 'Airport transfers', href: '/services/airport-transfers' },
    { eyebrow: 'Airports', label: 'Reagan National · DCA', href: '/airports/dca' },
  ],
  ctaTitle: 'One traveler,\none immaculate car.',
  ctaText: `Get a quote for an executive sedan online or call ${BUSINESS.phonePrimary} — dispatch answers around the clock.`,
}

export default function Page() {
  return <DetailPage data={data} />
}
