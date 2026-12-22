import { ROUTE_IMAGES } from '@/lib/scenes'
import { fleetDetails } from '@/lib/fleet'
import type { Metadata } from 'next'
import { DetailPage, type DetailPageData } from '@/components/detail-page'
import { BUSINESS, img } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Stretch Limousine — Chauffeured | Skyline Worldwide Chauffeured Transportation',
  description: 'Stretch limousine service in the Washington DC region. Share your passenger count, number of bags and sizes of bulky items. Dispatch will check seating and luggage space with the operator before you book.',
  alternates: { canonical: '/fleet/stretch-limousine' },
  openGraph: {
    title: 'Stretch Limousine — Chauffeured | Skyline Worldwide Chauffeured Transportation',
    description: 'Stretch limousine service in the Washington DC region. Share your passenger count, number of bags and sizes of bulky items. Dispatch will check seating and luggage space with the operator before you book.',
    images: [{ url: img(ROUTE_IMAGES['/fleet/stretch-limousine'], 1200) }],
  },
}

const data: DetailPageData = {
  eyebrow: 'The fleet · Stretch limousine',
  title: 'The occasion begins\nthe moment you step in.',
  intro: 'Stretch limousine service in the Washington DC region. Share your passenger count, number of bags and sizes of bulky items. Dispatch will check seating and luggage space with the operator before you book.',
  heroImage: ROUTE_IMAGES['/fleet/stretch-limousine'],
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Fleet', href: '/fleet' },
    { label: 'Stretch limousine' },
  ],
  ...fleetDetails('/fleet/stretch-limousine'),
  related: [
    { eyebrow: 'The fleet', label: 'Executive Sprinter', href: '/fleet/executive-sprinter' },
    { eyebrow: 'Service', label: 'Weddings & events', href: '/services/weddings' },
    { eyebrow: 'Airports', label: 'Reagan National · DCA', href: '/airports/dca' },
  ],
  ctaTitle: 'Make the arrival\nthe memory.',
  ctaText: `Get a quote for a stretch limousine online or call ${BUSINESS.phonePrimary} — tell us the date and the occasion.`,
}

export default function Page() {
  return <DetailPage data={data} />
}
